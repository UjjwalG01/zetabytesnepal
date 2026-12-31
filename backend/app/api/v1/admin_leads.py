import asyncio
import csv
from email.message import EmailMessage
import io
import logging
import smtplib
from urllib.parse import quote
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.api.deps import require_admin
from app.core.config import settings
from app.db.session import get_db
from app.models.cms import Lead, LeadReply, User
from app.schemas.cms import (
    LeadOut,
    LeadReplyCreate,
    LeadReplyOut,
    LeadReplyResponse,
    LeadUpdate,
)

router = APIRouter(prefix="/admin/leads", tags=["admin-leads"])
logger = logging.getLogger(__name__)


def _sanitize_header(value: str) -> str:
    return value.replace("\r", " ").replace("\n", " ").strip()


def _safe_csv_cell(value: object) -> str:
    text = str(value) if value is not None else ""
    if text and text[0] in ("=", "+", "-", "@", "\t", "\r"):
        return f"'{text}"
    return text


@router.get("", response_model=list[LeadOut])
async def list_leads(
    status: str | None = None,
    source: str | None = None,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[LeadOut]:
    stmt = select(Lead).options(selectinload(Lead.replies))
    if status:
        stmt = stmt.where(Lead.status == status)
    if source:
        stmt = stmt.where(Lead.source == source)
    stmt = stmt.order_by(Lead.created_at.desc())
    res = await db.execute(stmt)
    return [LeadOut.model_validate(item) for item in res.scalars().unique().all()]


@router.patch("/{lead_id}", response_model=LeadOut)
async def update_lead(
    lead_id: int,
    payload: LeadUpdate,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> LeadOut:
    res = await db.execute(select(Lead).options(selectinload(Lead.replies)).where(Lead.id == lead_id))
    lead = res.scalar_one_or_none()
    if lead is None:
        raise HTTPException(status_code=404, detail="Lead not found")
    for k, v in payload.model_dump(exclude_unset=True).items():
        setattr(lead, k, v)
    await db.commit()
    res = await db.execute(select(Lead).options(selectinload(Lead.replies)).where(Lead.id == lead_id))
    return LeadOut.model_validate(res.scalar_one())


def _send_smtp_email(to_email: str, subject: str, body: str) -> None:
    msg = EmailMessage()
    sender = _sanitize_header(settings.SMTP_FROM_EMAIL or settings.SMTP_USER or settings.SEED_ADMIN_EMAIL)
    msg["From"] = sender
    msg["To"] = _sanitize_header(to_email)
    msg["Subject"] = _sanitize_header(subject)
    msg.set_content(body)

    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15) as server:
        if settings.SMTP_USE_TLS:
            server.starttls()
        if settings.SMTP_USER and settings.SMTP_PASSWORD:
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        server.send_message(msg)


@router.post("/{lead_id}/replies", response_model=LeadReplyResponse, status_code=201)
async def reply_to_lead(
    lead_id: int,
    payload: LeadReplyCreate,
    admin: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> LeadReplyResponse:
    res = await db.execute(select(Lead).where(Lead.id == lead_id))
    lead = res.scalar_one_or_none()
    if lead is None:
        raise HTTPException(status_code=404, detail="Lead not found")

    delivery_status = "logged"
    error_detail: str | None = None
    whatsapp_url: str | None = None
    mailto_url: str | None = None
    subject = _sanitize_header(payload.subject or f"Re: Your inquiry with Zetabytes Nepal (#ZB-{lead.id})")

    if payload.channel == "email":
        if not lead.email:
            raise HTTPException(status_code=400, detail="This lead does not have an email address")
        mailto_url = f"mailto:{lead.email}?subject={quote(subject)}&body={quote(payload.body)}"
        if settings.SMTP_HOST:
            try:
                await asyncio.to_thread(_send_smtp_email, lead.email, subject, payload.body)
                delivery_status = "sent"
            except Exception:
                logger.exception("SMTP reply delivery failed for lead_id=%s", lead.id)
                delivery_status = "failed"
                error_detail = "Email delivery failed. Please check SMTP configuration and server logs."
    elif payload.channel == "whatsapp":
        digits = "".join(ch for ch in lead.phone if ch.isdigit())
        if len(digits) == 10 and digits.startswith("9"):
            digits = f"977{digits}"
        whatsapp_url = f"https://wa.me/{digits}?text={quote(payload.body)}"

    reply = LeadReply(
        lead_id=lead.id,
        channel=payload.channel,
        subject=subject if payload.channel == "email" else None,
        body=payload.body.strip(),
        sent_by=admin.full_name or admin.email,
        delivery_status=delivery_status,
        error_detail=error_detail,
    )
    db.add(reply)
    if payload.channel in ("email", "whatsapp") and lead.status == "new":
        lead.status = "contacted"
    await db.commit()
    await db.refresh(reply)

    return LeadReplyResponse(
        reply=LeadReplyOut.model_validate(reply),
        whatsapp_url=whatsapp_url,
        mailto_url=mailto_url,
    )


@router.delete("/{lead_id}", status_code=204)
async def delete_lead(
    lead_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(Lead).where(Lead.id == lead_id))
    lead = res.scalar_one_or_none()
    if lead is None:
        raise HTTPException(status_code=404, detail="Lead not found")
    await db.delete(lead)
    await db.commit()


@router.get("/export.csv")
async def export_leads_csv(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> StreamingResponse:
    res = await db.execute(select(Lead).order_by(Lead.created_at.desc()))
    leads = res.scalars().all()

    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(
        ["ID", "Source", "Status", "Organization", "Contact", "Phone", "Email", "Product", "Plan", "Message", "Created At"]
    )
    for l in leads:
        writer.writerow(
            [
                _safe_csv_cell(l.id),
                _safe_csv_cell(l.source),
                _safe_csv_cell(l.status),
                _safe_csv_cell(l.organization),
                _safe_csv_cell(l.contact_name),
                _safe_csv_cell(l.phone),
                _safe_csv_cell(l.email or ""),
                _safe_csv_cell(l.product_slug or ""),
                _safe_csv_cell(l.plan_label or ""),
                _safe_csv_cell(l.message or ""),
                _safe_csv_cell(l.created_at.isoformat()),
            ]
        )
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": 'attachment; filename="zetabytes-leads.csv"'},
    )
