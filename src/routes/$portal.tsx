import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  apiFetch,
  clearTokens,
  getAccessToken,
  setTokens,
  type ClientLogoDTO,
  type FaqItemDTO,
  type LeadDTO,
  type LeadReplyResponse,
  type LeadStatus,
  type MediaAssetDTO,
  type PostDTO,
  type PricingPlanDTO,
  type ProductDTO,
  type SiteSettingsDTO,
  type TeamMemberDTO,
  type TestimonialDTO,
} from "@/lib/api";
import { CMS_BOOTSTRAP_KEY } from "@/lib/cms";
import { getCurrentCmsSlug } from "@/lib/cms-path";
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
  Eye,
  EyeOff,
  Users,
  Send,
  Mail,
  MessageCircle,
  StickyNote,
  HelpCircle,
  KeyRound,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react";

export const Route = createFileRoute("/$portal")({
  beforeLoad: ({ params }) => {
    if (params.portal !== getCurrentCmsSlug()) {
      throw redirect({ to: "/", replace: true });
    }
  },
  component: AdminPage,
  head: () => ({
    meta: [{ title: "CMS Admin — Zetabytes Nepal" }],
  }),
});

type TabKey = "leads" | "settings" | "products" | "pricing" | "team" | "faqs" | "testimonials" | "posts" | "media" | "account";

const TABS: {
  id: TabKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  hidden?: boolean;
}[] = [
  { id: "leads", label: "Leads & CRM", icon: Inbox },
  { id: "settings", label: "Site Settings", icon: Settings },
  { id: "products", label: "Products", icon: Package },
  { id: "pricing", label: "NPR Pricing", icon: CreditCard },
  { id: "team", label: "Team", icon: Users, hidden: true },
  { id: "faqs", label: "FAQs", icon: HelpCircle },
  { id: "testimonials", label: "Testimonials & Clients", icon: MessageSquareQuote },
  { id: "posts", label: "Blog & Case Studies", icon: FileText, hidden: true },
  { id: "media", label: "Media Library", icon: ImageIcon, hidden: true },
  { id: "account", label: "Account", icon: KeyRound },
];

const VISIBLE_TABS = TABS.filter((t) => !t.hidden);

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
          {VISIBLE_TABS.map((t) => {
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
              {VISIBLE_TABS.map((t) => (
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
          {tab === "team" && <TeamPanel />}
          {tab === "faqs" && <FaqsPanel />}
          {tab === "testimonials" && <TestimonialsClientsPanel />}
          {tab === "posts" && <PostsPanel />}
          {tab === "media" && <MediaPanel />}
          {tab === "account" && <AccountPanel user={meQuery.data} />}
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
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldsUnlocked, setFieldsUnlocked] = useState(false);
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

        <form onSubmit={handleSubmit} autoComplete="off" className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="admin-email">Email</Label>
            <Input
              id="admin-email"
              name="cms_email"
              type="email"
              required
              autoComplete="off"
              readOnly={!fieldsUnlocked}
              onFocus={() => setFieldsUnlocked(true)}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="admin-pass">Password</Label>
            <div className="relative">
              <Input
                id="admin-pass"
                name="cms_secret"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                readOnly={!fieldsUnlocked}
                onFocus={() => setFieldsUnlocked(true)}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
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
  const [expandedLeadId, setExpandedLeadId] = useState<number | null>(null);
  const [replyingLeadId, setReplyingLeadId] = useState<number | null>(null);
  const [replyChannel, setReplyChannel] = useState<"whatsapp" | "email" | "note">("email");
  const [replySubject, setReplySubject] = useState("");
  const [replyBody, setReplyBody] = useState("");
  const [sendingReply, setSendingReply] = useState(false);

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
    if (!window.confirm(`Delete lead #ZB-${id}?`)) return;
    await apiFetch(`/admin/leads/${id}`, { method: "DELETE" }, true);
    toast.success("Lead deleted");
    qc.invalidateQueries({ queryKey: ["admin", "leads"] });
  };

  const openReply = (lead: LeadDTO, channel: "whatsapp" | "email" | "note") => {
    if (replyingLeadId === lead.id && replyChannel === channel) {
      setReplyingLeadId(null);
      return;
    }
    setReplyingLeadId(lead.id);
    setReplyChannel(channel);
    setReplySubject(`Re: Your inquiry with Zetabytes Nepal (#ZB-${lead.id})`);
    setReplyBody(
      channel === "note"
        ? ""
        : `Namaste ${lead.contact_name},\n\nThank you for reaching out to Zetabytes Nepal regarding ${lead.product_slug || lead.topic || "our software"}. `,
    );
  };

  const submitReply = async (e: React.FormEvent, lead: LeadDTO) => {
    e.preventDefault();
    if (!replyBody.trim()) return;
    setSendingReply(true);
    try {
      const res = await apiFetch<LeadReplyResponse>(
        `/admin/leads/${lead.id}/replies`,
        {
          method: "POST",
          body: JSON.stringify({
            channel: replyChannel,
            subject: replyChannel === "email" ? replySubject : undefined,
            body: replyBody.trim(),
          }),
        },
        true,
      );

      if (replyChannel === "whatsapp" && res.whatsapp_url) {
        window.open(res.whatsapp_url, "_blank", "noopener,noreferrer");
        toast.success("Reply logged & opened in WhatsApp");
      } else if (replyChannel === "email") {
        if (res.reply.delivery_status === "sent") {
          toast.success(`Email sent to ${lead.email}`);
        } else if (res.mailto_url) {
          window.open(res.mailto_url, "_blank", "noopener,noreferrer");
          toast.info("SMTP not configured yet — logged reply & opened your email app");
        }
      } else {
        toast.success("Internal note saved");
      }

      setReplyingLeadId(null);
      setReplyBody("");
      qc.invalidateQueries({ queryKey: ["admin", "leads"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send reply");
    } finally {
      setSendingReply(false);
    }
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
        <div className="space-y-2.5">
          {leads.map((lead) => {
            const isExpanded = expandedLeadId === lead.id;
            const isReplying = replyingLeadId === lead.id;
            const replyCount = lead.replies?.length ?? 0;

            return (
              <div key={lead.id} className="rounded-xl border border-border bg-card p-4 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setExpandedLeadId(isExpanded ? null : lead.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setExpandedLeadId(isExpanded ? null : lead.id);
                      }
                    }}
                    className="min-w-0 flex-1 cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">#ZB-{lead.id}</span>
                      <span className="rounded bg-surface px-2 py-0.5 font-mono text-[10px] uppercase text-foreground">
                        {lead.source}
                      </span>
                      {lead.product_slug && (
                        <span className="rounded bg-brand/10 px-2 py-0.5 font-mono text-[10px] text-brand">
                          {lead.product_slug}
                        </span>
                      )}
                      {replyCount > 0 && (
                        <span className="rounded-full bg-[#0D9488]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0D9488]">
                          {replyCount} {replyCount === 1 ? "reply" : "replies"}
                        </span>
                      )}
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {new Date(lead.created_at).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="mt-1 font-heading text-sm font-bold text-foreground sm:text-base">
                      {lead.organization} — {lead.contact_name}
                    </h3>
                    <div className="mt-0.5 flex flex-wrap gap-3 font-mono text-xs text-muted-foreground">
                      {lead.email && <span>{lead.email}</span>}
                      {lead.phone && <span>{lead.phone}</span>}
                      {lead.plan_label && <span>Plan: {lead.plan_label}</span>}
                    </div>
                    {lead.message && !isExpanded && (
                      <p className="mt-1.5 truncate text-xs text-muted-foreground">
                        {lead.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {lead.email && (
                      <Button
                        size="sm"
                        variant={isReplying && replyChannel === "email" ? "default" : "outline"}
                        className="h-8 text-xs"
                        onClick={() => openReply(lead, "email")}
                      >
                        <Mail className="mr-1.5 h-3.5 w-3.5" /> Email
                      </Button>
                    )}
                    {lead.phone && (
                      <Button
                        size="sm"
                        variant={isReplying && replyChannel === "whatsapp" ? "default" : "outline"}
                        className="h-8 text-xs"
                        onClick={() => openReply(lead, "whatsapp")}
                      >
                        <MessageCircle className="mr-1.5 h-3.5 w-3.5 text-emerald-600" /> WhatsApp
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant={isReplying && replyChannel === "note" ? "default" : "ghost"}
                      className="h-8 text-xs"
                      onClick={() => openReply(lead, "note")}
                    >
                      <StickyNote className="mr-1 h-3.5 w-3.5" /> Note
                    </Button>
                    <select
                      value={lead.status}
                      onChange={(e) => updateLead(lead.id, { status: e.target.value as LeadStatus })}
                      className="h-8 rounded-md border border-border bg-background px-2 text-xs font-medium"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="demo_scheduled">Demo Scheduled</option>
                      <option value="won">Won</option>
                      <option value="archived">Archived</option>
                    </select>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 px-2.5 text-xs"
                      onClick={() => {
                        if (isExpanded || isReplying) {
                          setExpandedLeadId(null);
                          setReplyingLeadId(null);
                        } else {
                          setExpandedLeadId(lead.id);
                        }
                      }}
                    >
                      {isExpanded || isReplying ? (
                        <>
                          Close <ChevronUp className="ml-1 h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          Details <ChevronDown className="ml-1 h-3.5 w-3.5" />
                        </>
                      )}
                    </Button>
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

                {/* Expanded Message Body */}
                {isExpanded && lead.message && (
                  <p className="mt-3 whitespace-pre-wrap rounded-lg bg-surface/60 p-3 text-xs text-foreground/90">
                    {lead.message}
                  </p>
                )}

                {/* Inline Reply Composer */}
                {isReplying && (
                  <form
                    onSubmit={(e) => submitReply(e, lead)}
                    className="mt-3 space-y-3 rounded-lg border border-brand/40 bg-background p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex gap-1.5">
                        {(["email", "whatsapp", "note"] as const).map((ch) => (
                          <button
                            key={ch}
                            type="button"
                            disabled={(ch === "email" && !lead.email) || (ch === "whatsapp" && !lead.phone)}
                            onClick={() => setReplyChannel(ch)}
                            className={`rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-colors disabled:opacity-40 ${
                              replyChannel === ch
                                ? "bg-foreground text-background"
                                : "bg-surface text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {ch === "note" ? "Internal Note" : ch}
                          </button>
                        ))}
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 gap-1 text-xs"
                        onClick={() => setReplyingLeadId(null)}
                      >
                        <X className="h-3.5 w-3.5" /> Close
                      </Button>
                    </div>

                    {replyChannel === "email" && (
                      <Input
                        placeholder="Email subject"
                        value={replySubject}
                        onChange={(e) => setReplySubject(e.target.value)}
                      />
                    )}
                    <Textarea
                      required
                      rows={3}
                      placeholder={
                        replyChannel === "note"
                          ? "Add an internal follow-up note…"
                          : `Write your ${replyChannel} reply to ${lead.contact_name}…`
                      }
                      value={replyBody}
                      onChange={(e) => setReplyBody(e.target.value)}
                    />
                    <div className="flex justify-end">
                      <Button
                        type="submit"
                        size="sm"
                        disabled={sendingReply}
                        className="bg-foreground text-background"
                      >
                        <Send className="mr-1.5 h-3.5 w-3.5" />
                        {sendingReply
                          ? "Sending…"
                          : replyChannel === "whatsapp"
                            ? "Log & Open WhatsApp"
                            : replyChannel === "email"
                              ? "Send Email Reply"
                              : "Save Note"}
                      </Button>
                    </div>
                  </form>
                )}

                {/* Collapsible Reply History Timeline (only shown when expanded) */}
                {isExpanded && lead.replies && lead.replies.length > 0 && (
                  <div className="mt-3 space-y-2 border-t border-border pt-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Activity &amp; Replies ({lead.replies.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedLeadId(null)}
                        className="text-[11px] font-medium text-muted-foreground hover:text-foreground"
                      >
                        Collapse
                      </button>
                    </div>
                    {lead.replies.map((r) => (
                      <div
                        key={r.id}
                        className="rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                          <span className="font-mono uppercase text-foreground">
                            {r.channel} · {r.delivery_status}
                          </span>
                          <span>
                            {r.sent_by} · {new Date(r.created_at).toLocaleString()}
                          </span>
                        </div>
                        {r.subject && <div className="mt-1 font-medium text-foreground">{r.subject}</div>}
                        <p className="mt-1 whitespace-pre-wrap text-foreground/85">{r.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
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
        <h3 className="font-heading text-sm font-bold">Social Media Links</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Leave blank to hide a social icon from the footer.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field
            label="Facebook URL"
            value={form.social_links?.facebook ?? ""}
            onChange={(v) =>
              setForm({ ...form, social_links: { ...(form.social_links ?? {}), facebook: v } })
            }
          />
          <Field
            label="Instagram URL"
            value={form.social_links?.instagram ?? ""}
            onChange={(v) =>
              setForm({ ...form, social_links: { ...(form.social_links ?? {}), instagram: v } })
            }
          />
          <Field
            label="TikTok URL"
            value={form.social_links?.tiktok ?? ""}
            onChange={(v) =>
              setForm({ ...form, social_links: { ...(form.social_links ?? {}), tiktok: v } })
            }
          />
          <Field
            label="LinkedIn URL"
            value={form.social_links?.linkedin ?? ""}
            onChange={(v) =>
              setForm({ ...form, social_links: { ...(form.social_links ?? {}), linkedin: v } })
            }
          />
          <Field
            label="YouTube URL"
            value={form.social_links?.youtube ?? ""}
            onChange={(v) =>
              setForm({ ...form, social_links: { ...(form.social_links ?? {}), youtube: v } })
            }
          />
          <Field
            label="X / Twitter URL"
            value={form.social_links?.twitter ?? ""}
            onChange={(v) =>
              setForm({ ...form, social_links: { ...(form.social_links ?? {}), twitter: v } })
            }
          />
        </div>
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
          <div className="sm:col-span-2">
            <VideoUploadField
              label="Hero Background Video (MP4 / WebM — optional, enables full-bleed cinematic hero)"
              value={form.hero_video_url ?? ""}
              onChange={(v) => setForm({ ...form, hero_video_url: v || null })}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-heading text-sm font-bold">Key Metrics &amp; Stats</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Shown in the Trusted By strip on the Homepage and in the About Us hero.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-8 text-xs"
            onClick={() =>
              setForm({
                ...form,
                stats: [
                  ...(form.stats ?? []),
                  { label: "New Metric", value: 100, suffix: "+", decimals: 0, sub: "Description" },
                ],
              })
            }
          >
            <Plus className="mr-1 h-3.5 w-3.5" /> Add Stat
          </Button>
        </div>

        <div className="mt-4 space-y-3">
          {(form.stats ?? []).map((st, idx) => (
            <div
              key={idx}
              className="grid items-end gap-3 rounded-lg border border-border bg-background p-3 sm:grid-cols-12"
            >
              <div className="space-y-1 sm:col-span-2">
                <Label className="text-[11px]">Number</Label>
                <Input
                  type="number"
                  step="any"
                  value={st.value}
                  onChange={(e) => {
                    const raw = e.target.value;
                    const num = Number(raw);
                    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
                    const next = [...(form.stats ?? [])];
                    next[idx] = { ...st, value: Number.isNaN(num) ? 0 : num, decimals };
                    setForm({ ...form, stats: next });
                  }}
                />
              </div>
              <div className="space-y-1 sm:col-span-2">
                <Label className="text-[11px]">Suffix (+ / %)</Label>
                <Input
                  placeholder="+"
                  value={st.suffix ?? ""}
                  onChange={(e) => {
                    const next = [...(form.stats ?? [])];
                    next[idx] = { ...st, suffix: e.target.value };
                    setForm({ ...form, stats: next });
                  }}
                />
              </div>
              <div className="space-y-1 sm:col-span-3">
                <Label className="text-[11px]">Label</Label>
                <Input
                  placeholder="Institutions"
                  value={st.label}
                  onChange={(e) => {
                    const next = [...(form.stats ?? [])];
                    next[idx] = { ...st, label: e.target.value };
                    setForm({ ...form, stats: next });
                  }}
                />
              </div>
              <div className="space-y-1 sm:col-span-4">
                <Label className="text-[11px]">Subtext</Label>
                <Input
                  placeholder="Schools across Nepal"
                  value={st.sub}
                  onChange={(e) => {
                    const next = [...(form.stats ?? [])];
                    next[idx] = { ...st, sub: e.target.value };
                    setForm({ ...form, stats: next });
                  }}
                />
              </div>
              <div className="flex justify-end sm:col-span-1">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-9 px-2 text-destructive hover:text-destructive"
                  onClick={() => {
                    const next = (form.stats ?? []).filter((_, i) => i !== idx);
                    setForm({ ...form, stats: next });
                  }}
                  title="Remove stat"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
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

      <div className="border-t border-border pt-5">
        <h3 className="font-heading text-sm font-bold">About Us Page Copy</h3>
        <div className="mt-4 space-y-4">
          <Field
            label="About Headline"
            value={form.about_headline}
            onChange={(v) => setForm({ ...form, about_headline: v })}
          />
          <div className="space-y-1.5">
            <Label className="text-xs">Our Story Paragraphs (one paragraph per line)</Label>
            <Textarea
              rows={4}
              value={(form.about_story ?? []).join("\n")}
              onChange={(e) =>
                setForm({
                  ...form,
                  about_story: e.target.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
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
interface ProductFormState {
  id: number | null;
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
  starting_price_label: string;
  cover_image_url: string;
  is_published: boolean;
}

const emptyProductForm = (nextNum: number): ProductFormState => ({
  id: null,
  slug: "",
  code: String(nextNum).padStart(2, "0"),
  name: "",
  category: "SaaS Platform",
  vertical: "fitness",
  tag: "",
  short_desc: "",
  hero_title: "",
  hero_emphasis: "Built for Nepal",
  hero_subtitle: "",
  starting_price_label: "NPR 3,500 / mo",
  cover_image_url: "",
  is_published: true,
});

function ProductsPanel() {
  const qc = useQueryClient();
  const { data: products = [] } = useQuery({
    queryKey: ["admin", "products"],
    queryFn: () => apiFetch<ProductDTO[]>("/admin/products", {}, true),
  });
  const [form, setForm] = useState<ProductFormState | null>(null);
  const [saving, setSaving] = useState(false);

  // Module creation inside active product
  const [modTitle, setModTitle] = useState("");
  const [modBody, setModBody] = useState("");
  const [modSpec, setModSpec] = useState("");
  const [modScreenshot, setModScreenshot] = useState("");
  const [modIcon, setModIcon] = useState("Auto");
  const [editingModId, setEditingModId] = useState<number | null>(null);

  const MODULE_ICON_OPTIONS = [
    { value: "Auto", label: "Auto (Smart Icon)" },
    { value: "Users", label: "Users / Members / Students" },
    { value: "GraduationCap", label: "Academic / Education" },
    { value: "Fingerprint", label: "Attendance / Biometric" },
    { value: "ClipboardList", label: "Exams / Assessments" },
    { value: "Wallet", label: "Fees / Finance / Billing" },
    { value: "BarChart3", label: "Reports / Analytics" },
    { value: "MessageSquare", label: "SMS / Messaging / Alerts" },
    { value: "CalendarCheck", label: "Scheduling / Timetable" },
    { value: "BookOpen", label: "Library / Courses" },
    { value: "Bus", label: "Transport / Fleet" },
    { value: "QrCode", label: "QR Pass / Access" },
    { value: "Smartphone", label: "Mobile App / Portal" },
    { value: "ShieldCheck", label: "Security / Roles" },
    { value: "Package", label: "Inventory / Assets" },
    { value: "Briefcase", label: "HR / Payroll / Staff" },
    { value: "Layers", label: "General Module" },
  ];

  const resetModuleForm = () => {
    setEditingModId(null);
    setModTitle("");
    setModBody("");
    setModSpec("");
    setModScreenshot("");
    setModIcon("Auto");
  };

  const activeProduct = form?.id ? products.find((p) => p.id === form.id) ?? null : null;

  const openEdit = (p: ProductDTO) => {
    setForm({
      id: p.id,
      slug: p.slug,
      code: p.code,
      name: p.name,
      category: p.category,
      vertical: p.vertical,
      tag: p.tag,
      short_desc: p.short_desc,
      hero_title: p.hero_title,
      hero_emphasis: p.hero_emphasis,
      hero_subtitle: p.hero_subtitle,
      starting_price_label: p.starting_price_label,
      cover_image_url: p.cover_image_url ?? "",
      is_published: p.is_published,
    });
    resetModuleForm();
  };

  const saveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    const cleanSlug =
      form.slug.trim() ||
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    try {
      if (form.id) {
        await apiFetch(
          `/admin/products/${form.id}`,
          {
            method: "PUT",
            body: JSON.stringify({
              slug: cleanSlug,
              code: form.code,
              name: form.name,
              category: form.category,
              vertical: form.vertical,
              tag: form.tag,
              short_desc: form.short_desc,
              hero_title: form.hero_title || form.name,
              hero_emphasis: form.hero_emphasis || "Built for Nepal",
              hero_subtitle: form.hero_subtitle || form.short_desc,
              starting_price_label: form.starting_price_label,
              cover_image_url: form.cover_image_url || null,
              is_published: form.is_published,
            }),
          },
          true,
        );
        toast.success(`Updated ${form.name}`);
      } else {
        await apiFetch(
          "/admin/products",
          {
            method: "POST",
            body: JSON.stringify({
              slug: cleanSlug,
              code: form.code || String(products.length + 1).padStart(2, "0"),
              name: form.name,
              category: form.category || "SaaS Platform",
              vertical: form.vertical,
              tag: form.tag || form.short_desc.slice(0, 80),
              short_desc: form.short_desc,
              hero_title: form.hero_title || form.name,
              hero_emphasis: form.hero_emphasis || "Built for Nepal",
              hero_subtitle: form.hero_subtitle || form.short_desc,
              starting_price_label: form.starting_price_label,
              cover_image_url: form.cover_image_url || null,
              sort_order: products.length + 1,
              is_published: form.is_published,
            }),
          },
          true,
        );
        toast.success(`Added ${form.name}`);
      }
      setForm(null);
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const deleteProduct = async (p: ProductDTO) => {
    if (!window.confirm(`Delete "${p.name}" and its modules/plans?`)) return;
    try {
      await apiFetch(`/admin/products/${p.id}`, { method: "DELETE" }, true);
      toast.success(`Deleted ${p.name}`);
      if (form?.id === p.id) setForm(null);
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const saveModule = async () => {
    if (!activeProduct || !modTitle.trim() || !modBody.trim()) return;
    try {
      const existing = editingModId
        ? activeProduct.modules.find((m) => m.id === editingModId)
        : null;
      const payload = {
        code: existing?.code ?? String(activeProduct.modules.length + 1).padStart(2, "0"),
        icon_name: modIcon || "Auto",
        title: modTitle.trim(),
        body: modBody.trim(),
        spec: modSpec.trim(),
        screenshot_url: modScreenshot.trim() || null,
        sort_order: existing?.sort_order ?? activeProduct.modules.length + 1,
      };
      if (editingModId) {
        await apiFetch(
          `/admin/modules/${editingModId}`,
          { method: "PUT", body: JSON.stringify(payload) },
          true,
        );
        toast.success("Module updated");
      } else {
        await apiFetch(
          `/admin/products/${activeProduct.id}/modules`,
          { method: "POST", body: JSON.stringify(payload) },
          true,
        );
        toast.success("Module added");
      }
      resetModuleForm();
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save module");
    }
  };

  const deleteModule = async (moduleId: number) => {
    try {
      await apiFetch(`/admin/modules/${moduleId}`, { method: "DELETE" }, true);
      toast.success("Module removed");
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to remove module");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Add new products or edit existing ones. Published products appear live on the website.
        </p>
        {!form && (
          <Button
            size="sm"
            className="bg-foreground text-background hover:bg-foreground/90"
            onClick={() => setForm(emptyProductForm(products.length + 1))}
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Product
          </Button>
        )}
      </div>

      {form && (
        <div className="space-y-5 rounded-xl border border-brand bg-card p-6">
          <form onSubmit={saveProduct} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold">
                {form.id ? `Editing ${form.name}` : "New Product"}
              </h3>
              <Button type="button" variant="ghost" size="sm" onClick={() => setForm(null)}>
                Cancel
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Product Name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
              />
              <Field
                label="URL Slug (e.g. zean-clinic)"
                value={form.slug}
                onChange={(v) => setForm({ ...form, slug: v.toLowerCase().replace(/[^a-z0-9-]/g, "") })}
              />
              <Field
                label="Category"
                value={form.category}
                onChange={(v) => setForm({ ...form, category: v })}
              />
              <div className="space-y-1.5">
                <Label className="text-xs">Vertical</Label>
                <select
                  value={form.vertical}
                  onChange={(e) =>
                    setForm({ ...form, vertical: e.target.value as "fitness" | "education" })
                  }
                  className="h-9 w-full rounded-md border border-border bg-background px-3 text-xs"
                >
                  <option value="fitness">Fitness & Wellness</option>
                  <option value="education">Education & Schools</option>
                </select>
              </div>
              <Field
                label="Tagline"
                value={form.tag}
                onChange={(v) => setForm({ ...form, tag: v })}
              />
              <Field
                label="Starting Price Label"
                value={form.starting_price_label}
                onChange={(v) => setForm({ ...form, starting_price_label: v })}
              />
              <Field
                label="Hero Title"
                value={form.hero_title}
                onChange={(v) => setForm({ ...form, hero_title: v })}
              />
              <ImageUploadField
                label="Cover Image (Upload or URL)"
                placeholder="Paste URL or upload from device"
                value={form.cover_image_url}
                onChange={(v) => setForm({ ...form, cover_image_url: v })}
              />
              <div className="space-y-1.5 sm:col-span-2">
                <Label className="text-xs">Short Description</Label>
                <Textarea
                  rows={2}
                  required
                  value={form.short_desc}
                  onChange={(e) => setForm({ ...form, short_desc: e.target.value })}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label className="text-xs">Hero Subtitle (Detail Page)</Label>
                <Textarea
                  rows={2}
                  value={form.hero_subtitle}
                  onChange={(e) => setForm({ ...form, hero_subtitle: e.target.value })}
                />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                />
                Published on public website
              </label>
              <Button type="submit" size="sm" disabled={saving} className="bg-foreground text-background">
                <Save className="mr-1.5 h-3.5 w-3.5" />{" "}
                {saving ? "Saving…" : form.id ? "Save Product" : "Create Product"}
              </Button>
            </div>
          </form>

          {activeProduct && (
            <div className="space-y-3 border-t border-border pt-5">
              <h4 className="font-heading text-sm font-bold">
                Product Modules ({activeProduct.modules.length})
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {activeProduct.modules.map((m) => (
                  <div
                    key={m.id}
                    className={`flex items-start justify-between gap-2 rounded-lg border bg-background p-3 ${
                      editingModId === m.id ? "border-brand ring-1 ring-brand/30" : "border-border"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-xs font-semibold">{m.title}</span>
                        <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">
                          {m.icon_name || "Auto"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">{m.body}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="h-7 px-2 text-[11px]"
                        onClick={() => {
                          setEditingModId(m.id);
                          setModTitle(m.title);
                          setModBody(m.body);
                          setModSpec(m.spec || "");
                          setModScreenshot(m.screenshot_url || "");
                          setModIcon(m.icon_name || "Auto");
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="h-7 px-1.5 text-destructive"
                        onClick={() => deleteModule(m.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-2 rounded-lg border border-dashed border-border p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-muted-foreground">
                    {editingModId ? "Editing Module" : "Add New Module"}
                  </span>
                  {editingModId && (
                    <button
                      type="button"
                      onClick={resetModuleForm}
                      className="text-[11px] font-medium text-muted-foreground hover:text-foreground"
                    >
                      Cancel edit
                    </button>
                  )}
                </div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  <Input
                    placeholder="Module title (e.g. Finance & Accounting)"
                    value={modTitle}
                    onChange={(e) => setModTitle(e.target.value)}
                  />
                  <select
                    value={modIcon}
                    onChange={(e) => setModIcon(e.target.value)}
                    className="h-9 rounded-md border border-border bg-background px-2.5 text-xs"
                  >
                    {MODULE_ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <Input
                    placeholder="Short description"
                    value={modBody}
                    onChange={(e) => setModBody(e.target.value)}
                  />
                  <Input
                    placeholder="Spec tag (optional)"
                    value={modSpec}
                    onChange={(e) => setModSpec(e.target.value)}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="min-w-[240px] flex-1">
                    <ImageUploadField
                      placeholder="Module screenshot URL or upload (optional)"
                      value={modScreenshot}
                      onChange={setModScreenshot}
                    />
                  </div>
                  <Button type="button" size="sm" variant="outline" onClick={saveModule}>
                    {editingModId ? (
                      <>
                        <Save className="mr-1 h-3.5 w-3.5" /> Save Module
                      </>
                    ) : (
                      <>
                        <Plus className="mr-1 h-3.5 w-3.5" /> Add Module
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {products.map((p) => (
          <div key={p.id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] uppercase text-muted-foreground">
                  {p.code} · {p.slug}
                </div>
                <h3 className="font-heading text-base font-bold">{p.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{p.short_desc}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <Button size="sm" variant="outline" onClick={() => openEdit(p)}>
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="px-2 text-destructive hover:text-destructive"
                  onClick={() => deleteProduct(p)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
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
interface PricingFormState {
  id?: number;
  product_id: number;
  name: string;
  tag: string;
  capacity_label: string;
  monthly_price_npr: number;
  yearly_discount_pct: number;
  featuresText: string;
  is_recommended: boolean;
  is_custom_quote: boolean;
  is_published: boolean;
  sort_order: number;
}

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

  const [form, setForm] = useState<PricingFormState | null>(null);
  const [saving, setSaving] = useState(false);

  const productName = (id: number) => products.find((p) => p.id === id)?.name ?? `#${id}`;

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["admin", "pricing"] });
    qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
  };

  const openNew = () => {
    setForm({
      product_id: products[0]?.id ?? 1,
      name: "",
      tag: "",
      capacity_label: "",
      monthly_price_npr: 1999,
      yearly_discount_pct: 15,
      featuresText: "",
      is_recommended: false,
      is_custom_quote: false,
      is_published: true,
      sort_order: plans.length,
    });
  };

  const openEdit = (plan: PricingPlanDTO) => {
    setForm({
      id: plan.id,
      product_id: plan.product_id,
      name: plan.name,
      tag: plan.tag,
      capacity_label: plan.capacity_label,
      monthly_price_npr: plan.monthly_price_npr,
      yearly_discount_pct: plan.yearly_discount_pct,
      featuresText: (plan.features ?? []).join("\n"),
      is_recommended: plan.is_recommended,
      is_custom_quote: plan.is_custom_quote,
      is_published: plan.is_published,
      sort_order: plan.sort_order,
    });
  };

  const savePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      const payload = {
        product_id: Number(form.product_id),
        name: form.name.trim(),
        tag: form.tag.trim(),
        capacity_label: form.capacity_label.trim(),
        monthly_price_npr: form.is_custom_quote ? 0 : Math.max(0, Number(form.monthly_price_npr) || 0),
        yearly_discount_pct: Math.min(90, Math.max(0, Number(form.yearly_discount_pct) || 0)),
        features: form.featuresText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        is_recommended: form.is_recommended,
        is_custom_quote: form.is_custom_quote,
        is_published: form.is_published,
        sort_order: Number(form.sort_order) || 0,
      };
      if (form.id) {
        await apiFetch(`/admin/pricing/${form.id}`, { method: "PUT", body: JSON.stringify(payload) }, true);
        toast.success(`Updated "${payload.name}"`);
      } else {
        await apiFetch("/admin/pricing", { method: "POST", body: JSON.stringify(payload) }, true);
        toast.success(`Created "${payload.name}"`);
      }
      setForm(null);
      invalidate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save pricing plan");
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (plan: PricingPlanDTO) => {
    try {
      await apiFetch(
        `/admin/pricing/${plan.id}`,
        { method: "PUT", body: JSON.stringify({ is_published: !plan.is_published }) },
        true,
      );
      toast.success(plan.is_published ? `Hidden "${plan.name}" from website` : `Published "${plan.name}"`);
      invalidate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    }
  };

  const deletePlan = async (plan: PricingPlanDTO) => {
    if (!window.confirm(`Delete pricing plan "${plan.name}"?`)) return;
    try {
      await apiFetch(`/admin/pricing/${plan.id}`, { method: "DELETE" }, true);
      toast.success(`Deleted "${plan.name}"`);
      if (form?.id === plan.id) setForm(null);
      invalidate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const discountedPreview =
    form && !form.is_custom_quote && form.monthly_price_npr > 0
      ? Math.round(form.monthly_price_npr * (1 - (form.yearly_discount_pct || 0) / 100))
      : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-base font-bold">NPR Pricing Plans ({plans.length})</h3>
          <p className="text-xs text-muted-foreground">
            Edit plan names, offers/discounts, features, or toggle which plans appear on the website.
          </p>
        </div>
        {!form && (
          <Button size="sm" className="bg-foreground text-background" onClick={openNew}>
            <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Pricing Plan
          </Button>
        )}
      </div>

      {form && (
        <form onSubmit={savePlan} className="space-y-4 rounded-xl border border-brand bg-card p-6">
          <div className="flex items-center justify-between">
            <h4 className="font-heading text-sm font-bold">
              {form.id ? `Editing "${form.name}"` : "New Pricing Plan"}
            </h4>
            <Button type="button" variant="ghost" size="sm" onClick={() => setForm(null)}>
              Cancel
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-1.5">
              <Label className="text-xs">Product</Label>
              <select
                value={form.product_id}
                onChange={(e) => setForm({ ...form, product_id: Number(e.target.value) })}
                className="h-9 w-full rounded-md border border-border bg-background px-3 text-xs"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <Field
              label="Plan Name (e.g. Basic, Festive Offer)"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />

            <Field
              label="Capacity / Limit (e.g. Up to 500 members)"
              value={form.capacity_label}
              onChange={(v) => setForm({ ...form, capacity_label: v })}
            />

            <div className="sm:col-span-2 lg:col-span-3">
              <Field
                label="Tagline / Offer Note (e.g. Best for growing clubs · Dashain 20% Off)"
                value={form.tag}
                onChange={(v) => setForm({ ...form, tag: v })}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Monthly Price (NPR)</Label>
              <Input
                type="number"
                min={0}
                disabled={form.is_custom_quote}
                value={form.monthly_price_npr}
                onChange={(e) => setForm({ ...form, monthly_price_npr: Number(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Offer / Yearly Discount (%)</Label>
              <Input
                type="number"
                min={0}
                max={90}
                disabled={form.is_custom_quote}
                value={form.yearly_discount_pct}
                onChange={(e) => setForm({ ...form, yearly_discount_pct: Number(e.target.value) || 0 })}
              />
              {!form.is_custom_quote && form.monthly_price_npr > 0 && (
                <div className="font-mono text-[11px] text-muted-foreground">
                  Offer price: NPR {discountedPreview.toLocaleString()}/mo
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs">Display Order</Label>
              <Input
                type="number"
                value={form.sort_order}
                onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs">Included Features (one per line)</Label>
            <Textarea
              rows={4}
              placeholder={"Up to 500 students\nAttendance & parent SMS\nFees & accounting ledgers"}
              value={form.featuresText}
              onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1 text-xs">
            <label className="flex cursor-pointer items-center gap-2 font-medium">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                className="h-4 w-4 accent-[#0D9488]"
              />
              Show on website
            </label>
            <label className="flex cursor-pointer items-center gap-2 font-medium">
              <input
                type="checkbox"
                checked={form.is_recommended}
                onChange={(e) => setForm({ ...form, is_recommended: e.target.checked })}
                className="h-4 w-4 accent-[#0D9488]"
              />
              Highlight as Most Popular / Offer
            </label>
            <label className="flex cursor-pointer items-center gap-2 font-medium">
              <input
                type="checkbox"
                checked={form.is_custom_quote}
                onChange={(e) => setForm({ ...form, is_custom_quote: e.target.checked })}
                className="h-4 w-4 accent-[#0D9488]"
              />
              Custom Quote (hide NPR price)
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setForm(null)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" disabled={saving} className="bg-ink text-ink-foreground">
              {saving ? "Saving…" : form.id ? "Save Changes" : "Create Plan"}
            </Button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-4 transition-opacity ${
              plan.is_published ? "border-border" : "border-dashed border-border opacity-60"
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase text-brand">
                  {productName(plan.product_id)}
                </span>
                {plan.is_recommended && (
                  <span className="rounded-full bg-[#0D9488]/15 px-2 py-0.5 text-[10px] font-semibold text-[#0D9488]">
                    Most Popular
                  </span>
                )}
                {plan.yearly_discount_pct > 0 && !plan.is_custom_quote && (
                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                    {plan.yearly_discount_pct}% Offer
                  </span>
                )}
                {!plan.is_published && (
                  <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                    Hidden
                  </span>
                )}
              </div>
              <div className="mt-0.5 font-heading text-sm font-bold text-foreground">
                {plan.name}{" "}
                {plan.capacity_label && (
                  <span className="font-normal text-muted-foreground">· {plan.capacity_label}</span>
                )}
              </div>
              <div className="text-xs text-muted-foreground">{plan.tag}</div>
              {plan.features?.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {plan.features.slice(0, 4).map((f) => (
                    <span key={f} className="rounded bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                      {f}
                    </span>
                  ))}
                  {plan.features.length > 4 && (
                    <span className="text-[10px] text-muted-foreground">
                      +{plan.features.length - 4} more
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="mr-2 text-right font-mono text-xs font-bold text-foreground">
                {plan.is_custom_quote || plan.monthly_price_npr === 0
                  ? "Custom"
                  : `NPR ${plan.monthly_price_npr.toLocaleString()}/mo`}
              </div>
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-xs"
                onClick={() => togglePublish(plan)}
                title={plan.is_published ? "Hide from website" : "Show on website"}
              >
                {plan.is_published ? (
                  <>
                    <Eye className="mr-1 h-3.5 w-3.5" /> Shown
                  </>
                ) : (
                  <>
                    <EyeOff className="mr-1 h-3.5 w-3.5" /> Hidden
                  </>
                )}
              </Button>
              <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => openEdit(plan)}>
                Edit
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-8 text-destructive hover:text-destructive"
                onClick={() => deletePlan(plan)}
                title="Delete plan"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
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

/* ==================== TEAM MEMBERS ==================== */
function TeamPanel() {
  const qc = useQueryClient();
  const { data: team = [] } = useQuery({
    queryKey: ["admin", "team"],
    queryFn: () => apiFetch<TeamMemberDTO[]>("/admin/team", {}, true),
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [bio, setBio] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [email, setEmail] = useState("");

  const reset = () => {
    setEditingId(null);
    setName("");
    setRole("");
    setDepartment("Engineering");
    setBio("");
    setPhotoUrl("");
    setLinkedinUrl("");
    setEmail("");
  };

  const startEdit = (m: TeamMemberDTO) => {
    setEditingId(m.id);
    setName(m.name);
    setRole(m.role);
    setDepartment(m.department);
    setBio(m.bio);
    setPhotoUrl(m.photo_url ?? "");
    setLinkedinUrl(m.linkedin_url ?? "");
    setEmail(m.email ?? "");
  };

  const saveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name: name.trim(),
        role: role.trim(),
        department: department.trim() || "Engineering",
        bio: bio.trim(),
        photo_url: photoUrl.trim() || null,
        linkedin_url: linkedinUrl.trim() || null,
        email: email.trim() || null,
        sort_order: editingId ? team.find((t) => t.id === editingId)?.sort_order ?? 0 : team.length + 1,
        is_published: true,
      };
      if (editingId) {
        await apiFetch(`/admin/team/${editingId}`, { method: "PUT", body: JSON.stringify(payload) }, true);
        toast.success(`Updated ${payload.name}`);
      } else {
        await apiFetch("/admin/team", { method: "POST", body: JSON.stringify(payload) }, true);
        toast.success(`Added ${payload.name} to team`);
      }
      reset();
      qc.invalidateQueries({ queryKey: ["admin", "team"] });
      qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save team member");
    }
  };

  const deleteMember = async (m: TeamMemberDTO) => {
    if (!window.confirm(`Remove ${m.name} from the team?`)) return;
    await apiFetch(`/admin/team/${m.id}`, { method: "DELETE" }, true);
    toast.success(`Removed ${m.name}`);
    if (editingId === m.id) reset();
    qc.invalidateQueries({ queryKey: ["admin", "team"] });
    qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={saveMember} className="space-y-4 rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-sm font-bold">
            {editingId ? "Edit Team Member" : "Add Team Member"}
          </h3>
          {editingId && (
            <Button type="button" variant="ghost" size="sm" onClick={reset}>
              Cancel
            </Button>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Input required placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input required placeholder="Role (e.g. Co-Founder & CTO)" value={role} onChange={(e) => setRole(e.target.value)} />
          <Input placeholder="Department (e.g. Engineering)" value={department} onChange={(e) => setDepartment(e.target.value)} />
          <Input placeholder="LinkedIn URL (optional)" value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} />
          <Input placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} />
          <ImageUploadField
            placeholder="Photo URL or upload"
            value={photoUrl}
            onChange={setPhotoUrl}
          />
        </div>
        <Textarea rows={2} placeholder="Short bio (optional)" value={bio} onChange={(e) => setBio(e.target.value)} />
        <Button type="submit" size="sm" className="bg-foreground text-background">
          {editingId ? (
            <>
              <Save className="mr-1.5 h-3.5 w-3.5" /> Update Member
            </>
          ) : (
            <>
              <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Team Member
            </>
          )}
        </Button>
      </form>

      {team.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center text-xs text-muted-foreground">
          No team members added yet. Add your first team member above to display them on the About Us page.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <div key={m.id} className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  {m.photo_url ? (
                    <img
                      src={m.photo_url}
                      alt={m.name}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 font-heading text-sm font-bold text-brand">
                      {m.name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="font-heading text-sm font-bold">{m.name}</div>
                    <div className="text-xs text-muted-foreground">{m.role}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button size="sm" variant="outline" className="h-7 px-2 text-xs" onClick={() => startEdit(m)}>
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 px-1.5 text-destructive"
                    onClick={() => deleteMember(m)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              {m.bio && <p className="mt-3 text-xs text-muted-foreground">{m.bio}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ==================== FAQS ==================== */
function FaqsPanel() {
  const qc = useQueryClient();
  const { data: faqs = [] } = useQuery({
    queryKey: ["admin", "faqs"],
    queryFn: () => apiFetch<FaqItemDTO[]>("/admin/faqs", {}, true),
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const reset = () => {
    setEditingId(null);
    setQuestion("");
    setAnswer("");
    setIsPublished(true);
  };

  const startEdit = (f: FaqItemDTO) => {
    setEditingId(f.id);
    setQuestion(f.question);
    setAnswer(f.answer);
    setIsPublished(f.is_published);
  };

  const saveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        question: question.trim(),
        answer: answer.trim(),
        sort_order: editingId ? faqs.find((f) => f.id === editingId)?.sort_order ?? 0 : faqs.length + 1,
        is_published: isPublished,
      };
      if (editingId) {
        await apiFetch(`/admin/faqs/${editingId}`, { method: "PUT", body: JSON.stringify(payload) }, true);
        toast.success("FAQ updated");
      } else {
        await apiFetch("/admin/faqs", { method: "POST", body: JSON.stringify(payload) }, true);
        toast.success("FAQ added");
      }
      reset();
      qc.invalidateQueries({ queryKey: ["admin", "faqs"] });
      qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save FAQ");
    }
  };

  const deleteFaq = async (f: FaqItemDTO) => {
    if (!window.confirm(`Delete FAQ "${f.question}"?`)) return;
    await apiFetch(`/admin/faqs/${f.id}`, { method: "DELETE" }, true);
    toast.success("FAQ deleted");
    if (editingId === f.id) reset();
    qc.invalidateQueries({ queryKey: ["admin", "faqs"] });
    qc.invalidateQueries({ queryKey: CMS_BOOTSTRAP_KEY });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={saveFaq} className="space-y-4 rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-sm font-bold">
            {editingId ? "Edit FAQ" : "Add FAQ"}
          </h3>
          {editingId && (
            <Button type="button" variant="ghost" size="sm" onClick={reset}>
              Cancel
            </Button>
          )}
        </div>
        <Input
          required
          placeholder="Question (e.g. Can you migrate our existing Excel records?)"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <Textarea
          required
          rows={3}
          placeholder="Clear, helpful answer…"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
            Published on landing page
          </label>
          <Button type="submit" size="sm" className="bg-foreground text-background">
            {editingId ? (
              <>
                <Save className="mr-1.5 h-3.5 w-3.5" /> Update FAQ
              </>
            ) : (
              <>
                <Plus className="mr-1.5 h-3.5 w-3.5" /> Add FAQ
              </>
            )}
          </Button>
        </div>
      </form>

      {faqs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center text-xs text-muted-foreground">
          No custom FAQs added yet — the landing page is currently showing the 5 default FAQs. Add your first FAQ above to manage them live from here.
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((f) => (
            <div
              key={f.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-5"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-heading text-sm font-bold text-foreground">{f.question}</h4>
                  <span
                    className={`font-mono text-[10px] ${
                      f.is_published ? "text-brand-2" : "text-amber-600"
                    }`}
                  >
                    {f.is_published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{f.answer}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Button size="sm" variant="outline" className="h-7 px-2 text-xs" onClick={() => startEdit(f)}>
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-1.5 text-destructive"
                  onClick={() => deleteFaq(f)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function VideoUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  const qc = useQueryClient();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("alt_text", file.name);
      const asset = await apiFetch<MediaAssetDTO>("/admin/media", { method: "POST", body: fd }, true);
      onChange(asset.url);
      toast.success("Video uploaded — click Save & Publish to go live");
      qc.invalidateQueries({ queryKey: ["admin", "media"] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Video upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <Label className="text-xs">{label}</Label>
      <div className="flex flex-wrap items-center gap-2">
        <Input
          placeholder="Paste MP4/WebM URL or upload from device (max 25 MB)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-w-[220px] flex-1"
        />
        <label className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? "Uploading…" : "Upload Video"}</span>
          <input
            type="file"
            accept="video/mp4,video/webm"
            className="hidden"
            onChange={handleFile}
            disabled={uploading}
          />
        </label>
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-9 text-xs text-destructive hover:text-destructive"
            onClick={() => onChange("")}
          >
            Remove
          </Button>
        )}
      </div>
      {value && (
        <div className="overflow-hidden rounded-lg border border-border bg-black">
          <video
            src={value}
            muted
            loop
            playsInline
            autoPlay
            className="h-36 w-full object-cover opacity-90"
          />
        </div>
      )}
    </div>
  );
}

function ImageUploadField({
  label,
  placeholder = "Image URL or upload",
  value,
  onChange,
}: {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
}) {
  const qc = useQueryClient();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("alt_text", file.name);
      const asset = await apiFetch<MediaAssetDTO>("/admin/media", { method: "POST", body: fd }, true);
      onChange(asset.url);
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
    <div className={label ? "space-y-1.5" : ""}>
      {label && <Label className="text-xs">{label}</Label>}
      <div className="flex items-center gap-2">
        {value && (
          <img
            src={value}
            alt="Preview"
            className="h-9 w-9 shrink-0 rounded-md border border-border object-cover"
          />
        )}
        <Input
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-w-0 flex-1"
        />
        <label className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? "…" : "Upload"}</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFile}
            disabled={uploading}
          />
        </label>
      </div>
    </div>
  );
}

function AccountPanel({
  user,
}: {
  user: { id: number; email: string; full_name: string; role: string };
}) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 12) {
      toast.error("New password must be at least 12 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirmation do not match.");
      return;
    }
    setSaving(true);
    try {
      const res = await apiFetch<{ message: string }>(
        "/auth/change-password",
        {
          method: "POST",
          body: JSON.stringify({
            current_password: currentPassword,
            new_password: newPassword,
          }),
        },
        true,
      );
      toast.success(res.message || "Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update password");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl space-y-6">
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="font-heading text-base font-bold text-foreground">Signed-in Account</h2>
        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <div className="text-xs text-muted-foreground">Name</div>
            <div className="font-medium text-foreground">{user.full_name}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Role</div>
            <div className="font-mono text-xs uppercase text-brand">{user.role}</div>
          </div>
          <div className="sm:col-span-2">
            <div className="text-xs text-muted-foreground">Email</div>
            <div className="font-mono text-xs text-foreground">{user.email}</div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6">
        <div>
          <h2 className="font-heading text-base font-bold text-foreground">Change Password</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Choose a strong password with at least 12 characters.
          </p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="current-password">Current password</Label>
          <div className="relative">
            <Input
              id="current-password"
              type={showCurrent ? "text" : "password"}
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowCurrent((prev) => !prev)}
              aria-label={showCurrent ? "Hide current password" : "Show current password"}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
            >
              {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="new-password">New password</Label>
          <div className="relative">
            <Input
              id="new-password"
              type={showNew ? "text" : "password"}
              required
              minLength={12}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowNew((prev) => !prev)}
              aria-label={showNew ? "Hide new password" : "Show new password"}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
            >
              {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirm-password">Confirm new password</Label>
          <Input
            id="confirm-password"
            type={showNew ? "text" : "password"}
            required
            minLength={12}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <Button
          type="submit"
          disabled={saving}
          className="bg-foreground text-background hover:bg-foreground/90"
        >
          <Save className="mr-1.5 h-3.5 w-3.5" />
          {saving ? "Updating…" : "Update Password"}
        </Button>
      </form>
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
