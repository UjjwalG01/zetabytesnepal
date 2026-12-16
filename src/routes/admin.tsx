import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  apiFetch,
  clearTokens,
  getAccessToken,
  setTokens,
  type ClientLogoDTO,
  type LeadDTO,
  type LeadStatus,
  type MediaAssetDTO,
  type PostDTO,
  type PricingPlanDTO,
  type ProductDTO,
  type SiteSettingsDTO,
  type TestimonialDTO,
} from "@/lib/api";
import { CMS_BOOTSTRAP_KEY } from "@/lib/cms";
import { Logo } from "@/components/zeta/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Inbox,
  Settings,
  Package,
  CreditCard,
  MessageSquareQuote,
  FileText,
  Image as ImageIcon,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Save,
  Download,
  Copy,
  Upload,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
  head: () => ({
    meta: [{ title: "CMS Admin — Zetabytes Nepal" }],
  }),
});

type TabKey = "leads" | "settings" | "products" | "pricing" | "testimonials" | "posts" | "media";

const TABS: { id: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "leads", label: "Leads & CRM", icon: Inbox },
  { id: "settings", label: "Site Settings", icon: Settings },
  { id: "products", label: "Products", icon: Package },
  { id: "pricing", label: "NPR Pricing", icon: CreditCard },
  { id: "testimonials", label: "Testimonials & Clients", icon: MessageSquareQuote },
  { id: "posts", label: "Blog & Case Studies", icon: FileText },
  { id: "media", label: "Media Library", icon: ImageIcon },
];

function AdminPage() {
  const [token, setToken] = useState<string | null>(() => getAccessToken());
  const [tab, setTab] = useState<TabKey>("leads");

  const meQuery = useQuery({
    queryKey: ["admin", "me", token],
    queryFn: () => apiFetch<{ id: number; email: string; full_name: string; role: string }>("/auth/me", {}, true),
    enabled: !!token,
    retry: false,
  });

  useEffect(() => {
    if (meQuery.isError) {
      clearTokens();
      setToken(null);
    }
  }, [meQuery.isError]);

  if (!token || !meQuery.data) {
    return (
      <AdminLogin
        loading={!!token && meQuery.isLoading}
        onSuccess={(access, refresh) => {
          setTokens(access, refresh);
          setToken(access);
        }}
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <Logo compact />
          <span className="rounded bg-brand/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand">
            CMS
          </span>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
                  active
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-surface hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {t.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-border p-4 text-xs">
          <div className="font-medium text-foreground">{meQuery.data.full_name}</div>
          <div className="truncate font-mono text-[10px] text-muted-foreground">
            {meQuery.data.email}
          </div>
          <div className="mt-3 flex gap-2">
            <Button variant="outline" size="sm" asChild className="h-7 flex-1 text-[11px]">
              <Link to="/">
                Site <ExternalLink className="ml-1 h-3 w-3" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-7 px-2 text-[11px]"
              onClick={() => {
                clearTokens();
                setToken(null);
              }}
            >
              <LogOut className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Tab Bar */}
        <header className="flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto">
            <span className="font-heading text-base font-bold text-foreground">
              {TABS.find((t) => t.id === tab)?.label}
            </span>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <select
              value={tab}
              onChange={(e) => setTab(e.target.value as TabKey)}
              className="h-8 rounded-md border border-border bg-background px-2 text-xs"
            >
              {TABS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
            <Button
              size="sm"
              variant="outline"
              className="h-8 px-2"
              onClick={() => {
                clearTokens();
                setToken(null);
              }}
            >
              <LogOut className="h-3.5 w-3.5" />
            </Button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {tab === "leads" && <LeadsPanel />}
          {tab === "settings" && <SettingsPanel />}
          {tab === "products" && <ProductsPanel />}
          {tab === "pricing" && <PricingPanel />}
          {tab === "testimonials" && <TestimonialsClientsPanel />}
          {tab === "posts" && <PostsPanel />}
          {tab === "media" && <MediaPanel />}
        </main>
      </div>
    </div>
  );
}

/* ==================== LOGIN ==================== */
function AdminLogin({
  loading,
  onSuccess,
}: {
  loading: boolean;
  onSuccess: (access: string, refresh: string) => void;
}) {
  const [email, setEmail] = useState("admin@zetabytesnepal.com.np");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiFetch<{ access_token: string; refresh_token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      toast.success("Signed in to Zetabytes CMS");
      onSuccess(res.access_token, res.refresh_token);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface/60 px-4">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <Logo compact />
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Admin CMS
          </span>
        </div>
        <h1 className="mt-6 font-heading text-2xl font-bold text-foreground">Sign in</h1>
        <p className="mt-1 text-xs text-muted-foreground">
          Manage leads, NPR pricing, products, testimonials, and site content.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="admin-email">Email</Label>
            <Input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="admin-pass">Password</Label>
            <Input
              id="admin-pass"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
            />
          </div>
          <Button
            type="submit"
            disabled={submitting || loading}
            className="w-full bg-foreground text-background hover:bg-foreground/90"
          >
            {submitting || loading ? "Signing in…" : "Sign in to CMS"}
          </Button>
        </form>

        <div className="mt-6 border-t border-border pt-4 text-center text-xs text-muted-foreground">
          <Link to="/" className="hover:text-brand">
            ← Back to public website
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ==================== LEADS CRM ==================== */
function LeadsPanel() {
  const qc = useQueryClient();
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const { data: leads = [], isLoading } = useQuery({
    queryKey: ["admin", "leads", statusFilter],
    queryFn: () =>
      apiFetch<LeadDTO[]>(
        statusFilter === "all" ? "/admin/leads" : `/admin/leads?status=${statusFilter}`,
        {},
        true,
      ),
  });

  const updateLead = async (id: number, patch: Partial<Pick<LeadDTO, "status" | "internal_notes">>) => {
    try {
      await apiFetch(`/admin/leads/${id}`, { method: "PATCH", body: JSON.stringify(patch) }, true);
      toast.success("Lead updated");
      qc.invalidateQueries({ queryKey: ["admin", "leads"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    }
  };

  const deleteLead = async (id: number) => {
    await apiFetch(`/admin/leads/${id}`, { method: "DELETE" }, true);
    toast.success("Lead deleted");
    qc.invalidateQueries({ queryKey: ["admin", "leads"] });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["all", "new", "contacted", "demo_scheduled", "won", "archived"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className={`rounded-md border px-3 py-1 font-mono text-[11px] capitalize transition-colors ${
                statusFilter === s
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.replace("_", " ")}
            </button>
          ))}
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={async () => {
            const token = getAccessToken();
            const res = await fetch("/api/v1/admin/leads/export.csv", {
              headers: token ? { Authorization: `Bearer ${token}` } : {},
            });
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "zetabytes-leads.csv";
            a.click();
            URL.revokeObjectURL(url);
          }}
        >
          <Download className="mr-1.5 h-3.5 w-3.5" /> Export CSV
        </Button>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-sm text-muted-foreground">Loading leads…</div>
      ) : leads.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center text-sm text-muted-foreground">
          No leads yet. Submit a Trial or Contact form on the public website to see them here.
        </div>
      ) : (
        <div className="space-y-3">
          {leads.map((lead) => (
            <div key={lead.id} className="rounded-xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">#ZB-{lead.id}</span>
                    <span className="rounded bg-surface px-2 py-0.5 font-mono text-[10px] uppercase text-foreground">
                      {lead.source}
                    </span>
                    {lead.product_slug && (
                      <span className="rounded bg-brand/10 px-2 py-0.5 font-mono text-[10px] text-brand">
                        {lead.product_slug}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-foreground">
                    {lead.organization} — {lead.contact_name}
                  </h3>
                  <div className="mt-1 flex flex-wrap gap-3 font-mono text-xs text-muted-foreground">
                    <span>{lead.phone}</span>
                    {lead.email && <span>{lead.email}</span>}
                    {lead.plan_label && <span>Plan: {lead.plan_label}</span>}
                  </div>
                  {lead.message && (
                    <p className="mt-2 text-xs text-foreground/85">{lead.message}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={lead.status}
                    onChange={(e) => updateLead(lead.id, { status: e.target.value as LeadStatus })}
                    className="h-8 rounded-md border border-border bg-background px-2.5 text-xs font-medium"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="demo_scheduled">Demo Scheduled</option>
                    <option value="won">Won</option>
                    <option value="archived">Archived</option>
                  </select>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 px-2 text-destructive hover:text-destructive"
                    onClick={() => deleteLead(lead.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ==================== SITE SETTINGS ==================== */
function SettingsPanel() {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["admin", "settings"],
    queryFn: () => apiFetch<SiteSettingsDTO>("/admin/settings", {}, true),
  });
  const [form, setForm] = useState<SiteSettingsDTO | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  if (!form) return <div className="py-12 text-center text-sm text-muted-foreground">Loading settings…</div>;

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/admin/settings", { method: "PUT", body: JSON.stringify(form) }, true);
      toast.success("Site settings published live");
      qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
      qc.invalidateQueries({ queryKey: ["admin", "settings"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-6 rounded-xl border border-border bg-card p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company Name" value={form.company_name} onChange={(v) => setForm({ ...form, company_name: v })} />
        <Field label="Tagline" value={form.tagline} onChange={(v) => setForm({ ...form, tagline: v })} />
        <Field label="Phone (digits)" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
        <Field label="Phone Display" value={form.phone_display} onChange={(v) => setForm({ ...form, phone_display: v })} />
        <Field label="WhatsApp Number" value={form.whatsapp} onChange={(v) => setForm({ ...form, whatsapp: v })} />
        <Field label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
        <Field label="Office Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} />
        <Field
          label="Announcement Banner (optional)"
          value={form.announcement_bar ?? ""}
          onChange={(v) => setForm({ ...form, announcement_bar: v || null })}
        />
      </div>

      <div className="border-t border-border pt-5">
        <h3 className="font-heading text-sm font-bold">Homepage Hero</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Eyebrow" value={form.hero_eyebrow} onChange={(v) => setForm({ ...form, hero_eyebrow: v })} />
          <Field label="Title" value={form.hero_title} onChange={(v) => setForm({ ...form, hero_title: v })} />
          <Field label="Italic Emphasis" value={form.hero_emphasis} onChange={(v) => setForm({ ...form, hero_emphasis: v })} />
          <div className="sm:col-span-2 space-y-1.5">
            <Label className="text-xs">Hero Subtitle</Label>
            <Textarea
              rows={3}
              value={form.hero_subtitle}
              onChange={(e) => setForm({ ...form, hero_subtitle: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-5">
        <h3 className="font-heading text-sm font-bold">CTA Section</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="CTA Eyebrow" value={form.cta_eyebrow} onChange={(v) => setForm({ ...form, cta_eyebrow: v })} />
          <Field label="CTA Title" value={form.cta_title} onChange={(v) => setForm({ ...form, cta_title: v })} />
          <Field label="CTA Emphasis" value={form.cta_emphasis} onChange={(v) => setForm({ ...form, cta_emphasis: v })} />
          <div className="sm:col-span-2 space-y-1.5">
            <Label className="text-xs">CTA Subtitle</Label>
            <Textarea
              rows={2}
              value={form.cta_subtitle}
              onChange={(e) => setForm({ ...form, cta_subtitle: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-border pt-4">
        <Button type="submit" disabled={saving} className="bg-foreground text-background hover:bg-foreground/90">
          <Save className="mr-1.5 h-4 w-4" />
          {saving ? "Saving…" : "Save & Publish Changes"}
        </Button>
      </div>
    </form>
  );
}

/* ==================== PRODUCTS ==================== */
function ProductsPanel() {
  const qc = useQueryClient();
  const { data: products = [] } = useQuery({
    queryKey: ["admin", "products"],
    queryFn: () => apiFetch<ProductDTO[]>("/admin/products", {}, true),
  });
  const [editing, setEditing] = useState<ProductDTO | null>(null);

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    try {
      await apiFetch(
        `/admin/products/${editing.id}`,
        {
          method: "PUT",
          body: JSON.stringify({
            name: editing.name,
            category: editing.category,
            tag: editing.tag,
            short_desc: editing.short_desc,
            hero_title: editing.hero_title,
            hero_emphasis: editing.hero_emphasis,
            hero_subtitle: editing.hero_subtitle,
            starting_price_label: editing.starting_price_label,
            cover_image_url: editing.cover_image_url,
            is_published: editing.is_published,
          }),
        },
        true,
      );
      toast.success(`Updated ${editing.name}`);
      setEditing(null);
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    }
  };

  return (
    <div className="space-y-4">
      {editing && (
        <form onSubmit={saveProduct} className="space-y-4 rounded-xl border border-brand bg-card p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-base font-bold">Editing {editing.name}</h3>
            <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Product Name" value={editing.name} onChange={(v) => setEditing({ ...editing, name: v })} />
            <Field label="Tagline" value={editing.tag} onChange={(v) => setEditing({ ...editing, tag: v })} />
            <Field label="Starting Price Label" value={editing.starting_price_label} onChange={(v) => setEditing({ ...editing, starting_price_label: v })} />
            <Field label="Cover Image URL" value={editing.cover_image_url ?? ""} onChange={(v) => setEditing({ ...editing, cover_image_url: v || null })} />
            <div className="sm:col-span-2 space-y-1.5">
              <Label className="text-xs">Short Description</Label>
              <Textarea rows={2} value={editing.short_desc} onChange={(e) => setEditing({ ...editing, short_desc: e.target.value })} />
            </div>
          </div>
          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={editing.is_published}
                onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
              />
              Published on public website
            </label>
            <Button type="submit" size="sm" className="bg-foreground text-background">
              <Save className="mr-1.5 h-3.5 w-3.5" /> Save Product
            </Button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {products.map((p) => (
          <div key={p.id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-foreground">
                  {p.code} · {p.slug}
                </div>
                <h3 className="font-heading text-base font-bold">{p.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{p.short_desc}</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => setEditing(p)}>
                Edit
              </Button>
            </div>
            <div className="mt-3 flex gap-3 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
              <span>{p.modules.length} modules</span>
              <span>{p.pricing_plans.length} plans</span>
              <span className={p.is_published ? "text-brand-2" : "text-amber-600"}>
                {p.is_published ? "Published" : "Draft"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== PRICING ==================== */
function PricingPanel() {
  const qc = useQueryClient();
  const { data: plans = [] } = useQuery({
    queryKey: ["admin", "pricing"],
    queryFn: () => apiFetch<PricingPlanDTO[]>("/admin/pricing", {}, true),
  });
  const { data: products = [] } = useQuery({
    queryKey: ["admin", "products"],
    queryFn: () => apiFetch<ProductDTO[]>("/admin/products", {}, true),
  });

  const productName = (id: number) => products.find((p) => p.id === id)?.name ?? `#${id}`;

  const updatePrice = async (plan: PricingPlanDTO, monthly_price_npr: number) => {
    await apiFetch(
      `/admin/pricing/${plan.id}`,
      { method: "PUT", body: JSON.stringify({ monthly_price_npr }) },
      true,
    );
    toast.success(`Updated ${plan.name} to NPR ${monthly_price_npr.toLocaleString()}/mo`);
    qc.invalidateQueries({ queryKey: ["admin", "pricing"] });
    qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
  };

  return (
    <div className="space-y-3">
      {plans.map((plan) => (
        <PricingRow key={plan.id} plan={plan} productLabel={productName(plan.product_id)} onSave={updatePrice} />
      ))}
    </div>
  );
}

function PricingRow({
  plan,
  productLabel,
  onSave,
}: {
  plan: PricingPlanDTO;
  productLabel: string;
  onSave: (p: PricingPlanDTO, price: number) => Promise<void>;
}) {
  const [price, setPrice] = useState(String(plan.monthly_price_npr));
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4">
      <div>
        <div className="font-mono text-[10px] uppercase text-brand">{productLabel}</div>
        <div className="font-heading text-sm font-bold text-foreground">
          {plan.name} <span className="font-normal text-muted-foreground">· {plan.capacity_label}</span>
        </div>
        <div className="text-xs text-muted-foreground">{plan.tag}</div>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-muted-foreground">NPR</span>
        <Input
          type="number"
          className="h-8 w-28 font-mono text-xs"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <Button size="sm" className="h-8 bg-ink text-xs text-ink-foreground" onClick={() => onSave(plan, Number(price) || 0)}>
          Update
        </Button>
      </div>
    </div>
  );
}

/* ==================== TESTIMONIALS & CLIENTS ==================== */
function TestimonialsClientsPanel() {
  const qc = useQueryClient();
  const { data: testimonials = [] } = useQuery({
    queryKey: ["admin", "testimonials"],
    queryFn: () => apiFetch<TestimonialDTO[]>("/admin/testimonials", {}, true),
  });
  const { data: clients = [] } = useQuery({
    queryKey: ["admin", "clients"],
    queryFn: () => apiFetch<ClientLogoDTO[]>("/admin/clients", {}, true),
  });

  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [city, setCity] = useState("Kathmandu");
  const [quote, setQuote] = useState("");

  const addTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch(
      "/admin/testimonials",
      {
        method: "POST",
        body: JSON.stringify({
          author_name: author,
          author_role: role,
          city,
          quote,
          product_label: "Zean Suite",
          is_published: true,
        }),
      },
      true,
    );
    setAuthor("");
    setRole("");
    setQuote("");
    toast.success("Testimonial added");
    qc.invalidateQueries({ queryKey: ["admin", "testimonials"] });
    qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <h3 className="font-heading text-base font-bold">Testimonials ({testimonials.length})</h3>
        <form onSubmit={addTestimonial} className="space-y-3 rounded-xl border border-border bg-card p-4">
          <div className="grid gap-2 sm:grid-cols-2">
            <Input required placeholder="Author name" value={author} onChange={(e) => setAuthor(e.target.value)} />
            <Input required placeholder="Role / Institution" value={role} onChange={(e) => setRole(e.target.value)} />
          </div>
          <Input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
          <Textarea required rows={2} placeholder="Client quote…" value={quote} onChange={(e) => setQuote(e.target.value)} />
          <Button type="submit" size="sm" className="bg-foreground text-background">
            <Plus className="mr-1 h-3.5 w-3.5" /> Add Testimonial
          </Button>
        </form>

        {testimonials.map((t) => (
          <div key={t.id} className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-4">
            <div>
              <p className="text-xs text-foreground">“{t.quote}”</p>
              <div className="mt-2 font-mono text-[11px] text-muted-foreground">
                {t.author_name} · {t.author_role} ({t.city})
              </div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="text-destructive"
              onClick={async () => {
                await apiFetch(`/admin/testimonials/${t.id}`, { method: "DELETE" }, true);
                qc.invalidateQueries({ queryKey: ["admin", "testimonials"] });
                qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
              }}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="font-heading text-base font-bold">Partner Clients ({clients.length})</h3>
        {clients.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <div className="font-heading text-sm font-semibold">{c.name}</div>
              <div className="font-mono text-[11px] text-muted-foreground">
                {c.city} · {c.vertical}
              </div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="text-destructive"
              onClick={async () => {
                await apiFetch(`/admin/clients/${c.id}`, { method: "DELETE" }, true);
                qc.invalidateQueries({ queryKey: ["admin", "clients"] });
                qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
              }}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== BLOG & CASE STUDIES ==================== */
function PostsPanel() {
  const qc = useQueryClient();
  const { data: posts = [] } = useQuery({
    queryKey: ["admin", "posts"],
    queryFn: () => apiFetch<PostDTO[]>("/admin/posts", {}, true),
  });
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");

  const createPost = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiFetch(
        "/admin/posts",
        {
          method: "POST",
          body: JSON.stringify({
            title,
            slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
            excerpt,
            content_markdown: content,
            category: "case-study",
            is_published: true,
          }),
        },
        true,
      );
      setTitle("");
      setSlug("");
      setExcerpt("");
      setContent("");
      toast.success("Article published");
      qc.invalidateQueries({ queryKey: ["admin", "posts"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to publish");
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={createPost} className="space-y-3 rounded-xl border border-border bg-card p-5">
        <h3 className="font-heading text-sm font-bold">Publish New Case Study / Blog Post</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input required placeholder="Post title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input placeholder="url-slug (auto-generated if blank)" value={slug} onChange={(e) => setSlug(e.target.value)} />
        </div>
        <Input required placeholder="Short excerpt" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
        <Textarea required rows={4} placeholder="Markdown content…" value={content} onChange={(e) => setContent(e.target.value)} />
        <Button type="submit" size="sm" className="bg-foreground text-background">
          <Plus className="mr-1 h-3.5 w-3.5" /> Publish Post
        </Button>
      </form>

      <div className="space-y-3">
        {posts.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <div className="font-mono text-[10px] uppercase text-brand">{p.category}</div>
              <div className="font-heading text-sm font-bold">{p.title}</div>
              <div className="text-xs text-muted-foreground">{p.excerpt}</div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="text-destructive"
              onClick={async () => {
                await apiFetch(`/admin/posts/${p.id}`, { method: "DELETE" }, true);
                qc.invalidateQueries({ queryKey: ["admin", "posts"] });
              }}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== MEDIA LIBRARY ==================== */
function MediaPanel() {
  const qc = useQueryClient();
  const { data: assets = [] } = useQuery({
    queryKey: ["admin", "media"],
    queryFn: () => apiFetch<MediaAssetDTO[]>("/admin/media", {}, true),
  });
  const [uploading, setUploading] = useState(false);

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("alt_text", file.name);
      await apiFetch<MediaAssetDTO>("/admin/media", { method: "POST", body: fd }, true);
      toast.success("Image uploaded");
      qc.invalidateQueries({ queryKey: ["admin", "media"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between rounded-xl border border-dashed border-border bg-card p-6">
        <div>
          <h3 className="font-heading text-sm font-bold">Upload Image</h3>
          <p className="text-xs text-muted-foreground">PNG, JPEG, WebP, or SVG up to 5 MB.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-ink px-4 py-2 text-xs font-medium text-ink-foreground hover:bg-foreground/90">
          <Upload className="h-3.5 w-3.5" />
          {uploading ? "Uploading…" : "Choose File"}
          <input type="file" accept="image/*" className="hidden" onChange={onUpload} disabled={uploading} />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((a) => (
          <div key={a.id} className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex h-36 items-center justify-center bg-surface p-3">
              <img src={a.url} alt={a.alt_text || a.filename} className="max-h-full max-w-full object-contain" />
            </div>
            <div className="flex items-center justify-between gap-2 p-3 text-xs">
              <span className="truncate font-mono text-[11px]">{a.filename}</span>
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2"
                  onClick={() => {
                    navigator.clipboard.writeText(a.url);
                    toast.success("Copied URL");
                  }}
                >
                  <Copy className="h-3.5 w-3.5" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-destructive"
                  onClick={async () => {
                    await apiFetch(`/admin/media/${a.id}`, { method: "DELETE" }, true);
                    qc.invalidateQueries({ queryKey: ["admin", "media"] });
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      <Input value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
