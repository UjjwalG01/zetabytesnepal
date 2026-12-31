from email.message import EmailMessage
import logging
import smtplib
from urllib.parse import quote
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.config import settings
from app.core.rate_limit import lead_rate_limiter
from app.db.session import get_db
from app.models.cms import ClientLogo, FaqItem, Lead, Post, Product, SiteSetting, TeamMember, Testimonial
from app.schemas.cms import (
    ClientLogoOut,
    FaqItemOut,
    PostOut,
    ProductOut,
    PublicBootstrapOut,
    PublicLeadCreate,
    PublicLeadResponse,
    SiteSettingOut,
    TeamMemberOut,
    TestimonialOut,
)

router = APIRouter(prefix="/public", tags=["public"])
logger = logging.getLogger(__name__)


def _sanitize_header(value: str) -> str:
    return value.replace("\r", " ").replace("\n", " ").strip()


def _notify_admin_lead_email(
    to_email: str,
    reply_to: str | None,
    subject: str,
    body: str,
) -> None:
    if not settings.SMTP_HOST or not to_email:
        return
    try:
        msg = EmailMessage()
        sender = _sanitize_header(settings.SMTP_FROM_EMAIL or settings.SMTP_USER or settings.SEED_ADMIN_EMAIL)
        msg["From"] = sender
        msg["To"] = _sanitize_header(to_email)
        if reply_to:
            msg["Reply-To"] = _sanitize_header(reply_to)
        msg["Subject"] = _sanitize_header(subject)
        msg.set_content(body)

        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15) as server:
            if settings.SMTP_USE_TLS:
                server.starttls()
            if settings.SMTP_USER and settings.SMTP_PASSWORD:
                server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            server.send_message(msg)
    except Exception:
        logger.exception("Failed to send new lead notification email")


@router.get("/bootstrap", response_model=PublicBootstrapOut)
async def get_bootstrap(db: AsyncSession = Depends(get_db)) -> PublicBootstrapOut:
    settings_res = await db.execute(select(SiteSetting).where(SiteSetting.id == 1))
    site_settings = settings_res.scalar_one_or_none()
    if site_settings is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Site settings not initialized. Run seed script.",
        )

    products_res = await db.execute(
        select(Product)
        .where(Product.is_published.is_(True))
        .options(selectinload(Product.modules), selectinload(Product.pricing_plans))
        .order_by(Product.sort_order.asc(), Product.id.asc())
    )
    products = list(products_res.scalars().unique().all())
    for p in products:
        p.pricing_plans = [pl for pl in p.pricing_plans if pl.is_published]

    test_res = await db.execute(
        select(Testimonial)
        .where(Testimonial.is_published.is_(True))
        .order_by(Testimonial.sort_order.asc(), Testimonial.id.asc())
    )
    clients_res = await db.execute(
        select(ClientLogo)
        .where(ClientLogo.is_published.is_(True))
        .order_by(ClientLogo.sort_order.asc(), ClientLogo.id.asc())
    )
    team_res = await db.execute(
        select(TeamMember)
        .where(TeamMember.is_published.is_(True))
        .order_by(TeamMember.sort_order.asc(), TeamMember.id.asc())
    )
    faq_res = await db.execute(
        select(FaqItem)
        .where(FaqItem.is_published.is_(True))
        .order_by(FaqItem.sort_order.asc(), FaqItem.id.asc())
    )

    return PublicBootstrapOut(
        settings=SiteSettingOut.model_validate(site_settings),
        products=[ProductOut.model_validate(p) for p in products],
        testimonials=[TestimonialOut.model_validate(t) for t in test_res.scalars().all()],
        clients=[ClientLogoOut.model_validate(c) for c in clients_res.scalars().all()],
        team=[TeamMemberOut.model_validate(m) for m in team_res.scalars().all()],
        faqs=[FaqItemOut.model_validate(f) for f in faq_res.scalars().all()],
    )


@router.get("/products/{slug}", response_model=ProductOut)
async def get_product_by_slug(slug: str, db: AsyncSession = Depends(get_db)) -> ProductOut:
    res = await db.execute(
        select(Product)
        .where(Product.slug == slug, Product.is_published.is_(True))
        .options(selectinload(Product.modules), selectinload(Product.pricing_plans))
    )
    product = res.scalar_one_or_none()
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    product.pricing_plans = [pl for pl in product.pricing_plans if pl.is_published]
    return ProductOut.model_validate(product)


@router.get("/posts", response_model=list[PostOut])
async def list_public_posts(
    category: str | None = None,
    db: AsyncSession = Depends(get_db),
) -> list[PostOut]:
    stmt = select(Post).where(Post.is_published.is_(True))
    if category:
        stmt = stmt.where(Post.category == category)
    stmt = stmt.order_by(Post.published_at.desc(), Post.id.desc())
    res = await db.execute(stmt)
    return [PostOut.model_validate(p) for p in res.scalars().all()]


@router.get("/posts/{slug}", response_model=PostOut)
async def get_public_post(slug: str, db: AsyncSession = Depends(get_db)) -> PostOut:
    res = await db.execute(select(Post).where(Post.slug == slug, Post.is_published.is_(True)))
    post = res.scalar_one_or_none()
    if post is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
    return PostOut.model_validate(post)


@router.post("/leads", response_model=PublicLeadResponse, status_code=status.HTTP_201_CREATED)
async def submit_lead(
    payload: PublicLeadCreate,
    request: Request,
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db),
) -> PublicLeadResponse:
    # Silent honeypot rejection for bots
    if payload.website and payload.website.strip():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid submission")

    lead_rate_limiter.check(request)

    lead = Lead(
        source=payload.source,
        topic=payload.topic,
        organization=payload.organization.strip(),
        contact_name=payload.contact_name.strip(),
        phone=payload.phone.strip(),
        email=str(payload.email) if payload.email else None,
        product_slug=payload.product_slug,
        plan_label=payload.plan_label,
        message=payload.message.strip() if payload.message else None,
        status="new",
    )
    db.add(lead)
    await db.commit()
    await db.refresh(lead)

    settings_res = await db.execute(select(SiteSetting).where(SiteSetting.id == 1))
    site_settings = settings_res.scalar_one_or_none()
    whatsapp_number = "".join(ch for ch in (site_settings.whatsapp if site_settings else "9716801616") if ch.isdigit())

    header = (
        "*New Trial Request (Zetabytes Site)*"
        if lead.source == "trial"
        else f"*New Inquiry ({lead.topic or 'General'})*"
    )
    lines = [
        header,
        f"• *Ref:* #ZB-{lead.id}",
        f"• *Organization:* {lead.organization}",
        f"• *Contact:* {lead.contact_name}",
    ]
    if lead.phone:
        lines.append(f"• *Phone:* {lead.phone}")
    if lead.email:
        lines.append(f"• *Email:* {lead.email}")
    if lead.product_slug:
        lines.append(f"• *Product:* {lead.product_slug}")
    if lead.plan_label:
        lines.append(f"• *Plan:* {lead.plan_label}")
    if lead.message:
        lines.append(f"• *Message:* {lead.message}")

    message_text = "\n".join(lines)
    whatsapp_url = f"https://wa.me/{whatsapp_number}?text={quote(message_text)}"
    summary = f"Saved inquiry #ZB-{lead.id} for {lead.organization}."

    notify_to = site_settings.email if site_settings and site_settings.email else settings.SEED_ADMIN_EMAIL
    if settings.SMTP_HOST and notify_to:
        email_subject = _sanitize_header(
            f"New Website Inquiry #ZB-{lead.id} — {lead.organization} ({lead.contact_name})"
        )
        email_lines = [
            f"New {lead.source} submission received on Zetabytes Nepal:",
            "",
            f"Reference: #ZB-{lead.id}",
            f"Organization: {lead.organization}",
            f"Contact Name: {lead.contact_name}",
            f"Email: {lead.email or 'Not provided'}",
            f"Phone: {lead.phone or 'Not provided'}",
            f"Topic: {lead.topic or 'General'}",
            f"Product: {lead.product_slug or 'N/A'}",
            f"Plan: {lead.plan_label or 'N/A'}",
            "",
            "Message:",
            lead.message or "(No message provided)",
        ]
        background_tasks.add_task(
            _notify_admin_lead_email,
            notify_to,
            lead.email,
            email_subject,
            "\n".join(email_lines),
        )

    return PublicLeadResponse(
        id=lead.id,
        status=lead.status,
        whatsapp_url=whatsapp_url,
        summary=summary,
    )
