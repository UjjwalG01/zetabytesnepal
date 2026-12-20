from datetime import datetime
from typing import Any

from sqlalchemy import (
    Boolean,
    DateTime,
    ForeignKey,
    Integer,
    JSON,
    String,
    Text,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin


class User(TimestampMixin, Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    full_name: Mapped[str] = mapped_column(String(160), nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(32), default="editor", nullable=False)  # superadmin | editor
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)


class SiteSetting(TimestampMixin, Base):
    __tablename__ = "site_settings"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, default=1)
    company_name: Mapped[str] = mapped_column(String(160), nullable=False)
    tagline: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str] = mapped_column(String(32), nullable=False)
    phone_display: Mapped[str] = mapped_column(String(64), nullable=False)
    whatsapp: Mapped[str] = mapped_column(String(32), nullable=False)
    email: Mapped[str] = mapped_column(String(255), nullable=False)
    address: Mapped[str] = mapped_column(String(255), nullable=False)
    coordinates: Mapped[str] = mapped_column(String(80), default="27.7172° N, 85.3490° E", nullable=False)
    social_links: Mapped[dict[str, Any]] = mapped_column(JSON, default=dict, nullable=False)

    # Homepage editable copy & telemetry
    announcement_bar: Mapped[str | None] = mapped_column(String(255), nullable=True)
    hero_eyebrow: Mapped[str] = mapped_column(String(160), nullable=False)
    hero_title: Mapped[str] = mapped_column(String(255), nullable=False)
    hero_emphasis: Mapped[str] = mapped_column(String(160), nullable=False)
    hero_subtitle: Mapped[str] = mapped_column(Text, nullable=False)
    hero_video_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    hero_checks: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    stats: Mapped[list[dict[str, Any]]] = mapped_column(JSON, default=list, nullable=False)

    cta_eyebrow: Mapped[str] = mapped_column(String(120), nullable=False)
    cta_title: Mapped[str] = mapped_column(String(255), nullable=False)
    cta_emphasis: Mapped[str] = mapped_column(String(160), nullable=False)
    cta_subtitle: Mapped[str] = mapped_column(Text, nullable=False)

    # About page editable story
    about_headline: Mapped[str] = mapped_column(String(255), nullable=False)
    about_story: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    about_cities: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)


class Product(TimestampMixin, Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    slug: Mapped[str] = mapped_column(String(80), unique=True, index=True, nullable=False)
    code: Mapped[str] = mapped_column(String(16), default="01", nullable=False)
    name: Mapped[str] = mapped_column(String(160), nullable=False)
    category: Mapped[str] = mapped_column(String(100), nullable=False)
    vertical: Mapped[str] = mapped_column(String(40), default="fitness", nullable=False)  # fitness | education
    tag: Mapped[str] = mapped_column(String(160), nullable=False)
    short_desc: Mapped[str] = mapped_column(Text, nullable=False)
    hero_title: Mapped[str] = mapped_column(String(255), nullable=False)
    hero_emphasis: Mapped[str] = mapped_column(String(160), nullable=False)
    hero_subtitle: Mapped[str] = mapped_column(Text, nullable=False)
    specs: Mapped[list[dict[str, str]]] = mapped_column(JSON, default=list, nullable=False)
    use_cases: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    highlights: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    starting_price_label: Mapped[str] = mapped_column(String(80), default="", nullable=False)
    cover_image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    is_published: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    modules: Mapped[list["ProductModule"]] = relationship(
        back_populates="product",
        cascade="all, delete-orphan",
        order_by="ProductModule.sort_order",
    )
    pricing_plans: Mapped[list["PricingPlan"]] = relationship(
        back_populates="product",
        cascade="all, delete-orphan",
        order_by="PricingPlan.sort_order",
    )


class ProductModule(TimestampMixin, Base):
    __tablename__ = "product_modules"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    product_id: Mapped[int] = mapped_column(
        ForeignKey("products.id", ondelete="CASCADE"), index=True, nullable=False
    )
    code: Mapped[str] = mapped_column(String(16), default="01", nullable=False)
    icon_name: Mapped[str] = mapped_column(String(64), default="Users", nullable=False)
    title: Mapped[str] = mapped_column(String(160), nullable=False)
    body: Mapped[str] = mapped_column(Text, nullable=False)
    spec: Mapped[str] = mapped_column(String(160), default="", nullable=False)
    screenshot_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    product: Mapped["Product"] = relationship(back_populates="modules")


class PricingPlan(TimestampMixin, Base):
    __tablename__ = "pricing_plans"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    product_id: Mapped[int] = mapped_column(
        ForeignKey("products.id", ondelete="CASCADE"), index=True, nullable=False
    )
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    tag: Mapped[str] = mapped_column(String(180), nullable=False)
    monthly_price_npr: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    yearly_discount_pct: Mapped[int] = mapped_column(Integer, default=15, nullable=False)
    capacity_label: Mapped[str] = mapped_column(String(120), default="", nullable=False)
    max_scale: Mapped[int | None] = mapped_column(Integer, nullable=True)
    features: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    is_recommended: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    is_custom_quote: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    is_published: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    product: Mapped["Product"] = relationship(back_populates="pricing_plans")


class Testimonial(TimestampMixin, Base):
    __tablename__ = "testimonials"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    quote: Mapped[str] = mapped_column(Text, nullable=False)
    author_name: Mapped[str] = mapped_column(String(140), nullable=False)
    author_role: Mapped[str] = mapped_column(String(180), nullable=False)
    city: Mapped[str] = mapped_column(String(80), default="Kathmandu", nullable=False)
    product_label: Mapped[str] = mapped_column(String(120), default="Zean Suite", nullable=False)
    avatar_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    is_published: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)


class ClientLogo(TimestampMixin, Base):
    __tablename__ = "client_logos"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(160), nullable=False)
    city: Mapped[str] = mapped_column(String(80), default="Kathmandu", nullable=False)
    vertical: Mapped[str] = mapped_column(String(40), default="fitness", nullable=False)
    logo_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    website_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    is_published: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)


class Post(TimestampMixin, Base):
    __tablename__ = "posts"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    slug: Mapped[str] = mapped_column(String(160), unique=True, index=True, nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    excerpt: Mapped[str] = mapped_column(Text, nullable=False)
    content_markdown: Mapped[str] = mapped_column(Text, nullable=False)
    category: Mapped[str] = mapped_column(String(40), default="blog", nullable=False)  # blog | case-study | announcement
    cover_image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    author_name: Mapped[str] = mapped_column(String(120), default="Zetabytes Team", nullable=False)
    is_published: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    published_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class Lead(TimestampMixin, Base):
    __tablename__ = "leads"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    source: Mapped[str] = mapped_column(String(32), default="trial", nullable=False)  # trial | contact
    topic: Mapped[str | None] = mapped_column(String(120), nullable=True)
    organization: Mapped[str] = mapped_column(String(200), nullable=False)
    contact_name: Mapped[str] = mapped_column(String(140), nullable=False)
    phone: Mapped[str] = mapped_column(String(40), nullable=False)
    email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    product_slug: Mapped[str | None] = mapped_column(String(80), nullable=True)
    plan_label: Mapped[str | None] = mapped_column(String(160), nullable=True)
    message: Mapped[str | None] = mapped_column(Text, nullable=True)
    status: Mapped[str] = mapped_column(String(32), default="new", index=True, nullable=False)
    internal_notes: Mapped[str | None] = mapped_column(Text, nullable=True)

    replies: Mapped[list["LeadReply"]] = relationship(
        back_populates="lead",
        cascade="all, delete-orphan",
        order_by="LeadReply.created_at.desc()",
    )


class LeadReply(TimestampMixin, Base):
    __tablename__ = "lead_replies"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    lead_id: Mapped[int] = mapped_column(
        ForeignKey("leads.id", ondelete="CASCADE"), index=True, nullable=False
    )
    channel: Mapped[str] = mapped_column(String(24), default="email", nullable=False)  # email | whatsapp | note
    subject: Mapped[str | None] = mapped_column(String(255), nullable=True)
    body: Mapped[str] = mapped_column(Text, nullable=False)
    sent_by: Mapped[str] = mapped_column(String(160), default="Admin", nullable=False)
    delivery_status: Mapped[str] = mapped_column(String(24), default="logged", nullable=False)  # sent | logged | failed
    error_detail: Mapped[str | None] = mapped_column(String(500), nullable=True)

    lead: Mapped["Lead"] = relationship(back_populates="replies")


class TeamMember(TimestampMixin, Base):
    __tablename__ = "team_members"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(140), nullable=False)
    role: Mapped[str] = mapped_column(String(160), nullable=False)
    department: Mapped[str] = mapped_column(String(100), default="Engineering", nullable=False)
    bio: Mapped[str] = mapped_column(Text, default="", nullable=False)
    photo_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    linkedin_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    is_published: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)


class FaqItem(TimestampMixin, Base):
    __tablename__ = "faq_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    question: Mapped[str] = mapped_column(String(300), nullable=False)
    answer: Mapped[str] = mapped_column(Text, nullable=False)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    is_published: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)


class MediaAsset(TimestampMixin, Base):
    __tablename__ = "media_assets"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    filename: Mapped[str] = mapped_column(String(255), nullable=False)
    stored_name: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    url: Mapped[str] = mapped_column(String(500), nullable=False)
    mime_type: Mapped[str] = mapped_column(String(100), nullable=False)
    size_bytes: Mapped[int] = mapped_column(Integer, nullable=False)
    alt_text: Mapped[str] = mapped_column(String(255), default="", nullable=False)
    uploaded_by_id: Mapped[int | None] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True
    )
