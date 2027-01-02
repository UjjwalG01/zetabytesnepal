import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  ClipboardList,
  Package,
  ShieldCheck,
  Smartphone,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface CmsModuleLike {
  title: string;
  screenshot_url?: string | null;
}

interface ShauryaModuleItem {
  id: string;
  icon: LucideIcon;
  title: string;
  status: "Core Module" | "Planned Companion";
  summary: string;
  benefit: string;
  match: RegExp;
  preview: {
    kicker: string;
    heading: string;
    rows: ReadonlyArray<readonly [string, string, string]>;
    footerLeft: string;
    footerRight: string;
  };
}

const SHAURYA_MODULES: ReadonlyArray<ShauryaModuleItem> = [
  {
    id: "student",
    icon: Users,
    title: "Student Management",
    status: "Core Module",
    summary: "Centralized student profiles, admissions, class placement, and guardian details.",
    benefit: "Single source of truth across academic years.",
    match: /student|enrollment|admission/i,
    preview: {
      kicker: "Student Directory",
      heading: "Unified Student & Enrollment Workspace",
      rows: [
        ["Admissions", "Structured intake", "Organized"],
        ["Class Placement", "Sections & roll numbers", "Active"],
        ["Guardian Records", "Parent contact directory", "Centralized"],
        ["Promotion History", "Year-by-year records", "Tracked"],
      ],
      footerLeft: "Academic year structure",
      footerRight: "Unified profiles",
    },
  },
  {
    id: "attendance",
    icon: CalendarCheck,
    title: "Attendance Management",
    status: "Core Module",
    summary: "Structured daily student and staff attendance with clear class summaries.",
    benefit: "Faster daily roll calls and organized records.",
    match: /attendance/i,
    preview: {
      kicker: "Daily Roll Call",
      heading: "Grade 8 · Section A",
      rows: [
        ["#01 · Student Profile A", "Daily attendance log", "Present"],
        ["#02 · Student Profile B", "Daily attendance log", "Present"],
        ["#03 · Student Profile C", "Daily attendance log", "Absent"],
        ["#04 · Student Profile D", "Daily attendance log", "Present"],
      ],
      footerLeft: "Structured daily logs",
      footerRight: "Export-ready sheets",
    },
  },
  {
    id: "exams",
    icon: ClipboardList,
    title: "Examination & Results",
    status: "Core Module",
    summary: "Exam structures, marks entry, grading schemes, and marksheet preparation.",
    benefit: "Less manual grading effort at term end.",
    match: /exam|result|grade|mark/i,
    preview: {
      kicker: "Examinations & Grading",
      heading: "Term Assessment Sheet",
      rows: [
        ["Mathematics", "Theory + Practical", "Marks Entered"],
        ["Science", "Theory + Lab", "Marks Entered"],
        ["English", "Terminal Exam", "Ready to Review"],
        ["Social Studies", "Internal + Term", "Scheduled"],
      ],
      footerLeft: "Configurable grading schemes",
      footerRight: "Marksheet preparation",
    },
  },
  {
    id: "fees",
    icon: Wallet,
    title: "Fees & Financial Management",
    status: "Core Module",
    summary: "Configurable fee structures, student ledgers, receipts, and financial summaries.",
    benefit: "Clear visibility into collections and dues.",
    match: /fee|finance|account|ledger/i,
    preview: {
      kicker: "Fees & Ledgers",
      heading: "Student Fee Account View",
      rows: [
        ["Tuition Fee", "Class-wise structure", "Monthly"],
        ["Exam Fee", "Assessment fee head", "Termly"],
        ["Fee Receipts", "Recorded collections", "Ledgered"],
        ["Outstanding Dues", "Adjustments & balances", "Audit Trail"],
      ],
      footerLeft: "Organized fee administration",
      footerRight: "Clear financial records",
    },
  },
  {
    id: "inventory",
    icon: Package,
    title: "Inventory Management",
    status: "Core Module",
    summary: "Track school supplies, store stock movements, purchasing, and distribution.",
    benefit: "Accountable store and asset tracking.",
    match: /inventory|procurement|stock|store/i,
    preview: {
      kicker: "Store & Assets",
      heading: "Inventory Movement Log",
      rows: [
        ["Lab Supplies", "Department stock", "Tracked"],
        ["Classroom Assets", "Fixed school items", "Tracked"],
        ["Purchase Requisitions", "Procurement requests", "Approval Flow"],
        ["Goods Issuance", "Internal distribution", "Logged"],
      ],
      footerLeft: "Centralized store tracking",
      footerRight: "Department accountability",
    },
  },
  {
    id: "portals",
    icon: Smartphone,
    title: "Parent & Student Portals",
    status: "Planned Companion",
    summary: "Dedicated portal experience for attendance, notices, assignments, and updates.",
    benefit: "Stronger home-school connection as modules expand.",
    match: /portal|parent|mobile/i,
    preview: {
      kicker: "Planned Companion Ecosystem",
      heading: "Parent & Student Portal Concept",
      rows: [
        ["Guardian View", "Attendance summaries & notices", "Planned"],
        ["Student View", "Class routines & assignments", "Planned"],
        ["Exam Updates", "Schedules & term results", "Planned"],
        ["Fee Visibility", "Statements & receipt history", "Planned"],
      ],
      footerLeft: "Planned companion extension",
      footerRight: "Designed for Shaurya",
    },
  },
];

function StatusBadge({ status }: { status: ShauryaModuleItem["status"] }) {
  const isCore = status === "Core Module";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
        isCore
          ? "bg-[#EFF6FF] text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]"
          : "bg-slate-200/70 text-slate-600 dark:bg-white/10 dark:text-slate-300"
      }`}
    >
      {status}
    </span>
  );
}

function ModuleCard({
  item,
  index,
  active,
  onSelect,
  reduced,
}: {
  item: ShauryaModuleItem;
  index: number;
  active: boolean;
  onSelect: () => void;
  reduced: boolean;
}) {
  const Icon = item.icon;
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      initial={reduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: EASE }}
      className={`group w-full rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
        active
          ? "border-[#2563EB]/50 bg-[#EFF6FF]/65 shadow-[0_12px_28px_-14px_rgba(37,99,235,0.28)] dark:border-[#60A5FA]/50 dark:bg-[#2563EB]/12"
          : "border-[#E5E7EB] bg-white hover:-translate-y-0.5 hover:border-[#2563EB]/30 hover:shadow-[0_12px_24px_-16px_rgba(16,24,40,0.14)] dark:border-white/12 dark:bg-[#101622]"
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
            active
              ? "bg-[#2563EB] text-white"
              : "bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white dark:bg-[#2563EB]/15 dark:text-[#60A5FA]"
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-heading text-[13.5px] font-bold leading-snug text-[#101828] dark:text-white">
            {item.title}
          </div>
          <div className="mt-1">
            <StatusBadge status={item.status} />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-slate-300">
            {item.summary}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

export function ShauryaShowcase({
  cmsModules,
  shauryaSlug,
}: {
  cmsModules?: CmsModuleLike[];
  shauryaSlug: string;
}) {
  const [activeId, setActiveId] = useState<string>(SHAURYA_MODULES[0].id);
  const reduced = Boolean(useReducedMotion());
  const active = SHAURYA_MODULES.find((m) => m.id === activeId) ?? SHAURYA_MODULES[0];
  const screenshot =
    cmsModules?.find((m) => active.match.test(m.title) && m.screenshot_url)?.screenshot_url ?? null;

  return (
    <section
      id="introducing-shaurya"
      className="scroll-mt-20 border-b border-[#E5E7EB]/80 bg-white py-20 dark:border-white/10 dark:bg-[#05070C] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA]">
            INTRODUCING SHAURYA
          </div>
          <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#101828] dark:text-white sm:text-4xl lg:text-[44px]">
            One platform. Every essential school operation.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#64748B] dark:text-slate-300 sm:text-base">
            Shaurya brings essential school management activities together through a unified digital
            platform designed to simplify everyday administration.
          </p>
        </motion.div>

        <div
          className="mt-9 flex gap-2 overflow-x-auto pb-2 lg:hidden"
          role="tablist"
          aria-label="Shaurya modules"
        >
          {SHAURYA_MODULES.map((mod) => {
            const Icon = mod.icon;
            const isSel = mod.id === activeId;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                onClick={() => setActiveId(mod.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSel
                    ? "border-[#2563EB] bg-[#2563EB] text-white"
                    : "border-[#E5E7EB] bg-[#F8FAFC] text-[#101828] dark:border-white/12 dark:bg-[#101622] dark:text-slate-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
                <span>{mod.title.replace(" Management", "")}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid items-center gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-5 xl:gap-6">
          <div className="hidden space-y-3.5 lg:col-span-3 lg:block">
            {SHAURYA_MODULES.slice(0, 3).map((m, i) => (
              <ModuleCard
                key={m.id}
                item={m}
                index={i}
                active={m.id === activeId}
                onSelect={() => setActiveId(m.id)}
                reduced={reduced}
              />
            ))}
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[640px]">
              <div
                className="pointer-events-none absolute -inset-x-6 -bottom-4 top-8 rounded-[36px] bg-gradient-to-tr from-[#2563EB]/10 via-[#22D3EE]/8 to-transparent blur-2xl"
                aria-hidden
              />
              <div className="relative overflow-hidden rounded-t-[20px] border-[6px] border-[#101828] bg-[#101828] shadow-[0_28px_68px_-20px_rgba(16,24,40,0.28)] dark:border-[#1E293B]">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#142B52] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden>
                    <span className="h-2 w-2 rounded-full bg-white/30" />
                    <span className="h-2 w-2 rounded-full bg-white/30" />
                    <span className="h-2 w-2 rounded-full bg-white/30" />
                  </div>
                  <span className="truncate px-2 text-[10.5px] font-semibold tracking-wide text-slate-200">
                    SHAURYA · {active.title}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider ${active.status === "Core Module" ? "bg-[#22D3EE]/15 text-[#22D3EE]" : "bg-white/15 text-slate-200"}`}
                  >
                    {screenshot
                      ? "Live Capture"
                      : active.status === "Planned Companion"
                        ? "Planned"
                        : "Preview"}
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8FAFC]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.32, ease: EASE }}
                      className="h-full w-full"
                    >
                      {screenshot ? (
                        <img
                          src={screenshot}
                          alt={`Shaurya ${active.title}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full flex-col justify-between p-4 text-left sm:p-5">
                          <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2.5">
                            <div className="min-w-0">
                              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                                {active.preview.kicker}
                              </div>
                              <div className="truncate text-xs font-bold text-[#101828] sm:text-sm">
                                {active.preview.heading}
                              </div>
                            </div>
                            <span className="shrink-0 rounded-md bg-white px-2 py-1 text-[10px] font-semibold text-[#64748B] ring-1 ring-[#E5E7EB]">
                              {active.status === "Planned Companion" ? "Planned" : "Representative"}
                            </span>
                          </div>
                          <div className="my-2.5 space-y-1.5">
                            {active.preview.rows.map(([label, meta, tag]) => (
                              <div
                                key={label}
                                className="flex items-center justify-between gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs"
                              >
                                <div className="min-w-0">
                                  <div className="truncate font-semibold text-[#101828]">
                                    {label}
                                  </div>
                                  <div className="truncate text-[10px] text-[#64748B]">{meta}</div>
                                </div>
                                <span
                                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${tag === "Absent" || tag === "Planned" ? "bg-slate-100 text-slate-600" : "bg-[#EFF6FF] text-[#2563EB]"}`}
                                >
                                  {tag}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-[10.5px] text-[#64748B]">
                            <span>{active.preview.footerLeft}</span>
                            <span className="font-semibold text-[#101828]">
                              {active.preview.footerRight}
                            </span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <div className="mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl border-t border-slate-300/70 bg-gradient-to-b from-slate-200 to-slate-300 shadow-sm dark:border-slate-700 dark:from-slate-700 dark:to-slate-800" />
              <div className="mx-auto h-1.5 w-28 -translate-y-3 rounded-b-md bg-slate-400/50 dark:bg-slate-600/60" />

              <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] px-5 py-4 dark:border-white/12 dark:bg-[#101622] sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-heading text-sm font-bold text-[#101828] dark:text-white">
                      {active.title}
                    </span>
                    <StatusBadge status={active.status} />
                  </div>
                  <p className="mt-1 text-xs text-[#64748B] dark:text-slate-300">
                    {active.benefit}
                  </p>
                </div>
                <Link
                  to="/products/$slug"
                  params={{ slug: shauryaSlug }}
                  className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#142B52] dark:text-[#60A5FA]"
                >
                  View details{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          <div className="hidden space-y-3.5 lg:col-span-3 lg:block">
            {SHAURYA_MODULES.slice(3, 6).map((m, i) => (
              <ModuleCard
                key={m.id}
                item={m}
                index={i + 3}
                active={m.id === activeId}
                onSelect={() => setActiveId(m.id)}
                reduced={reduced}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:hidden">
          {SHAURYA_MODULES.map((m, i) => (
            <ModuleCard
              key={m.id}
              item={m}
              index={i}
              active={m.id === activeId}
              onSelect={() => setActiveId(m.id)}
              reduced={reduced}
            />
          ))}
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl items-start justify-center gap-2 text-center text-xs leading-relaxed text-[#64748B] dark:text-slate-400">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
            aria-hidden
          />
          <span>
            Core Shaurya modules represent our active school operation platform architecture;
            screens without uploaded live captures are representative previews. Companion Parent
            &amp; Student Portals are marked as planned roadmap modules.
          </span>
        </div>
      </div>
    </section>
  );
}
