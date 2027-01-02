import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Dumbbell,
  GraduationCap,
  Users,
  Smartphone,
  Wallet,
  CalendarCheck,
  BookOpen,
  MessageSquare,
  Bus,
  ClipboardList,
  ShieldCheck,
  BarChart3,
  UserCog,
  QrCode,
  Bell,
  Fingerprint,
  Package,
  Briefcase,
  Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PRODUCTS, SITE_URL, type ProductSlug } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { useTrial } from "@/lib/trial-context";

export const Route = createFileRoute("/products/$slug")({
  component: ProductDetailPage,

  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.slug === params.slug) ?? null;
    return { slug: params.slug, fallbackProduct: product };
  },

  head: ({ loaderData, params }) => {
    const name = loaderData?.fallbackProduct?.name ?? params.slug.replace(/-/g, " ");
    return {
      meta: [
        {
          title: `${name} | Zetabytes Nepal`,
        },
        {
          name: "description",
          content:
            "SHAURYA School by Zetabytes Nepal — an integrated school operations management platform for academic, financial, administrative, and operational management.",
        },
        {
          property: "og:title",
          content: `${name} | Zetabytes Nepal`,
        },
        {
          property: "og:description",
          content:
            "Manage your school's academic, financial, administrative, and operational activities through one integrated platform.",
        },
        {
          property: "og:type",
          content: "website",
        },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/products/${params.slug}` }],
    };
  },
});

const ICON_MAP: Record<string, LucideIcon> = {
  Dumbbell,
  GraduationCap,
  Users,
  Smartphone,
  Wallet,
  CalendarCheck,
  BookOpen,
  MessageSquare,
  Bus,
  ClipboardList,
  ShieldCheck,
  BarChart3,
  UserCog,
  QrCode,
  Bell,
  Fingerprint,
  Package,
  Briefcase,
  Layers,
};

function resolveModuleIcon(iconName: string | undefined, title: string): LucideIcon {
  if (iconName && iconName !== "Auto" && iconName !== "Users" && ICON_MAP[iconName]) {
    return ICON_MAP[iconName];
  }
  const t = title.toLowerCase();
  if (/fee|finance|account|billing|invoice|payment|ledger|npr|payroll/.test(t)) return Wallet;
  if (/exam|result|grade|mark|assess/.test(t)) return ClipboardList;
  if (/attendance|biometric|check-?in|gate|access/.test(t)) return Fingerprint;
  if (/academic|school|campus|class|subject|curriculum/.test(t)) return GraduationCap;
  if (/library|book|homework|study|course/.test(t)) return BookOpen;
  if (/bus|transport|route|vehicle/.test(t)) return Bus;
  if (/report|analytic|dashboard|insight|metric/.test(t)) return BarChart3;
  if (/sms|alert|notif|message|communicat|chat/.test(t)) return MessageSquare;
  if (/security|role|audit|permission|auth/.test(t)) return ShieldCheck;
  if (/qr|pass|scan/.test(t)) return QrCode;
  if (/mobile|app|portal/.test(t)) return Smartphone;
  if (/calendar|schedule|timetable|routine|booking/.test(t)) return CalendarCheck;
  if (/inventory|store|asset|stock|warehouse/.test(t)) return Package;
  if (/hr|staff|employee|trainer|payroll/.test(t)) return Briefcase;
  if (/student|member|enroll|profile|user/.test(t)) return Users;
  return ICON_MAP[iconName ?? ""] ?? Layers;
}

type ProductStory = {
  eyebrow: string;
  heroSub1: string;
  heroSub2: string;
  capabilitiesHeadline: string;
  workflowTitle: string;
  workflowDesc: string;
  workflowSteps: string[];
  builtForTitle: string;
  builtForDesc: string;
  heroGradient: string;
  workflowGradient: string;
  modules: { code: string; icon_name: string; title: string; body: string; spec: string }[];
};

const STORIES: Record<string, ProductStory> = {
  "zean-school": {
    eyebrow: "SCHOOL OPERATION MANAGEMENT",
    heroSub1:
      "Zetabytes Nepal's Shaurya Software unifies admissions, classroom attendance, NEB/GPA exam grading, fee ledgers, and parent SMS communication in one dependable system.",
    heroSub2:
      "Manage the entire academic year—from digital admissions and daily bus tracking to instant print-ready marksheets and organized fee & finance management.",
    capabilitiesHeadline: "Everything you need to run your school seamlessly",
    workflowTitle: "From Admission to Marksheet",
    workflowDesc:
      "By bringing academics, finance, and parent communication into one platform, Shaurya Software eliminates weeks of manual Excel grading and keeps parents informed every morning.",
    workflowSteps: [
      "Admission",
      "Daily Attendance",
      "Parent SMS Alert",
      "Exam & GPA Grading",
      "Fee Ledger",
      "Digital Marksheet",
    ],
    builtForTitle: "Built for Nepali Schools & Colleges",
    builtForDesc:
      "Engineered around Nepali grading schemes, bilingual parent SMS alerts, and local fee gateways—with free Excel migration and live teacher training from our Kathmandu team.",
    heroGradient: "linear-gradient(145deg, #071222 0%, #0A192F 52%, #1E3A5F 100%)",
    workflowGradient: "linear-gradient(145deg, #070D19 0%, #0A192F 58%, #2563EB 100%)",
    modules: [
      {
        code: "01",
        icon_name: "GraduationCap",
        title: "Student & Enrollment Management",
        body: "Centralize admissions, classes, sections, roll numbers, guardian profiles, and academic records.",
        spec: "Bulk Excel import",
      },
      {
        code: "02",
        icon_name: "Fingerprint",
        title: "Attendance & Parent SMS",
        body: "Record daily student and staff attendance from mobile and trigger instant absence SMS to parents.",
        spec: "Mobile teacher entry",
      },
      {
        code: "03",
        icon_name: "ClipboardList",
        title: "Examinations & NEB GPA",
        body: "Configure custom NEB/GPA marking schemes and generate print-ready marksheets in minutes.",
        spec: "16+ hrs saved/term",
      },
      {
        code: "04",
        icon_name: "Wallet",
        title: "Fees, Finance & Accounting",
        body: "Configure fee structures, manage collections, adjustments, student ledgers, and BS/AD financial reports.",
        spec: "BS & AD ledgers",
      },
      {
        code: "05",
        icon_name: "Package",
        title: "Staff, HR & Inventory",
        body: "Manage faculty roles, permissions, store stock movements, purchasing, and vendor records.",
        spec: "Role permissions",
      },
      {
        code: "06",
        icon_name: "Bus",
        title: "Transport & Operations",
        body: "Assign bus routes, manage schedules, and coordinate daily institutional workflows effortlessly.",
        spec: "Route tracking",
      },
    ],
  },
  "student-portal": {
    eyebrow: "MOBILE APP FOR STUDENTS AND GUARDIANS.",
    heroSub1:
      "Give students and parents a clean, white-labeled digital window into daily attendance, homework, exam schedules, and online fee receipts.",
    heroSub2:
      "Configured to your institution's exact logo, modules, and academic workflows—with secure OTP login and real-time sync to Shaurya Software.",
    capabilitiesHeadline: "Everything students and parents need in one place",
    workflowTitle: "Connected Campus Experience",
    workflowDesc:
      "Keep teachers, students, and working parents aligned with real-time academic updates, digital assignment feedback, and instant online fee settlement.",
    workflowSteps: [
      "OTP Login",
      "Daily Timetable",
      "Homework & Notes",
      "Attendance Feed",
      "Online Fee Pay",
      "Exam Results",
    ],
    builtForTitle: "Tailored to Your Institution",
    builtForDesc:
      "Whether you run a K-12 school, +2 college, or academy, the Student & Parent Portal launches under your own brand identity with zero engineering overhead.",
    heroGradient: "linear-gradient(145deg, #071222 0%, #0A192F 52%, #1E3A5F 100%)",
    workflowGradient: "linear-gradient(145deg, #070D19 0%, #0A192F 58%, #2563EB 100%)",
    modules: [
      {
        code: "01",
        icon_name: "BookOpen",
        title: "Courses & Study Notes",
        body: "Access class routines, syllabus progress, daily homework, and downloadable notes.",
        spec: "PDF & slides support",
      },
      {
        code: "02",
        icon_name: "ClipboardList",
        title: "Digital Assignments",
        body: "Submit assignments online and receive graded feedback directly from subject teachers.",
        spec: "Deadline reminders",
      },
      {
        code: "03",
        icon_name: "CalendarCheck",
        title: "Live Attendance View",
        body: "Transparent subject-wise and daily attendance history for students and parents.",
        spec: "Instant alerts",
      },
      {
        code: "04",
        icon_name: "Wallet",
        title: "Online Fee Portal",
        body: "Review pending dues, settle fees via Nepali gateways, and download verified receipts.",
        spec: "Synced with Shaurya",
      },
      {
        code: "05",
        icon_name: "MessageSquare",
        title: "Official Notice Board",
        body: "Publish school circulars, exam routines, and event calendars with read tracking.",
        spec: "Read receipts",
      },
      {
        code: "06",
        icon_name: "ShieldCheck",
        title: "Role-Scoped Security",
        body: "Separate parent, student, and faculty access protected by OTP login and audit logs.",
        spec: "Encrypted backups",
      },
    ],
  },
};

function ProductDetailPage() {
  const { slug: routeSlug, fallbackProduct } = Route.useLoaderData();
  const { openTrial } = useTrial();
  const { data: cms, isLoading } = useCmsBootstrap();

  const cmsProduct = cms?.products.find((p) => p.slug === routeSlug);
  const product =
    fallbackProduct ??
    (cmsProduct
      ? {
          slug: cmsProduct.slug as ProductSlug,
          code: cmsProduct.code,
          name: cmsProduct.name,
          category: cmsProduct.category,
          tag: cmsProduct.tag,
          short: cmsProduct.short_desc,
          highlights: cmsProduct.highlights ?? [],
          startingPrice: cmsProduct.starting_price_label || "Custom NPR Quote",
        }
      : null);

  if (!product) {
    if (isLoading) {
      return (
        <div className="flex min-h-[60vh] items-center justify-center text-sm text-muted-foreground">
          Loading product…
        </div>
      );
    }
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="font-heading text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This product may have been removed or unpublished.
        </p>
        <Link to="/products" className="mt-5 text-sm font-semibold text-brand hover:underline">
          ← Browse all products
        </Link>
      </div>
    );
  }

  const slug = product.slug as ProductSlug;
  const knownStory = STORIES[slug as keyof typeof STORIES];
  const rawCategory = (cmsProduct?.category || "").trim();
  const isGenericCategory =
    !rawCategory || /^saas(\s+platform)?$|^software$|^zean\s+software$/i.test(rawCategory);
  const fallbackEyebrow = slug.includes("portal")
    ? "STUDENT & PARENT PORTAL"
    : "SCHOOL OPERATION MANAGEMENT";
  const story = knownStory ?? {
    eyebrow: isGenericCategory ? fallbackEyebrow : rawCategory.toUpperCase(),
    heroSub1: cmsProduct?.hero_subtitle || cmsProduct?.short_desc || product.tag,
    heroSub2:
      cmsProduct?.tag || "Engineered in Kathmandu with local NPR billing and on-site onboarding.",
    capabilitiesHeadline: "Core Modules & Capabilities",
    workflowTitle: cmsProduct?.hero_title || `Built for ${product.name}`,
    workflowDesc:
      cmsProduct?.hero_subtitle ||
      "Configured to your organization's workflow with Nepali support, transparent NPR billing, and fast onboarding.",
    workflowSteps: (cmsProduct?.highlights?.length
      ? cmsProduct.highlights
      : ["Onboarding", "Daily Ops", "NPR Billing", "Live Reports"]
    ).slice(0, 4),
    builtForTitle: `Built for Teams Using ${product.name}`,
    builtForDesc: cmsProduct?.short_desc || product.tag,
    heroGradient: "linear-gradient(145deg, #071222 0%, #0A192F 52%, #112240 100%)",
    workflowGradient: "linear-gradient(145deg, #070D19 0%, #0A192F 55%, #0F223D 100%)",
    modules: [],
  };

  const title = cmsProduct?.name ?? product.name;
  const heroSub1 = cmsProduct?.hero_subtitle ?? story.heroSub1;
  const modules = cmsProduct?.modules?.length ? cmsProduct.modules : story.modules;
  const coverImage = cmsProduct?.cover_image_url ?? null;

  const isDuplicateSub2 =
    !story.heroSub2 ||
    heroSub1.toLowerCase().startsWith(story.heroSub2.slice(0, 32).toLowerCase()) ||
    story.heroSub2.toLowerCase().startsWith(heroSub1.slice(0, 32).toLowerCase());
  const isPortalSlug = slug.includes("portal");

  const requestAccess = () => openTrial({ productSlug: product.slug as ProductSlug });

  return (
    <div className="bg-white text-slate-900 dark:bg-[#05070C] dark:text-slate-100">
      {/* BAND 1: Clean Plain White Product Hero */}
      <section
        data-header-theme="light"
        className="relative flex min-h-[calc(100vh-78px)] items-center border-b border-slate-200/80 bg-white text-[#0B1324] dark:border-white/10 dark:bg-[#05070C] dark:text-white"
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                <span>{story.eyebrow}</span>
              </div>

              <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-[#0A192F] dark:text-white sm:text-5xl lg:text-[54px]">
                {title}
              </h1>

              <p className="mt-5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {heroSub1}
              </p>
              {!isDuplicateSub2 && (
                <p className="mt-4 text-[14.5px] leading-relaxed text-slate-500 dark:text-slate-300">
                  {story.heroSub2}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openTrial({ productSlug: slug })}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#0A192F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] active:scale-[0.98] dark:bg-white dark:text-[#0A192F] dark:hover:bg-[#38BDF8]"
                >
                  REQUEST DEMO
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
                <Link
                  to="/pricing"
                  className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#0A192F] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
                >
                  NPR Pricing
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/80 pt-5 text-xs font-medium text-slate-500 dark:border-white/10 dark:text-slate-300">
                {(isPortalSlug
                  ? ["Government Approved", "OTP Secured", "Real-Time Sync"]
                  : ["NEB & GPA Ready", "Free Excel Migration", "Kathmandu Support"]
                ).map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#2563EB] dark:bg-[#38BDF8]"
                      aria-hidden
                    />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right Clean Product Showcase Visual */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-20px_rgba(10,25,47,0.14)] dark:border-white/15 dark:bg-[#101622] dark:shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)]">
                {coverImage ? (
                  <img
                    src={coverImage}
                    alt={title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                ) : isPortalSlug ? (
                  <CompanionStagePreview slug={slug} />
                ) : (
                  <img
                    src="/product-shaurya-desk.jpg"
                    alt={`${title} school management platform on laptop`}
                    className="aspect-[16/10] w-full object-cover"
                  />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BAND 2: Airy Centered Key Capabilities Grid (only shown when product has modules) */}
      {modules.length > 0 && (
        <section className="flex min-h-[85vh] items-center bg-[#F7FAFE] py-28 dark:bg-[#090D16]">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#38BDF8]">
                KEY CAPABILITIES
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0B1324] dark:text-white sm:text-5xl">
                {story.capabilitiesHeadline}
              </h2>
            </div>

            <div className="mt-16 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((m) => {
                const Icon = resolveModuleIcon(m.icon_name, m.title);
                return (
                  <div
                    key={m.title}
                    className="group relative rounded-3xl p-8 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:scale-[1.03] hover:bg-white hover:shadow-[0_26px_65px_-16px_rgba(15,23,42,0.14)] hover:ring-1 hover:ring-slate-200/70 dark:hover:bg-[#11223D] dark:hover:shadow-[0_26px_65px_-16px_rgba(0,0,0,0.55)] dark:hover:ring-white/10 sm:p-9"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F2FF] text-[#2563EB] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#DBEAFE] dark:bg-[#2563EB]/20 dark:text-[#38BDF8] dark:group-hover:bg-[#2563EB]/30">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-[#0B1324] dark:text-white">
                      {m.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-slate-500 dark:text-slate-300">
                      {m.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* BAND 3: Tonal Workflow & Story Split Band */}
      <section
        data-header-theme="dark"
        className="relative flex min-h-[85vh] items-center overflow-hidden py-24 text-white"
        style={{ background: story.workflowGradient }}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: Workflow Flow Chips */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {story.workflowTitle}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80">
                {story.workflowDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                {story.workflowSteps.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-sm">
                      {step}
                    </span>
                    {i < story.workflowSteps.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-white/50" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Built for Modern Nepali Organizations */}
            <div className="lg:col-span-5 lg:col-start-8">
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {story.builtForTitle}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/80">{story.builtForDesc}</p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => openTrial({ productSlug: slug })}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1324] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38BDF8] hover:text-[#070D19] active:scale-[0.98]"
                >
                  STREAMLINE YOUR OPERATIONS
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: Seamless Dark Statement Transition into Footer */}
      <section
        data-header-theme="dark"
        className="bg-[#070D19] px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          Have an idea?{" "}
          <button
            type="button"
            onClick={() => openTrial({ productSlug: slug })}
            className="text-[#38BDF8] transition hover:text-[#38BDF8]"
          >
            Let&apos;s build it.
          </button>
        </div>
      </section>
    </div>
  );
}

function CompanionStagePreview({ slug }: { slug: ProductSlug }) {
  const [booked, setBooked] = useState(false);

  if (slug === "zean-member-app") {
    return (
      <div className="bg-[#F4F6FA] p-6 sm:p-8">
        <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                ZEAN MEMBER PASS
              </div>
              <div className="mt-0.5 text-base font-bold text-slate-900">Sanjay Rai · Premium</div>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
              ACTIVE · 14d STREAK
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 rounded-xl bg-[#F4F6FA] p-4">
            <div>
              <div className="text-[10px] font-semibold uppercase text-slate-500">
                Gate Entry QR
              </div>
              <div className="mt-1 text-xs text-slate-600">
                Scan at front-desk turnstile for instant verification.
              </div>
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#0B1324] text-white">
              <QrCode className="h-9 w-9" />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 p-3.5">
            <div>
              <div className="text-xs font-semibold text-slate-900">Evening HIIT · 6:30 PM</div>
              <div className="text-[11px] text-slate-500">Coach Rohan · 3 spots left</div>
            </div>
            <button
              type="button"
              onClick={() => setBooked((b) => !b)}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                booked ? "bg-emerald-600 text-white" : "bg-[#0A192F] text-white hover:bg-[#2563EB]"
              }`}
            >
              {booked ? "Booked ✓" : "Book Spot"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F6FA] p-6 sm:p-8">
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              STUDENT / PARENT PORTAL
            </div>
            <div className="mt-0.5 text-base font-bold text-slate-900">
              Aarav Shrestha · Grade 8-A
            </div>
          </div>
          <span className="rounded-full bg-[#2563EB]/10 px-2.5 py-1 text-[10px] font-semibold text-[#2563EB]">
            GPA 3.85
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#F4F6FA] p-3">
            <div className="text-[10px] font-semibold uppercase text-slate-500">Attendance</div>
            <div className="mt-1 text-xl font-bold text-slate-900">96.4%</div>
          </div>
          <div className="rounded-xl bg-[#F4F6FA] p-3">
            <div className="text-[10px] font-semibold uppercase text-slate-500">Term-2 Fee</div>
            <div className="mt-1 text-xl font-bold text-emerald-600">Paid ✓</div>
          </div>
        </div>

        <div className="mt-4 space-y-2 rounded-xl border border-slate-200 p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-900">Math Assignment #12</span>
            <span className="text-[11px] font-semibold text-emerald-600">Graded · A+</span>
          </div>
          <div className="flex items-center justify-between text-slate-500">
            <span>Bus Route #04 · Baneshwor</span>
            <span className="text-[11px]">On Time</span>
          </div>
        </div>
      </div>
    </div>
  );
}
