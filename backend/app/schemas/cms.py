from datetime import datetime
from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator
import re


NEPALI_PHONE_RE = re.compile(r"^(?:\+?977[- ]?)?9[678]\d{8}$")
SAFE_URL_RE = re.compile(r"^(?:https?://|/(?!/))", re.IGNORECASE)


def _validate_safe_url(value: str | None, field_label: str = "URL") -> str | None:
    if value is None:
        return None
    cleaned = value.strip()
    if not cleaned:
        return None
    if not SAFE_URL_RE.match(cleaned):
        raise ValueError(f"{field_label} must start with http://, https://, or /")
    return cleaned


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)


# ---------- Auth ----------
class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)


class RefreshRequest(BaseModel):
    refresh_token: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class UserOut(ORMModel):
    id: int
    email: EmailStr
    full_name: str
    role: str
    is_active: bool
    created_at: datetime


class ChangePasswordRequest(BaseModel):
    current_password: str = Field(min_length=1, max_length=128)
    new_password: str = Field(min_length=12, max_length=128)


class MessageResponse(BaseModel):
    message: str


# ---------- Site Settings ----------
class SiteSettingBase(BaseModel):
    company_name: str = Field(min_length=2, max_length=160)
    tagline: str = Field(min_length=2, max_length=255)
    phone: str = Field(min_length=7, max_length=32)
    phone_display: str = Field(min_length=7, max_length=64)
    whatsapp: str = Field(min_length=7, max_length=32)
    email: EmailStr
    address: str = Field(min_length=3, max_length=255)
    coordinates: str = Field(default="27.7172° N, 85.3490° E", max_length=80)
    social_links: dict[str, Any] = Field(default_factory=dict)

    announcement_bar: str | None = Field(default=None, max_length=255)
    hero_eyebrow: str = Field(min_length=2, max_length=160)
    hero_title: str = Field(min_length=2, max_length=255)
    hero_emphasis: str = Field(min_length=1, max_length=160)
    hero_subtitle: str = Field(min_length=5)
    hero_video_url: str | None = Field(default=None, max_length=500)
    hero_checks: list[str] = Field(default_factory=list)
    stats: list[dict[str, Any]] = Field(default_factory=list)

    cta_eyebrow: str = Field(min_length=2, max_length=120)
    cta_title: str = Field(min_length=2, max_length=255)
    cta_emphasis: str = Field(min_length=1, max_length=160)
    cta_subtitle: str = Field(min_length=5)

    about_headline: str = Field(min_length=2, max_length=255)
    about_story: list[str] = Field(default_factory=list)
    about_cities: list[str] = Field(default_factory=list)

    @field_validator("hero_video_url")
    @classmethod
    def check_hero_video_url(cls, v: str | None) -> str | None:
        return _validate_safe_url(v, "Hero video URL")

    @field_validator("social_links")
    @classmethod
    def check_social_links(cls, v: dict[str, Any]) -> dict[str, Any]:
        cleaned: dict[str, Any] = {}
        for key, raw in v.items():
            if raw is None or str(raw).strip() == "":
                cleaned[key] = ""
                continue
            url = str(raw).strip()
            if url == "#":
                cleaned[key] = ""
                continue
            if not re.match(r"^https?://", url, re.IGNORECASE):
                raise ValueError(f"Social link '{key}' must start with http:// or https://")
            cleaned[key] = url
        return cleaned


class SiteSettingOut(SiteSettingBase, ORMModel):
    id: int
    updated_at: datetime


# ---------- Product Modules ----------
class ProductModuleBase(BaseModel):
    code: str = Field(default="01", max_length=16)
    icon_name: str = Field(default="Users", max_length=64)
    title: str = Field(min_length=2, max_length=160)
    body: str = Field(min_length=4)
    spec: str = Field(default="", max_length=160)
    screenshot_url: str | None = Field(default=None, max_length=500)
    sort_order: int = 0

    @field_validator("screenshot_url")
    @classmethod
    def check_screenshot_url(cls, v: str | None) -> str | None:
        return _validate_safe_url(v, "Screenshot URL")


class ProductModuleOut(ProductModuleBase, ORMModel):
    id: int
    product_id: int


# ---------- Pricing Plans ----------
class PricingPlanBase(BaseModel):
    product_id: int
    name: str = Field(min_length=2, max_length=120)
    tag: str = Field(min_length=2, max_length=180)
    monthly_price_npr: int = Field(ge=0)
    yearly_discount_pct: int = Field(default=15, ge=0, le=90)
    capacity_label: str = Field(default="", max_length=120)
    max_scale: int | None = Field(default=None, ge=0)
    features: list[str] = Field(default_factory=list)
    is_recommended: bool = False
    is_custom_quote: bool = False
    sort_order: int = 0
    is_published: bool = True


class PricingPlanUpdate(BaseModel):
    product_id: int | None = None
    name: str | None = Field(default=None, min_length=2, max_length=120)
    tag: str | None = Field(default=None, min_length=2, max_length=180)
    monthly_price_npr: int | None = Field(default=None, ge=0)
    yearly_discount_pct: int | None = Field(default=None, ge=0, le=90)
    capacity_label: str | None = None
    max_scale: int | None = None
    features: list[str] | None = None
    is_recommended: bool | None = None
    is_custom_quote: bool | None = None
    sort_order: int | None = None
    is_published: bool | None = None


class PricingPlanOut(PricingPlanBase, ORMModel):
    id: int


# ---------- Products ----------
class ProductBase(BaseModel):
    slug: str = Field(min_length=2, max_length=80, pattern=r"^[a-z0-9-]+$")
    code: str = Field(default="01", max_length=16)
    name: str = Field(min_length=2, max_length=160)
    category: str = Field(min_length=2, max_length=100)
    vertical: Literal["fitness", "education"] = "fitness"
    tag: str = Field(min_length=2, max_length=160)
    short_desc: str = Field(min_length=4)
    hero_title: str = Field(min_length=2, max_length=255)
    hero_emphasis: str = Field(min_length=1, max_length=160)
    hero_subtitle: str = Field(min_length=4)
    specs: list[dict[str, str]] = Field(default_factory=list)
    use_cases: list[str] = Field(default_factory=list)
    highlights: list[str] = Field(default_factory=list)
    starting_price_label: str = Field(default="", max_length=80)
    cover_image_url: str | None = Field(default=None, max_length=500)
    sort_order: int = 0
    is_published: bool = True

    @field_validator("cover_image_url")
    @classmethod
    def check_product_cover_url(cls, v: str | None) -> str | None:
        return _validate_safe_url(v, "Cover image URL")


class ProductUpdate(BaseModel):
    slug: str | None = Field(default=None, min_length=2, max_length=80, pattern=r"^[a-z0-9-]+$")
    code: str | None = None
    name: str | None = None
    category: str | None = None
    vertical: Literal["fitness", "education"] | None = None
    tag: str | None = None
    short_desc: str | None = None
    hero_title: str | None = None
    hero_emphasis: str | None = None
    hero_subtitle: str | None = None
    specs: list[dict[str, str]] | None = None
    use_cases: list[str] | None = None
    highlights: list[str] | None = None
    starting_price_label: str | None = None
    cover_image_url: str | None = None
    sort_order: int | None = None
    is_published: bool | None = None

    @field_validator("cover_image_url")
    @classmethod
    def check_product_update_cover_url(cls, v: str | None) -> str | None:
        return _validate_safe_url(v, "Cover image URL")


class ProductOut(ProductBase, ORMModel):
    id: int
    modules: list[ProductModuleOut] = Field(default_factory=list)
    pricing_plans: list[PricingPlanOut] = Field(default_factory=list)


# ---------- Testimonials ----------
class TestimonialBase(BaseModel):
    quote: str = Field(min_length=8)
    author_name: str = Field(min_length=2, max_length=140)
    author_role: str = Field(min_length=2, max_length=180)
    city: str = Field(default="Kathmandu", max_length=80)
    product_label: str = Field(default="Zean Suite", max_length=120)
    avatar_url: str | None = Field(default=None, max_length=500)
    sort_order: int = 0
    is_published: bool = True

    @field_validator("avatar_url")
    @classmethod
    def check_avatar_url(cls, v: str | None) -> str | None:
        return _validate_safe_url(v, "Avatar URL")


class TestimonialOut(TestimonialBase, ORMModel):
    id: int


# ---------- Client Logos ----------
class ClientLogoBase(BaseModel):
    name: str = Field(min_length=2, max_length=160)
    city: str = Field(default="Kathmandu", max_length=80)
    vertical: Literal["fitness", "education"] = "fitness"
    logo_url: str | None = Field(default=None, max_length=500)
    website_url: str | None = Field(default=None, max_length=500)
    sort_order: int = 0
    is_published: bool = True

    @field_validator("logo_url", "website_url")
    @classmethod
    def check_client_urls(cls, v: str | None) -> str | None:
        return _validate_safe_url(v, "Client URL")


class ClientLogoOut(ClientLogoBase, ORMModel):
    id: int


# ---------- Posts / Case Studies ----------
class PostBase(BaseModel):
    slug: str = Field(min_length=2, max_length=160, pattern=r"^[a-z0-9-]+$")
    title: str = Field(min_length=4, max_length=255)
    excerpt: str = Field(min_length=10)
    content_markdown: str = Field(min_length=10)
    category: Literal["blog", "case-study", "announcement"] = "blog"
    cover_image_url: str | None = Field(default=None, max_length=500)
    author_name: str = Field(default="Zetabytes Team", max_length=120)
    is_published: bool = False

    @field_validator("cover_image_url")
    @classmethod
    def check_post_cover_url(cls, v: str | None) -> str | None:
        return _validate_safe_url(v, "Cover image URL")


class PostOut(PostBase, ORMModel):
    id: int
    published_at: datetime | None
    created_at: datetime
    updated_at: datetime


# ---------- Leads ----------
LeadStatus = Literal["new", "contacted", "demo_scheduled", "won", "archived"]


class PublicLeadCreate(BaseModel):
    source: Literal["trial", "contact"] = "trial"
    topic: str | None = Field(default=None, max_length=120)
    organization: str = Field(min_length=2, max_length=200)
    contact_name: str = Field(min_length=2, max_length=140)
    phone: str = Field(default="", max_length=40)
    email: EmailStr | None = None
    product_slug: str | None = Field(default=None, max_length=80)
    plan_label: str | None = Field(default=None, max_length=160)
    message: str | None = Field(default=None, max_length=2000)
    website: str | None = None  # Honeypot field — must stay empty

    @field_validator("email", mode="before")
    @classmethod
    def empty_email_to_none(cls, v: Any) -> Any:
        if isinstance(v, str) and not v.strip():
            return None
        return v

    @field_validator("phone", mode="before")
    @classmethod
    def validate_phone(cls, v: Any) -> str:
        if v is None:
            return ""
        cleaned = str(v).strip()
        if not cleaned:
            return ""
        digits = re.sub(r"\D", "", cleaned)
        if not re.match(r"^\+?[\d\s\-().]{7,25}$", cleaned) or not (7 <= len(digits) <= 15):
            raise ValueError("Enter a valid phone number (7–15 digits, with optional country code)")
        return cleaned


class PublicLeadResponse(BaseModel):
    id: int
    status: str
    whatsapp_url: str
    summary: str


class LeadReplyCreate(BaseModel):
    channel: Literal["email", "whatsapp", "note"] = "email"
    subject: str | None = Field(default=None, max_length=255)
    body: str = Field(min_length=1, max_length=5000)


class LeadReplyOut(ORMModel):
    id: int
    lead_id: int
    channel: str
    subject: str | None
    body: str
    sent_by: str
    delivery_status: str
    error_detail: str | None
    created_at: datetime


class LeadReplyResponse(BaseModel):
    reply: LeadReplyOut
    whatsapp_url: str | None = None
    mailto_url: str | None = None


class LeadOut(ORMModel):
    id: int
    source: str
    topic: str | None
    organization: str
    contact_name: str
    phone: str
    email: str | None
    product_slug: str | None
    plan_label: str | None
    message: str | None
    status: str
    internal_notes: str | None
    replies: list[LeadReplyOut] = Field(default_factory=list)
    created_at: datetime
    updated_at: datetime


class LeadUpdate(BaseModel):
    status: LeadStatus | None = None
    internal_notes: str | None = None


# ---------- Media ----------
class MediaAssetOut(ORMModel):
    id: int
    filename: str
    url: str
    mime_type: str
    size_bytes: int
    alt_text: str
    created_at: datetime


# ---------- Team Members ----------
class TeamMemberBase(BaseModel):
    name: str = Field(min_length=2, max_length=140)
    role: str = Field(min_length=2, max_length=160)
    department: str = Field(default="Engineering", max_length=100)
    bio: str = Field(default="", max_length=1000)
    photo_url: str | None = Field(default=None, max_length=500)
    linkedin_url: str | None = Field(default=None, max_length=500)
    email: str | None = Field(default=None, max_length=255)
    sort_order: int = 0
    is_published: bool = True

    @field_validator("photo_url", "linkedin_url")
    @classmethod
    def check_team_urls(cls, v: str | None) -> str | None:
        return _validate_safe_url(v, "Team URL")


class TeamMemberOut(TeamMemberBase, ORMModel):
    id: int


# ---------- FAQs ----------
class FaqItemBase(BaseModel):
    question: str = Field(min_length=4, max_length=300)
    answer: str = Field(min_length=4, max_length=3000)
    sort_order: int = 0
    is_published: bool = True


class FaqItemOut(FaqItemBase, ORMModel):
    id: int


# ---------- Public Bootstrap ----------
class PublicBootstrapOut(BaseModel):
    settings: SiteSettingOut
    products: list[ProductOut]
    testimonials: list[TestimonialOut]
    clients: list[ClientLogoOut]
    team: list[TeamMemberOut] = Field(default_factory=list)
    faqs: list[FaqItemOut] = Field(default_factory=list)
