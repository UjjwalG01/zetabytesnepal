import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Fingerprint,
  Wallet,
  FileSpreadsheet,
  Headphones,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";

const WORKFLOWS = [
  {
    id: "biometric",
    index: "01",
    label: "Biometric & QR Gates",
    short: "Zero tailgating, instant check-in logs",
    icon: Fingerprint,
    headline: "Hardware-ready attendance for gyms & campuses",
    description:
      "Connect ZKTeco fingerprint terminals, RFID cards, or Zean Member QR passes directly to your live roster. Expired memberships trigger a quiet front-desk alert automatically.",
    before: "Manual register books, missed renewals, and proxy check-ins.",
    after: "Sub-second verification synced with member dues and SMS logs.",
    metrics: [
      { k: "Gate latency", v: "< 400ms" },
      { k: "Hardware", v: "ZKTeco / RFID / QR" },
      { k: "Offline buffer", v: "Auto-sync" },
    ],
    previewItems: [
      { label: "Main Turnstile · Patan", status: "Connected", detail: "312 scans today" },
      { label: "Expired Pass Alert", status: "Active", detail: "Auto-prompts renewal" },
      { label: "Trainer Shift Sync", status: "Synced", detail: "9 staff clocked in" },
    ],
  },
  {
    id: "billing",
    index: "02",
    label: "eSewa & Khalti Billing",
    short: "Automated NPR invoicing & dues reminders",
    icon: Wallet,
    headline: "Collect fees & renewals without chasing cash",
    description:
      "Generate VAT-ready NPR invoices, send automated WhatsApp and SMS reminders 3 days before expiry, and reconcile eSewa, Khalti, Fonepay, and cash counter receipts in one ledger.",
    before: "Spreadsheets, forgotten dues, and awkward counter follow-ups.",
    after: "Automated renewal links and real-time daily cash-drawer closure.",
    metrics: [
      { k: "Gateways", v: "eSewa · Khalti · Cash" },
      { k: "Dues recovery", v: "+28% faster" },
      { k: "Receipts", v: "Digital + Thermal POS" },
    ],
    previewItems: [
      { label: "Invoice #INV-2041 · eSewa", status: "Settled", detail: "Rs. 2,999 · Instant" },
      { label: "Term-2 Fee Batch · 340 students", status: "Dispatched", detail: "SMS + Portal link" },
      { label: "Daily Counter Reconciliation", status: "Balanced", detail: "Rs. 84,500 verified" },
    ],
  },
  {
    id: "academics",
    index: "03",
    label: "Marksheets & Parent SMS",
    short: "NEB/GPA grading in minutes, not weeks",
    icon: FileSpreadsheet,
    headline: "Publish exam results and attendance effortlessly",
    description:
      "Configure custom grading scales (GPA or percentage), let teachers enter subject marks from their phones, and generate print-ready marksheets and parent portal reports in one click.",
    before: "2+ weeks of Excel formulas and hand-checked report cards.",
    after: "Instant grade sheets, rank calculation, and parent notifications.",
    metrics: [
      { k: "Grading", v: "GPA & Custom Scales" },
      { k: "Parent alerts", v: "Nepali & English SMS" },
      { k: "Time saved", v: "~16 hrs / term" },
    ],
    previewItems: [
      { label: "Grade 10 Mid-Term Ledger", status: "Published", detail: "142 marksheets ready" },
      { label: "Morning Absence Alert", status: "Sent", detail: "18 parents notified at 10:15 AM" },
      { label: "Bus Route #04 · Baneshwor", status: "Tracked", detail: "34 students onboard" },
    ],
  },
  {
    id: "onboarding",
    index: "04",
    label: "Kathmandu-Based Support",
    short: "On-site migration & bilingual training",
    icon: Headphones,
    headline: "Real engineers in Nepal — never a ticket void",
    description:
      "We don't drop a login link and disappear. Our team migrates your existing Excel sheets, sets up biometric devices on-site, and trains your front-desk and teachers in Nepali or English.",
    before: "Foreign SaaS billed in USD with zero local payment or support.",
    after: "Predictable NPR plans with direct WhatsApp & phone support.",
    metrics: [
      { k: "Go-live time", v: "3–7 days" },
      { k: "Data migration", v: "Included free" },
      { k: "Support", v: "Kathmandu & Pokhara" },
    ],
    previewItems: [
      { label: "Excel / Legacy Data Import", status: "Included", detail: "Zero downtime switch" },
      { label: "Staff Training Session", status: "On-site / Live", detail: "Nepali & English" },
      { label: "Dedicated WhatsApp Line", status: "Active", detail: "< 30 min avg reply" },
    ],
  },
] as const;

export function OperationsExplorer() {
  const [activeId, setActiveId] = useState<string>(WORKFLOWS[0].id);
  const current = WORKFLOWS.find((w) => w.id === activeId) ?? WORKFLOWS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left: Interactive Selector List */}
      <div className="flex flex-col divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/90 bg-white lg:col-span-5">
        {WORKFLOWS.map((wf) => {
          const Icon = wf.icon;
          const isActive = wf.id === activeId;
          return (
            <button
              key={wf.id}
              type="button"
              onClick={() => setActiveId(wf.id)}
              className={`group relative flex w-full items-start gap-4 p-5 text-left transition-colors ${
                isActive ? "bg-[#F4F6FA]" : "hover:bg-slate-50"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="ops-active-bar"
                  className="absolute bottom-0 left-0 top-0 w-[3px] bg-[#3D3AE5]"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  isActive
                    ? "bg-[#3D3AE5] text-white"
                    : "bg-slate-100 text-slate-600 group-hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#0D0E12]">{wf.label}</span>
                  <span className="text-[11px] font-semibold text-slate-400">{wf.index}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{wf.short}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Dynamic Detail & Live State Panel */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D3AE5]">
                Capability {current.index}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Production ready
              </span>
            </div>

            <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0D0E12] sm:text-[26px]">
              {current.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{current.description}</p>

            {/* Before -> After comparison strip */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-[#F8F9FC] p-3.5">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <Clock className="h-3 w-3" /> Before Zean
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{current.before}</p>
              </div>
              <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" /> With Zean
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-800">{current.after}</p>
              </div>
            </div>

            {/* Live state telemetry preview */}
            <div className="mt-6 rounded-xl border border-slate-200/80 bg-[#F8F9FC]">
              <div className="border-b border-slate-200/80 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                System Activity Feed
              </div>
              <div className="divide-y divide-slate-200/60 bg-white">
                {current.previewItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
                  >
                    <span className="font-semibold text-slate-800">{item.label}</span>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11px] text-slate-500">{item.detail}</span>
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom spec strip */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
              {current.metrics.map((m) => (
                <div key={m.k}>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {m.k}
                  </div>
                  <div className="mt-1 text-xs font-bold text-slate-900 sm:text-sm">{m.v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
