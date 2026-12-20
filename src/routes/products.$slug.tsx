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
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PRODUCTS, SITE_URL, type ProductSlug } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { useTrial } from "@/lib/trial-context";
import { DashboardMockup } from "@/components/zeta/DashboardMockup";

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
        { title: `${name} — Zetabytes Nepal` },
        {
          name: "description",
          content: `${name} by Zetabytes Nepal — modern SaaS built for Nepali institutions.`,
        },
        { property: "og:title", content: `${name} — Zetabytes Nepal` },
        { property: "og:type", content: "product" },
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
};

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

const STORIES: Record<ProductSlug, ProductStory> = {
  "zean-fitness": {
    eyebrow: "SMARTER GYM OPS. AUTOMATED RENEWALS. ZERO FRONT-DESK CHAOS.",
    heroSub1:
      "Zetabytes Nepal's Zean Fitness streamlines member onboarding, biometric gate access, PT scheduling, and eSewa/Khalti billing through one centralized cloud platform.",
    heroSub2:
      "Manage the complete member lifecycle—from walk-in trials and RFID check-ins to automated expiry reminders, retail POS, and multi-branch revenue forecasting.",
    capabilitiesHeadline: "Everything you need to run a modern fitness club",
    workflowTitle: "From Walk-In to Renewal",
    workflowDesc:
      "Zean Fitness connects every touchpoint of your gym into one automated digital workflow—cutting manual desk work, stopping unpaid tailgating, and boosting monthly retention.",
    workflowSteps: [
      "Registration",
      "Biometric Gate",
      "Class & PT Booking",
      "eSewa / Khalti Billing",
      "Auto Renewal Alert",
      "Revenue Forecast",
    ],
    builtForTitle: "Built for Nepali Fitness Brands",
    builtForDesc:
      "Designed for independent studios in Patan and multi-branch chains across Kathmandu and Pokhara, Zean Fitness pairs hardware-ready gate sync with local NPR payment settlement and on-site onboarding.",
    heroGradient: "linear-gradient(125deg, #161A42 0%, #2B2E8C 48%, #4F5AE8 100%)",
    workflowGradient: "linear-gradient(125deg, #1E1B84 0%, #3D3AE5 55%, #5C6CF0 100%)",
    modules: [
      { code: "01", icon_name: "Users", title: "Member Management", body: "Track profiles, active plans, freezes, family/corporate accounts, and renewal dates from one desk.", spec: "Auto-expiry alerts" },
      { code: "02", icon_name: "CalendarCheck", title: "Biometric & QR Gates", body: "Integrate ZKTeco fingerprint, RFID cards, and QR check-ins with real-time turnstile control.", spec: "Offline buffer sync" },
      { code: "03", icon_name: "ClipboardList", title: "Class & PT Scheduling", body: "Manage recurring group schedules, trainer rosters, waitlists, and automated PT commissions.", spec: "Self-booking ready" },
      { code: "04", icon_name: "Wallet", title: "Payments & Retail POS", body: "Accept eSewa, Khalti, cards, and cash with VAT-ready invoices and supplement POS.", spec: "Daily cash closure" },
      { code: "05", icon_name: "BarChart3", title: "Churn & Revenue Forecast", body: "Spot at-risk memberships early with live retention cohorts, LTV tracking, and forecasts.", spec: "Excel & PDF export" },
      { code: "06", icon_name: "UserCog", title: "Staff & Payroll", body: "Automate shift attendance, trainer session payouts, and role-based front-desk permissions.", spec: "Role permissions" },
    ],
  },
  "zean-school": {
    eyebrow: "ONE CLOUD ERP. COMPLETE ACADEMIC & FINANCIAL CLARITY.",
    heroSub1:
      "Zetabytes Nepal's Zean School unifies admissions, classroom attendance, NEB/GPA exam grading, fee ledgers, and parent SMS communication in one dependable system.",
    heroSub2:
      "Manage the entire academic year—from digital admissions and daily bus tracking to instant print-ready marksheets and eSewa/Khalti fee collection.",
    capabilitiesHeadline: "Everything you need to run your school seamlessly",
    workflowTitle: "From Admission to Marksheet",
    workflowDesc:
      "By bringing academics, finance, and parent communication into one platform, Zean School eliminates two weeks of manual Excel grading and keeps parents informed every morning.",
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
    heroGradient: "linear-gradient(125deg, #0D1F2D 0%, #134E4A 52%, #0F766E 100%)",
    workflowGradient: "linear-gradient(125deg, #113847 0%, #0F766E 60%, #14B8A6 100%)",
    modules: [
      { code: "01", icon_name: "GraduationCap", title: "Student Information", body: "Centralize admissions, sections, roll numbers, guardian profiles, and document vaults.", spec: "Bulk Excel import" },
      { code: "02", icon_name: "CalendarCheck", title: "Attendance & Parent SMS", body: "Record class attendance from mobile and trigger instant morning absence SMS to parents.", spec: "Mobile teacher entry" },
      { code: "03", icon_name: "BookOpen", title: "Exams & GPA Grading", body: "Configure custom NEB/GPA marking schemes and generate print-ready marksheets in minutes.", spec: "16+ hrs saved/term" },
      { code: "04", icon_name: "Wallet", title: "Fee & Accounting Ledger", body: "Manage fee heads, scholarships, sibling discounts, online gateways, and auto-reminders.", spec: "eSewa & Khalti ready" },
      { code: "05", icon_name: "MessageSquare", title: "Parent Communication", body: "Deliver daily homework, official circulars, and holiday notices via app and SMS.", spec: "Push + SMS fallback" },
      { code: "06", icon_name: "Bus", title: "Transport & Library", body: "Assign bus routes with GPS visibility and track library book issue, returns, and fines.", spec: "Barcode ledger" },
    ],
  },
  "student-portal": {
    eyebrow: "BRANDED WEB & MOBILE PORTAL FOR STUDENTS AND GUARDIANS.",
    heroSub1:
      "Give students and parents a clean, white-labeled digital window into daily attendance, homework, exam schedules, and online fee receipts.",
    heroSub2:
      "Configured to your institution's exact logo, modules, and academic workflows—with secure OTP login and real-time sync to Zean School.",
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
      "Whether you run a K-12 school, +2 college, or coaching academy, Student Portal launches under your own brand identity with zero engineering overhead.",
    heroGradient: "linear-gradient(125deg, #1E1B4B 0%, #312E81 52%, #4F46E5 100%)",
    workflowGradient: "linear-gradient(125deg, #1E1B84 0%, #4338CA 60%, #6366F1 100%)",
    modules: [
      { code: "01", icon_name: "BookOpen", title: "Courses & Study Notes", body: "Access class routines, syllabus progress, daily homework, and downloadable notes.", spec: "PDF & slides support" },
      { code: "02", icon_name: "ClipboardList", title: "Digital Assignments", body: "Submit assignments online and receive graded feedback directly from subject teachers.", spec: "Deadline reminders" },
      { code: "03", icon_name: "CalendarCheck", title: "Live Attendance View", body: "Transparent subject-wise and daily attendance history for students and parents.", spec: "Instant alerts" },
      { code: "04", icon_name: "Wallet", title: "Online Fee Portal", body: "Review pending dues, settle fees via Nepali gateways, and download verified receipts.", spec: "Synced with ERP" },
      { code: "05", icon_name: "MessageSquare", title: "Official Notice Board", body: "Publish school circulars, exam routines, and event calendars with read tracking.", spec: "Read receipts" },
      { code: "06", icon_name: "ShieldCheck", title: "Role-Scoped Security", body: "Separate parent, student, and faculty access protected by OTP login and audit logs.", spec: "Encrypted backups" },
    ],
  },
  "zean-member-app": {
    eyebrow: "DIGITAL PASSES. CLASS BOOKINGS. EFFORTLESS RENEWALS.",
    heroSub1:
      "Put your gym in every member's pocket with a branded mobile app for QR turnstile entry, live class booking, eSewa/Khalti renewals, and workout streaks.",
    heroSub2:
      "Plugs straight into your Zean Fitness desk so every booking, payment, and check-in stays synchronized in real time.",
    capabilitiesHeadline: "Everything your members love about modern clubs",
    workflowTitle: "Frictionless Member Journey",
    workflowDesc:
      "Turn occasional visitors into loyal long-term members with one-tap class reservations, transparent renewal reminders, and visible attendance streaks.",
    workflowSteps: [
      "App Sign-In",
      "QR Gate Scan",
      "Class Booking",
      "Workout Streak",
      "Renewal Nudge",
      "One-Tap eSewa",
    ],
    builtForTitle: "Built to Boost Club Retention",
    builtForDesc:
      "Available as a ready-to-launch companion app or fully white-labeled under your gym's name on Google Play and the App Store.",
    heroGradient: "linear-gradient(125deg, #064E3B 0%, #047857 52%, #10B981 100%)",
    workflowGradient: "linear-gradient(125deg, #0F172A 0%, #065F46 58%, #059669 100%)",
    modules: [
      { code: "01", icon_name: "Users", title: "Digital QR Pass", body: "Dynamic QR membership pass for instant turnstile entry without plastic RFID cards.", spec: "Desk scanner ready" },
      { code: "02", icon_name: "CalendarCheck", title: "Self-Service Bookings", body: "Browse live Yoga, HIIT, and PT calendars, book slots, and join waitlists in one tap.", spec: "One-tap booking" },
      { code: "03", icon_name: "Wallet", title: "In-App Renewals", body: "Renew memberships and settle PT dues instantly via eSewa, Khalti, or card.", spec: "Instant invoices" },
      { code: "04", icon_name: "BarChart3", title: "Progress & Streaks", body: "Motivate members with attendance streaks, body metrics, and personal trainer logs.", spec: "Higher retention" },
      { code: "05", icon_name: "MessageSquare", title: "Smart Nudges", body: "Automated renewal reminders, class start alerts, and seasonal club offers.", spec: "Zero manual follow-up" },
      { code: "06", icon_name: "ShieldCheck", title: "Privacy Controls", body: "Members manage their own profile details and metrics shared with trainers.", spec: "Secure sessions" },
    ],
  },
};

function ProductDetailPage() {
  const { slug: routeSlug, fallbackProduct } = Route.useLoaderData();
  const { openTrial } = useTrial();
  const { data: cms, isLoading } = useCmsBootstrap();

  const cmsProduct = cms?.products.find((p) => p.slug === routeSlug);
  const product = fallbackProduct ?? (cmsProduct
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
  const story = knownStory ?? {
    eyebrow: (cmsProduct?.category || "ZEAN SOFTWARE").toUpperCase(),
    heroSub1: cmsProduct?.hero_subtitle || cmsProduct?.short_desc || product.tag,
    heroSub2: cmsProduct?.tag || "Engineered in Kathmandu with local NPR billing and on-site onboarding.",
    capabilitiesHeadline: "Core Modules & Capabilities",
    workflowTitle: cmsProduct?.hero_title || `Built for ${product.name}`,
    workflowDesc:
      cmsProduct?.hero_subtitle ||
      "Configured to your organization's workflow with Nepali support, local payment gateways, and fast onboarding.",
    workflowSteps: (cmsProduct?.highlights?.length
      ? cmsProduct.highlights
      : ["Onboarding", "Daily Ops", "NPR Billing", "Live Reports"]
    ).slice(0, 4),
    builtForTitle: `Built for Teams Using ${product.name}`,
    builtForDesc: cmsProduct?.short_desc || product.tag,
    heroGradient:
      cmsProduct?.vertical === "education"
        ? "linear-gradient(125deg, #1E1B4B 0%, #3730A3 52%, #4F46E5 100%)"
        : "linear-gradient(125deg, #0F172A 0%, #1E293B 50%, #3D3AE5 100%)",
    workflowGradient: "linear-gradient(125deg, #0D0E12 0%, #1E1B4B 58%, #3D3AE5 100%)",
    modules: [],
  };

  const title = cmsProduct?.name ?? product.name;
  const heroSub1 = cmsProduct?.hero_subtitle ?? story.heroSub1;
  const modules = cmsProduct?.modules?.length ? cmsProduct.modules : story.modules;
  const coverImage = cmsProduct?.cover_image_url ?? null;

  return (
    <div className="bg-white text-slate-900">
      {/* BAND 1: Full-Viewport Atmospheric Product Hero */}
      <section
        data-header-theme="dark"
        className="relative flex min-h-[calc(100vh-78px)] items-center overflow-hidden text-white"
        style={{ background: story.heroGradient }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.09]"
          style={{
            backgroundSize: "40px 40px",
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                <span>{story.eyebrow}</span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]">
                {title}
              </h1>

              <p className="mt-6 text-[15px] leading-relaxed text-white/85">{heroSub1}</p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-white/75">{story.heroSub2}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openTrial({ productSlug: slug })}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0E12] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2DD4BF] hover:text-[#0A0D12] active:scale-[0.98]"
                >
                  REQUEST DEMO
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
                <Link
                  to="/pricing"
                  className="inline-flex items-center rounded-full border border-white/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.1em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5EEAD4] hover:bg-[#5EEAD4]/15 hover:text-[#5EEAD4]"
                >
                  NPR Pricing
                </Link>
              </div>
            </motion.div>

            {/* Right Framed Product Stage */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/95 text-slate-900 shadow-[0_28px_70px_-20px_rgba(10,12,35,0.45)]">
                {/* Clean App Chrome Bar */}
                <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    zean.zetabytesnepal.com.np/{slug}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>

                {coverImage ? (
                  <img src={coverImage} alt={title} className="w-full object-cover" />
                ) : slug === "zean-fitness" ? (
                  <div className="p-2 sm:p-3">
                    <DashboardMockup product="fitness" />
                  </div>
                ) : slug === "zean-school" ? (
                  <div className="p-2 sm:p-3">
                    <DashboardMockup product="school" />
                  </div>
                ) : (
                  <CompanionStagePreview slug={slug} />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BAND 2: Airy Centered Key Capabilities Grid */}
      <section className="flex min-h-[85vh] items-center bg-white py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            KEY CAPABILITIES
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E12] sm:text-5xl">
            {story.capabilitiesHeadline}
          </h2>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => {
            const Icon = ICON_MAP[m.icon_name] ?? Users;
            return (
              <div
                key={m.title}
                className="group rounded-2xl border border-transparent p-6 transition-all duration-200 hover:border-slate-200/80 hover:bg-[#F8F9FC] hover:shadow-[0_14px_34px_-22px_rgba(15,23,42,0.18)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3D3AE5]/10 text-[#3D3AE5] transition-colors group-hover:bg-[#3D3AE5] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0D0E12]">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{m.body}</p>
              </div>
            );
          })}
        </div>
        </div>
      </section>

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
              <p className="mt-4 text-[15px] leading-relaxed text-white/80">
                {story.builtForDesc}
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => openTrial({ productSlug: slug })}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0E12] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2DD4BF] hover:text-[#0A0D12] active:scale-[0.98]"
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
        className="bg-[#0A0D12] px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          Have an idea?{" "}
          <button
            type="button"
            onClick={() => openTrial({ productSlug: slug })}
            className="text-[#2DD4BF] transition hover:text-[#5EEAD4]"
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
              <div className="text-[10px] font-semibold uppercase text-slate-500">Gate Entry QR</div>
              <div className="mt-1 text-xs text-slate-600">
                Scan at front-desk turnstile for instant verification.
              </div>
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#0D0E12] text-white">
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
                booked ? "bg-emerald-600 text-white" : "bg-[#3D3AE5] text-white hover:bg-[#2F2CC9]"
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
          <span className="rounded-full bg-[#3D3AE5]/10 px-2.5 py-1 text-[10px] font-semibold text-[#3D3AE5]">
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
