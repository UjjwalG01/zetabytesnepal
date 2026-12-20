from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.api.deps import require_admin
from app.db.session import get_db
from app.models.cms import (
    ClientLogo,
    FaqItem,
    Post,
    PricingPlan,
    Product,
    ProductModule,
    SiteSetting,
    TeamMember,
    Testimonial,
    User,
)
from app.schemas.cms import (
    ClientLogoBase,
    ClientLogoOut,
    FaqItemBase,
    FaqItemOut,
    PostBase,
    PostOut,
    PricingPlanBase,
    PricingPlanOut,
    PricingPlanUpdate,
    ProductBase,
    ProductModuleBase,
    ProductModuleOut,
    ProductOut,
    ProductUpdate,
    SiteSettingBase,
    SiteSettingOut,
    TeamMemberBase,
    TeamMemberOut,
    TestimonialBase,
    TestimonialOut,
)

router = APIRouter(prefix="/admin", tags=["admin-cms"])


# ---------- Site Settings ----------
@router.get("/settings", response_model=SiteSettingOut)
async def get_settings(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> SiteSettingOut:
    res = await db.execute(select(SiteSetting).where(SiteSetting.id == 1))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Site settings not initialized")
    return SiteSettingOut.model_validate(row)


@router.put("/settings", response_model=SiteSettingOut)
async def update_settings(
    payload: SiteSettingBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> SiteSettingOut:
    res = await db.execute(select(SiteSetting).where(SiteSetting.id == 1))
    row = res.scalar_one_or_none()
    if row is None:
        row = SiteSetting(id=1, **payload.model_dump())
        db.add(row)
    else:
        for k, v in payload.model_dump().items():
            setattr(row, k, v)
    await db.commit()
    await db.refresh(row)
    return SiteSettingOut.model_validate(row)


# ---------- Products & Modules ----------
@router.get("/products", response_model=list[ProductOut])
async def list_products(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[ProductOut]:
    res = await db.execute(
        select(Product)
        .options(selectinload(Product.modules), selectinload(Product.pricing_plans))
        .order_by(Product.sort_order.asc(), Product.id.asc())
    )
    return [ProductOut.model_validate(p) for p in res.scalars().unique().all()]


@router.post("/products", response_model=ProductOut, status_code=status.HTTP_201_CREATED)
async def create_product(
    payload: ProductBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> ProductOut:
    exists = await db.execute(select(Product).where(Product.slug == payload.slug))
    if exists.scalar_one_or_none():
        raise HTTPException(status_code=409, detail="Product slug already exists")
    product = Product(**payload.model_dump())
    db.add(product)
    await db.commit()
    res = await db.execute(
        select(Product)
        .where(Product.id == product.id)
        .options(selectinload(Product.modules), selectinload(Product.pricing_plans))
    )
    return ProductOut.model_validate(res.scalar_one())


@router.put("/products/{product_id}", response_model=ProductOut)
async def update_product(
    product_id: int,
    payload: ProductUpdate,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> ProductOut:
    res = await db.execute(
        select(Product)
        .where(Product.id == product_id)
        .options(selectinload(Product.modules), selectinload(Product.pricing_plans))
    )
    product = res.scalar_one_or_none()
    if product is None:
        raise HTTPException(status_code=404, detail="Product not found")
    for k, v in payload.model_dump(exclude_unset=True).items():
        setattr(product, k, v)
    await db.commit()
    await db.refresh(product)
    return ProductOut.model_validate(product)


@router.delete("/products/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product(
    product_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(Product).where(Product.id == product_id))
    product = res.scalar_one_or_none()
    if product is None:
        raise HTTPException(status_code=404, detail="Product not found")
    await db.delete(product)
    await db.commit()


@router.post("/products/{product_id}/modules", response_model=ProductModuleOut, status_code=201)
async def create_module(
    product_id: int,
    payload: ProductModuleBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> ProductModuleOut:
    res = await db.execute(select(Product).where(Product.id == product_id))
    if res.scalar_one_or_none() is None:
        raise HTTPException(status_code=404, detail="Product not found")
    mod = ProductModule(product_id=product_id, **payload.model_dump())
    db.add(mod)
    await db.commit()
    await db.refresh(mod)
    return ProductModuleOut.model_validate(mod)


@router.put("/modules/{module_id}", response_model=ProductModuleOut)
async def update_module(
    module_id: int,
    payload: ProductModuleBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> ProductModuleOut:
    res = await db.execute(select(ProductModule).where(ProductModule.id == module_id))
    mod = res.scalar_one_or_none()
    if mod is None:
        raise HTTPException(status_code=404, detail="Module not found")
    for k, v in payload.model_dump().items():
        setattr(mod, k, v)
    await db.commit()
    await db.refresh(mod)
    return ProductModuleOut.model_validate(mod)


@router.delete("/modules/{module_id}", status_code=204)
async def delete_module(
    module_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(ProductModule).where(ProductModule.id == module_id))
    mod = res.scalar_one_or_none()
    if mod is None:
        raise HTTPException(status_code=404, detail="Module not found")
    await db.delete(mod)
    await db.commit()


# ---------- Pricing Plans ----------
@router.get("/pricing", response_model=list[PricingPlanOut])
async def list_pricing(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[PricingPlanOut]:
    res = await db.execute(
        select(PricingPlan).order_by(PricingPlan.product_id.asc(), PricingPlan.sort_order.asc())
    )
    return [PricingPlanOut.model_validate(p) for p in res.scalars().all()]


@router.post("/pricing", response_model=PricingPlanOut, status_code=201)
async def create_pricing(
    payload: PricingPlanBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> PricingPlanOut:
    plan = PricingPlan(**payload.model_dump())
    db.add(plan)
    await db.commit()
    await db.refresh(plan)
    return PricingPlanOut.model_validate(plan)


@router.put("/pricing/{plan_id}", response_model=PricingPlanOut)
async def update_pricing(
    plan_id: int,
    payload: PricingPlanUpdate,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> PricingPlanOut:
    res = await db.execute(select(PricingPlan).where(PricingPlan.id == plan_id))
    plan = res.scalar_one_or_none()
    if plan is None:
        raise HTTPException(status_code=404, detail="Pricing plan not found")
    for k, v in payload.model_dump(exclude_unset=True).items():
        setattr(plan, k, v)
    await db.commit()
    await db.refresh(plan)
    return PricingPlanOut.model_validate(plan)


@router.delete("/pricing/{plan_id}", status_code=204)
async def delete_pricing(
    plan_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(PricingPlan).where(PricingPlan.id == plan_id))
    plan = res.scalar_one_or_none()
    if plan is None:
        raise HTTPException(status_code=404, detail="Pricing plan not found")
    await db.delete(plan)
    await db.commit()


# ---------- Testimonials ----------
@router.get("/testimonials", response_model=list[TestimonialOut])
async def list_testimonials(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[TestimonialOut]:
    res = await db.execute(select(Testimonial).order_by(Testimonial.sort_order.asc(), Testimonial.id.asc()))
    return [TestimonialOut.model_validate(t) for t in res.scalars().all()]


@router.post("/testimonials", response_model=TestimonialOut, status_code=201)
async def create_testimonial(
    payload: TestimonialBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> TestimonialOut:
    row = Testimonial(**payload.model_dump())
    db.add(row)
    await db.commit()
    await db.refresh(row)
    return TestimonialOut.model_validate(row)


@router.put("/testimonials/{item_id}", response_model=TestimonialOut)
async def update_testimonial(
    item_id: int,
    payload: TestimonialBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> TestimonialOut:
    res = await db.execute(select(Testimonial).where(Testimonial.id == item_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    for k, v in payload.model_dump().items():
        setattr(row, k, v)
    await db.commit()
    await db.refresh(row)
    return TestimonialOut.model_validate(row)


@router.delete("/testimonials/{item_id}", status_code=204)
async def delete_testimonial(
    item_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(Testimonial).where(Testimonial.id == item_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    await db.delete(row)
    await db.commit()


# ---------- Client Logos ----------
@router.get("/clients", response_model=list[ClientLogoOut])
async def list_clients(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[ClientLogoOut]:
    res = await db.execute(select(ClientLogo).order_by(ClientLogo.sort_order.asc(), ClientLogo.id.asc()))
    return [ClientLogoOut.model_validate(c) for c in res.scalars().all()]


@router.post("/clients", response_model=ClientLogoOut, status_code=201)
async def create_client(
    payload: ClientLogoBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> ClientLogoOut:
    row = ClientLogo(**payload.model_dump())
    db.add(row)
    await db.commit()
    await db.refresh(row)
    return ClientLogoOut.model_validate(row)


@router.put("/clients/{item_id}", response_model=ClientLogoOut)
async def update_client(
    item_id: int,
    payload: ClientLogoBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> ClientLogoOut:
    res = await db.execute(select(ClientLogo).where(ClientLogo.id == item_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Client not found")
    for k, v in payload.model_dump().items():
        setattr(row, k, v)
    await db.commit()
    await db.refresh(row)
    return ClientLogoOut.model_validate(row)


@router.delete("/clients/{item_id}", status_code=204)
async def delete_client(
    item_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(ClientLogo).where(ClientLogo.id == item_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Client not found")
    await db.delete(row)
    await db.commit()


# ---------- Posts / Case Studies ----------
@router.get("/posts", response_model=list[PostOut])
async def list_posts(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[PostOut]:
    res = await db.execute(select(Post).order_by(Post.created_at.desc()))
    return [PostOut.model_validate(p) for p in res.scalars().all()]


@router.post("/posts", response_model=PostOut, status_code=201)
async def create_post(
    payload: PostBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> PostOut:
    exists = await db.execute(select(Post).where(Post.slug == payload.slug))
    if exists.scalar_one_or_none():
        raise HTTPException(status_code=409, detail="Post slug already exists")
    row = Post(
        **payload.model_dump(),
        published_at=datetime.now(timezone.utc) if payload.is_published else None,
    )
    db.add(row)
    await db.commit()
    await db.refresh(row)
    return PostOut.model_validate(row)


@router.put("/posts/{post_id}", response_model=PostOut)
async def update_post(
    post_id: int,
    payload: PostBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> PostOut:
    res = await db.execute(select(Post).where(Post.id == post_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Post not found")
    was_published = row.is_published
    for k, v in payload.model_dump().items():
        setattr(row, k, v)
    if payload.is_published and not was_published and row.published_at is None:
        row.published_at = datetime.now(timezone.utc)
    await db.commit()
    await db.refresh(row)
    return PostOut.model_validate(row)


@router.delete("/posts/{post_id}", status_code=204)
async def delete_post(
    post_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(Post).where(Post.id == post_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Post not found")
    await db.delete(row)
    await db.commit()


# ---------- Team Members ----------
@router.get("/team", response_model=list[TeamMemberOut])
async def list_team(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[TeamMemberOut]:
    res = await db.execute(select(TeamMember).order_by(TeamMember.sort_order.asc(), TeamMember.id.asc()))
    return [TeamMemberOut.model_validate(m) for m in res.scalars().all()]


@router.post("/team", response_model=TeamMemberOut, status_code=201)
async def create_team_member(
    payload: TeamMemberBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> TeamMemberOut:
    row = TeamMember(**payload.model_dump())
    db.add(row)
    await db.commit()
    await db.refresh(row)
    return TeamMemberOut.model_validate(row)


@router.put("/team/{member_id}", response_model=TeamMemberOut)
async def update_team_member(
    member_id: int,
    payload: TeamMemberBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> TeamMemberOut:
    res = await db.execute(select(TeamMember).where(TeamMember.id == member_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Team member not found")
    for k, v in payload.model_dump().items():
        setattr(row, k, v)
    await db.commit()
    await db.refresh(row)
    return TeamMemberOut.model_validate(row)


@router.delete("/team/{member_id}", status_code=204)
async def delete_team_member(
    member_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(TeamMember).where(TeamMember.id == member_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="Team member not found")
    await db.delete(row)
    await db.commit()


# ---------- FAQs ----------
@router.get("/faqs", response_model=list[FaqItemOut])
async def list_faqs(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[FaqItemOut]:
    res = await db.execute(select(FaqItem).order_by(FaqItem.sort_order.asc(), FaqItem.id.asc()))
    return [FaqItemOut.model_validate(f) for f in res.scalars().all()]


@router.post("/faqs", response_model=FaqItemOut, status_code=201)
async def create_faq(
    payload: FaqItemBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> FaqItemOut:
    row = FaqItem(**payload.model_dump())
    db.add(row)
    await db.commit()
    await db.refresh(row)
    return FaqItemOut.model_validate(row)


@router.put("/faqs/{faq_id}", response_model=FaqItemOut)
async def update_faq(
    faq_id: int,
    payload: FaqItemBase,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> FaqItemOut:
    res = await db.execute(select(FaqItem).where(FaqItem.id == faq_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="FAQ not found")
    for k, v in payload.model_dump().items():
        setattr(row, k, v)
    await db.commit()
    await db.refresh(row)
    return FaqItemOut.model_validate(row)


@router.delete("/faqs/{faq_id}", status_code=204)
async def delete_faq(
    faq_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(FaqItem).where(FaqItem.id == faq_id))
    row = res.scalar_one_or_none()
    if row is None:
        raise HTTPException(status_code=404, detail="FAQ not found")
    await db.delete(row)
    await db.commit()
