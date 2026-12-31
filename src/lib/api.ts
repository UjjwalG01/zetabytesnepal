const API_BASE = "/api/v1";
const ACCESS_KEY = "zb_cms_access_token";
const REFRESH_KEY = "zb_cms_refresh_token";

export function getAccessToken(): string | null {
  try {
    return localStorage.getItem(ACCESS_KEY);
  } catch {
    return null;
  }
}

export function setTokens(access: string, refresh: string) {
  try {
    localStorage.setItem(ACCESS_KEY, access);
    localStorage.setItem(REFRESH_KEY, refresh);
  } catch {
    /* ignore */
  }
}

export function clearTokens() {
  try {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
  } catch {
    /* ignore */
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  auth = false,
): Promise<T> {
  const headers = new Headers(options.headers);
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (auth) {
    const token = getAccessToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (typeof data?.detail === "string") msg = data.detail;
      else if (Array.isArray(data?.detail) && data.detail[0]?.msg) {
        const first = data.detail[0];
        const field = Array.isArray(first.loc) ? first.loc[first.loc.length - 1] : null;
        const clean = String(first.msg).replace(/^Value error,\s*/i, "");
        msg = field && field !== "body" ? `${field}: ${clean}` : clean;
      }
    } catch {
      /* ignore */
    }
    throw new Error(msg);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

// ---------- Types ----------
export interface SiteStat {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
  sub: string;
}

export interface SiteSettingsDTO {
  id: number;
  company_name: string;
  tagline: string;
  phone: string;
  phone_display: string;
  whatsapp: string;
  email: string;
  address: string;
  coordinates: string;
  social_links: Record<string, string>;
  announcement_bar: string | null;
  hero_eyebrow: string;
  hero_title: string;
  hero_emphasis: string;
  hero_subtitle: string;
  hero_video_url?: string | null;
  hero_checks: string[];
  stats: SiteStat[];
  cta_eyebrow: string;
  cta_title: string;
  cta_emphasis: string;
  cta_subtitle: string;
  about_headline: string;
  about_story: string[];
  about_cities: string[];
  updated_at?: string;
}

export interface ProductModuleDTO {
  id: number;
  product_id: number;
  code: string;
  icon_name: string;
  title: string;
  body: string;
  spec: string;
  screenshot_url: string | null;
  sort_order: number;
}

export interface PricingPlanDTO {
  id: number;
  product_id: number;
  name: string;
  tag: string;
  monthly_price_npr: number;
  yearly_discount_pct: number;
  capacity_label: string;
  max_scale: number | null;
  features: string[];
  is_recommended: boolean;
  is_custom_quote: boolean;
  sort_order: number;
  is_published: boolean;
}

export interface ProductDTO {
  id: number;
  slug: string;
  code: string;
  name: string;
  category: string;
  vertical: "fitness" | "education";
  tag: string;
  short_desc: string;
  hero_title: string;
  hero_emphasis: string;
  hero_subtitle: string;
  specs: { label: string; value: string }[];
  use_cases: string[];
  highlights: string[];
  starting_price_label: string;
  cover_image_url: string | null;
  sort_order: number;
  is_published: boolean;
  modules: ProductModuleDTO[];
  pricing_plans: PricingPlanDTO[];
}

export interface TestimonialDTO {
  id: number;
  quote: string;
  author_name: string;
  author_role: string;
  city: string;
  product_label: string;
  avatar_url: string | null;
  sort_order: number;
  is_published: boolean;
}

export interface ClientLogoDTO {
  id: number;
  name: string;
  city: string;
  vertical: "fitness" | "education";
  logo_url: string | null;
  website_url: string | null;
  sort_order: number;
  is_published: boolean;
}

export interface PostDTO {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content_markdown: string;
  category: "blog" | "case-study" | "announcement";
  cover_image_url: string | null;
  author_name: string;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export type LeadStatus = "new" | "contacted" | "demo_scheduled" | "won" | "archived";

export interface LeadReplyDTO {
  id: number;
  lead_id: number;
  channel: "email" | "whatsapp" | "note";
  subject: string | null;
  body: string;
  sent_by: string;
  delivery_status: "sent" | "logged" | "failed";
  error_detail: string | null;
  created_at: string;
}

export interface LeadReplyResponse {
  reply: LeadReplyDTO;
  whatsapp_url: string | null;
  mailto_url: string | null;
}

export interface LeadDTO {
  id: number;
  source: "trial" | "contact";
  topic: string | null;
  organization: string;
  contact_name: string;
  phone: string;
  email: string | null;
  product_slug: string | null;
  plan_label: string | null;
  message: string | null;
  status: LeadStatus;
  internal_notes: string | null;
  replies: LeadReplyDTO[];
  created_at: string;
  updated_at: string;
}

export interface TeamMemberDTO {
  id: number;
  name: string;
  role: string;
  department: string;
  bio: string;
  photo_url: string | null;
  linkedin_url: string | null;
  email: string | null;
  sort_order: number;
  is_published: boolean;
}

export interface FaqItemDTO {
  id: number;
  question: string;
  answer: string;
  sort_order: number;
  is_published: boolean;
}

export interface MediaAssetDTO {
  id: number;
  filename: string;
  url: string;
  mime_type: string;
  size_bytes: number;
  alt_text: string;
  created_at: string;
}

export interface PublicBootstrapDTO {
  settings: SiteSettingsDTO;
  products: ProductDTO[];
  testimonials: TestimonialDTO[];
  clients: ClientLogoDTO[];
  team?: TeamMemberDTO[];
  faqs?: FaqItemDTO[];
}

export interface PublicLeadResponse {
  id: number;
  status: string;
  whatsapp_url: string;
  summary: string;
}
