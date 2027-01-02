import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Bell,
  BookOpen,
  Building2,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Headset,
  HelpCircle,
  Layers,
  MapPin,
  Pause,
  Play,
  School,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { AnimatedNumber, Reveal } from "@/components/zeta/Reveal";
import { CoreModulesShowcase } from "@/components/zeta/CoreModulesShowcase";
import { useTrial } from "@/lib/trial-context";
import { useCmsBootstrap } from "@/lib/cms";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Zetabytes Nepal | Smart solutions for Education" },
      {
        name: "description",
        content:
          "Zetabytes Nepal engineers Shaurya Software (multi-tenant School Operation Management System), Student & Parent Portals, and custom cloud platforms in Kathmandu.",
      },
      { property: "og:title", content: "Zetabytes Nepal | Smart solutions for Education" },
      {
        property: "og:description",
        content:
          "Cloud-based School Operation Management System (Shaurya Software) and custom software engineered in Kathmandu, Nepal.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
});

const DNA_PILLARS = [
  {
    icon: School,
    title: "Designed for Nepali Schools",
    body: (
      <>
        Built around{" "}
        <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">school operations</span>,{" "}
        <strong className="font-semibold text-[#101828] dark:text-white">
          academic structures, financial practices
        </strong>
        , and administrative requirements relevant to{" "}
        <strong className="font-semibold text-[#101828] dark:text-white">
          educational institutions in Nepal
        </strong>
        .
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "Security & Data Isolation",
    body: (
      <>
        A{" "}
        <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          multi-tenant architecture
        </span>{" "}
        with{" "}
        <strong className="font-semibold text-[#101828] dark:text-white">
          role-based access control
        </strong>{" "}
        and{" "}
        <strong className="font-semibold text-[#101828] dark:text-white">
          database-level tenant isolation
        </strong>{" "}
        to protect institutional information.
      </>
    ),
  },
  {
    icon: Headset,
    title: "Local Support & Assistance",
    body: (
      <>
        Work directly with a{" "}
        <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">Nepal-based team</span>{" "}
        for{" "}
        <strong className="font-semibold text-[#101828] dark:text-white">
          product enquiries, implementation discussions, onboarding
        </strong>
        , and ongoing assistance.
      </>
    ),
  },
] as const;

const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Parents finally receive attendance SMS, fee reminders, and term results on time. Our school office saves at least two full days every month.",
    author_name: "Sabina Karki",
    author_role: "Principal, Himalaya Public School",
  },
  {
    id: 2,
    quote:
      "Migrating years of messy student registers and fee Excel sheets into Shaurya Software took less than a week with zero disruption to classes.",
    author_name: "Bikram Adhikari",
    author_role: "Director, Valley Model Secondary School",
  },
  {
    id: 3,
    quote:
      "NEB marksheets and class-wise fee reconciliation used to take our team a whole week—now it's done in one afternoon.",
    author_name: "Prakash Gurung",
    author_role: "Accountant, Pokhara Academic College",
  },
];

const FALLBACK_STATS = [
  { label: "Active Schools", value: 45, suffix: "+", sub: "Schools & colleges across Nepal" },
  { label: "Daily Active Users", value: 1200, suffix: "+", sub: "Admins, teachers & parents" },
  {
    label: "Platform Uptime",
    value: 99.9,
    suffix: "%",
    decimals: 1,
    sub: "Cloud infrastructure SLA",
  },
  { label: "Cities Reached", value: 18, suffix: "", sub: "Deployed across Nepal" },
];

const FALLBACK_CLIENTS = [
  { id: 1, name: "Himalaya Public School", city: "Lalitpur", logo_url: null as string | null },
  { id: 2, name: "Everest Academy", city: "Kathmandu", logo_url: null as string | null },
  { id: 3, name: "Valley Model Secondary", city: "Bhaktapur", logo_url: null as string | null },
  { id: 4, name: "Annapurna College", city: "Pokhara", logo_url: null as string | null },
];

const SCHOOL_ROLES = [
  {
    id: "principal",
    label: "Principal & Director",
    icon: Building2,
    headline: "Full campus visibility in one morning glance",
    summary:
      "Track daily student and staff attendance, live fee collections, pending approvals, and multi-branch performance without waiting for end-of-month Excel files.",
    bullets: [
      "Live school-wide attendance & class summary",
      "Real-time fee collection vs. overdue dashboard",
      "Role-based permissions & complete audit trails",
      "One-click academic & statutory reports",
    ],
  },
  {
    id: "accountant",
    label: "Accountant & Finance",
    icon: Calculator,
    headline: "Zero spreadsheet chaos on fee collection day",
    summary:
      "Automate class-wise fee structures, student ledgers, scholarship adjustments, and Bikram Sambat (BS) fiscal year accounting with clean audit-ready exports.",
    bullets: [
      "Automated fee invoices, receipts & student ledgers",
      "Automated overdue reminders via SMS & portal",
      "Student-wise fee ledgers & scholarship tracking",
      "Dual BS & AD fiscal year financial statements",
    ],
  },
  {
    id: "teacher",
    label: "Teachers & Faculty",
    icon: BookOpen,
    headline: "Less paperwork, more time in the classroom",
    summary:
      "Mark daily attendance in 30 seconds from mobile, share homework and class notes, and enter exam marks directly into NEB/GPA grading sheets.",
    bullets: [
      "30-second mobile attendance with auto parent SMS",
      "Fast exam marks entry & automatic GPA calculation",
      "Digital homework, routines & syllabus sharing",
      "Zero duplicate register or marksheet writing",
    ],
  },
  {
    id: "parent",
    label: "Parents & Students",
    icon: Users,
    headline: "Stay connected to your child's school every day",
    summary:
      "Receive instant absence alerts, view exam results and homework notices, and pay school fees online with verified digital receipts from any phone.",
    bullets: [
      "Instant Nepali & English SMS attendance alerts",
      "Downloadable term results & NEB marksheets",
      "Online fee payments with instant receipts",
      "School notices, exam routines & bus updates",
    ],
  },
] as const;

const MIGRATION_STEPS = [
  {
    step: "01",
    title: "Share your current records",
    body: "Hand over your existing Excel sheets, student lists, or fee structures—no need to re-type data manually.",
  },
  {
    step: "02",
    title: "We migrate & train your staff",
    body: "Our Kathmandu team imports your records cleanly and trains your office, accountants, and teachers on-site or online.",
  },
  {
    step: "03",
    title: "Go live with local support",
    body: "Start running daily attendance, fees, and exams with direct phone & WhatsApp support in Nepali and English.",
  },
] as const;

const FAQ_ITEMS = [
  {
    q: "What services and products does Zetabytes Nepal offer?",
    a: "Zetabytes Nepal builds both ready-to-deploy SaaS platforms and tailored software systems—including web applications, mobile companion apps, cloud infrastructure, and third-party hardware/API integrations.",
  },
  {
    q: "Can you migrate our existing spreadsheets or legacy software data?",
    a: "Yes. Our engineering team cleans, validates, and migrates your existing records from Excel or legacy systems as part of onboarding so your team transitions smoothly without losing historical data.",
  },
  {
    q: "How does billing work—do you support NPR invoicing?",
    a: "All plans and engagements are billed transparently in NPR with VAT-ready invoices and direct bank transfer support tailored for Nepali institutions.",
  },
  {
    q: "Can your platforms integrate with our existing hardware or internal tools?",
    a: "Yes. We build custom APIs and integrations for biometric devices, QR scanners, SMS gateways, accounting tools, and existing internal databases.",
  },
  {
    q: "What kind of ongoing support do we receive after deployment?",
    a: "Every client gets direct access to our Kathmandu engineering and support team via phone, WhatsApp, and on-site visits when needed—ensuring reliable uptime and fast turnaround.",
  },
] as const;

function resolveStatIcon(label: string, idx: number) {
  const lower = label.toLowerCase();
  if (/student|member|user|parent|family/.test(lower)) return Users;
  if (/school|institution|college|campus/.test(lower)) return GraduationCap;
  if (/city|cities|footprint|district|location|nepal/.test(lower)) return MapPin;
  if (/uptime|reliab|sla|security|support/.test(lower)) return ShieldCheck;
  return [Users, GraduationCap, MapPin, ShieldCheck][idx % 4];
}

function HomePage() {
  const { openTrial } = useTrial();
  const { data: cms } = useCmsBootstrap();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeRoleIdx, setActiveRoleIdx] = useState<number>(0);
  const [videoPaused, setVideoPaused] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const s = cms?.settings;
  const testimonials = cms?.testimonials?.length ? cms.testimonials : FALLBACK_TESTIMONIALS;
  const stats = s?.stats?.length ? s.stats : FALLBACK_STATS;
  const clients = cms?.clients?.length ? cms.clients : FALLBACK_CLIENTS;
  const heroChecks = s?.hero_checks?.length
    ? s.hero_checks
    : ["14-day free trial", "On-site onboarding", "Transparent NPR billing"];
  const faqs = cms?.faqs?.length
    ? cms.faqs.map((f) => ({ q: f.question, a: f.answer }))
    : FAQ_ITEMS;

  const toggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setVideoPaused(false);
    } else {
      vid.pause();
      setVideoPaused(true);
    }
  };

  return (
    <div className="bg-white text-[#0B1324] dark:bg-[#05070C] dark:text-slate-100">
      {/* 1. HERO — Full-Bleed Cinematic Video Hero (when set in CMS) OR Executive White Hero */}
      {s?.hero_video_url ? (
        <section
          data-header-theme="dark"
          className="sticky top-0 z-0 flex min-h-screen items-center justify-center overflow-hidden bg-[#070D19] pt-[72px] text-white"
        >
          <video
            ref={heroVideoRef}
            src={s.hero_video_url}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80"
            aria-hidden
          />

          <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
            <Reveal y={18}>
              <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-[62px]">
                {s.hero_title} <span className="text-[#38BDF8]">{s.hero_emphasis}</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl">
                {s.hero_subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button
                  size="lg"
                  onClick={() => openTrial()}
                  className="group h-12 rounded-full bg-white px-8 text-sm font-bold text-[#070D19] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38BDF8] hover:text-[#070D19]"
                >
                  Build with us
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
                <Link
                  to="/products"
                  className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 hover:text-[#38BDF8]"
                >
                  Explore products
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={toggleHeroVideo}
                  aria-label={videoPaused ? "Play background video" : "Pause background video"}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-xs transition hover:scale-105 hover:bg-white/20"
                >
                  {videoPaused ? (
                    <Play className="ml-0.5 h-4 w-4" />
                  ) : (
                    <Pause className="h-4 w-4" />
                  )}
                </button>
              </div>
            </Reveal>
          </div>

          <a
            href="#trusted-by"
            aria-label="Scroll down"
            className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/60 transition hover:text-white"
          >
            <ChevronDown className="h-7 w-7 animate-bounce" />
          </a>
        </section>
      ) : (
        <section
          data-header-theme="dark"
          className="sticky top-0 z-0 flex min-h-screen items-center overflow-hidden bg-[#0A192F] pt-[76px] text-white"
        >
          {/* Full-Bleed Sunlit Nepali Student Lifestyle Photo */}
          <img
            src="/hero-shaurya.jpg"
            alt="Nepali student using Shaurya App at a modern study desk"
            className="absolute inset-0 h-full w-full object-cover object-right sm:object-center"
          />

          {/* Smooth Left-to-Right Navy Editorial Scrim so Left Copy & Center Phone Pop Cleanly */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071222]/90 via-[#0A192F]/60 to-[#0A192F]/10"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071222]/45 via-transparent to-[#071222]/30"
            aria-hidden
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left: Bold Shaurya Software Headline & CTAs */}
              <Reveal className="lg:col-span-5" y={18}>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0A192F]/65 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8] backdrop-blur-sm">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Zetabytes Nepal · Education ERP
                </div>

                <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-white drop-shadow-xs sm:text-5xl lg:text-[54px]">
                  Shaurya <span className="text-[#38BDF8]">App</span>
                </h1>

                <p className="mt-4 max-w-md text-base leading-relaxed text-white/90 sm:text-[17px]">
                  {s?.hero_subtitle ? (
                    s.hero_subtitle.replace(/Zean School/gi, "Shaurya Software")
                  ) : (
                    <>
                      Smart, unified{" "}
                      <strong className="font-semibold text-white">
                        School Operation Management &amp; Parent App
                      </strong>{" "}
                      for Nepal—combining daily attendance, NEB marksheets, fee &amp; finance
                      management, and instant parent alerts.
                    </>
                  )}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Button
                    size="lg"
                    onClick={() => openTrial({ productSlug: "zean-school" })}
                    className="group h-12 rounded-full bg-[#2563EB] px-7 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    Book a Free Demo
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                  <Link
                    to="/products"
                    className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/20"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-white/85">
                  {heroChecks.map((check) => (
                    <span key={check} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                      {check}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* Center: Floating Razor-Sharp "Shaurya App" Smartphone Mockup */}
              <motion.div
                initial={{ opacity: 0, y: 26, rotate: -3 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative hidden justify-center lg:col-span-4 lg:flex"
              >
                {/* Floating Top-Left Badge: Stay Organized */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-6 -top-3 z-20 rounded-xl border border-white/50 bg-white/95 px-3 py-2 text-[#0A192F] shadow-xl backdrop-blur-md"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                      <CalendarCheck className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[10.5px] font-bold leading-tight">Daily Attendance</div>
                      <div className="text-[9px] text-slate-500">96.4% · Synced live</div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Bottom-Left Badge: Parent SMS */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  className="absolute -left-10 bottom-10 z-20 rounded-xl border border-white/50 bg-white/95 px-3 py-2 text-[#0A192F] shadow-xl backdrop-blur-md"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600">
                      <Bell className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[10.5px] font-bold leading-tight">Parent SMS Alert</div>
                      <div className="text-[9px] text-slate-500">Sent · 8:15 AM</div>
                    </div>
                  </div>
                </motion.div>

                {/* Sleek iPhone Bezel */}
                <div className="w-[268px] overflow-hidden rounded-[36px] border-[7px] border-[#0A192F] bg-white text-[#0A192F] shadow-[0_32px_70px_-16px_rgba(7,18,34,0.6)] transition-transform duration-500 hover:rotate-0">
                  {/* Dynamic Island / Status Bar */}
                  <div className="flex items-center justify-between bg-[#F8FAFC] px-5 pb-2 pt-3 text-[10px] font-semibold text-slate-500">
                    <span>9:41</span>
                    <span className="h-4 w-16 rounded-full bg-[#0A192F]" />
                    <span>5G</span>
                  </div>

                  {/* App Header */}
                  <div className="px-4 pb-3 pt-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                          <GraduationCap className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-heading text-xs font-extrabold tracking-tight text-[#0A192F]">
                          Shaurya App
                        </span>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700">
                        Live ✓
                      </span>
                    </div>

                    <div className="mt-2.5 text-[10px] text-slate-500">Good Morning,</div>
                    <div className="font-heading text-sm font-bold text-[#0A192F]">
                      Aarav Sharma · Grade 10
                    </div>

                    {/* Blue Welcome Card */}
                    <div className="mt-2.5 rounded-xl bg-gradient-to-r from-[#0A192F] to-[#2563EB] p-3 text-white">
                      <div className="text-[9px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                        TERM 2 · FY 2082/83 (BS)
                      </div>
                      <div className="mt-0.5 text-xs font-bold">96.4% Attendance · Fee Paid ✓</div>
                    </div>

                    {/* 6 Crisp App Modules */}
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {[
                        { label: "Attendance", icon: CalendarCheck },
                        { label: "Fee Ledgers", icon: Wallet },
                        { label: "NEB Results", icon: GraduationCap },
                        { label: "Homework", icon: BookOpen },
                        { label: "Notices", icon: Bell },
                        { label: "Portal", icon: Users },
                      ].map((tile) => {
                        const TileIcon = tile.icon;
                        return (
                          <div
                            key={tile.label}
                            className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-[#F8FAFC] py-2.5 text-center"
                          >
                            <TileIcon className="h-4 w-4 text-[#2563EB]" />
                            <span className="mt-1 text-[9px] font-semibold text-slate-700">
                              {tile.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Upcoming Class Mini-Row */}
                    <div className="mt-3 rounded-xl border border-slate-200/80 bg-white px-3 py-2">
                      <div className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        UPCOMING CLASS
                      </div>
                      <div className="mt-0.5 flex items-center justify-between text-[10.5px]">
                        <span className="font-bold text-[#0A192F]">Mathematics · 10:15 AM</span>
                        <span className="font-semibold text-[#2563EB]">Room 204</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right 3 Columns: Floating Interactive Feature Chips Around the Student (Face Stays 100% Clear!) */}
              <div className="relative hidden h-[440px] lg:col-span-3 lg:block">
                {/* Top Right Floating Card: NEB Results */}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.25 },
                    x: { duration: 0.5, delay: 0.25 },
                    y: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="absolute right-0 top-2 rounded-2xl border border-white/50 bg-white/92 px-3.5 py-2.5 text-[#0A192F] shadow-xl backdrop-blur-md"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0A192F] text-[#38BDF8]">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[11px] font-bold leading-tight">NEB Marksheets</div>
                      <div className="text-[9.5px] font-medium text-[#2563EB]">
                        GPA 3.85 · Published
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Bottom Left Floating Card: Homework & Notes */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: [0, 6, 0] }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.35 },
                    y: { duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 },
                  }}
                  className="absolute -left-4 bottom-24 rounded-2xl border border-white/50 bg-white/92 px-3.5 py-2.5 text-[#0A192F] shadow-xl backdrop-blur-md"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[11px] font-bold leading-tight">
                        Homework &amp; Notes
                      </div>
                      <div className="text-[9.5px] text-slate-500">2 tasks due tomorrow</div>
                    </div>
                  </div>
                </motion.div>

                {/* Bottom Right Floating Card: Fee Receipt */}
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.45 },
                    x: { duration: 0.5, delay: 0.45 },
                    y: { duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
                  }}
                  className="absolute bottom-2 right-0 rounded-2xl border border-white/50 bg-white/95 px-3.5 py-2.5 text-[#0A192F] shadow-xl backdrop-blur-md"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
                      <Wallet className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-[11px] font-bold leading-tight">Fee Receipt Paid</div>
                      <div className="text-[9.5px] font-medium text-emerald-600">
                        Receipt #204 ✓
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Lower sections slide smoothly up and cover the pinned Hero */}
      <div
        data-header-theme="light"
        className="relative z-10 bg-white shadow-[0_-24px_60px_-15px_rgba(7,18,34,0.45)] dark:bg-[#05070C]"
      >
        {/* 2. WHY ZETABYTES — Refined Premium Two-Column Split */}
        <section className="relative flex items-center overflow-hidden border-b border-[#E5E7EB]/80 bg-white py-20 dark:border-white/10 dark:bg-[#05070C] sm:py-24 lg:min-h-[88vh] lg:py-28">
          {/* Blended Nepal Himalayan Peak & Sunlit School Building Background */}
          <img
            src="/why-zetabytes-bg.jpg"
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right-bottom dark:opacity-15"
          />
          {/* Mobile/Tablet Soft White Veil for Text Clarity + Smooth Left Edge Fade */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/95 via-white/85 to-white/45 dark:from-[#05070C]/95 dark:via-[#05070C]/85 dark:to-[#05070C]/75 lg:bg-gradient-to-r lg:from-white lg:via-white/35 lg:to-transparent"
            aria-hidden
          />

          {/* Subtle Bottom-Left Dot Grid Accent */}
          <div
            className="pointer-events-none absolute bottom-8 left-6 hidden h-20 w-24 opacity-45 sm:block"
            style={{
              backgroundImage: "radial-gradient(rgba(37, 99, 235, 0.28) 1.5px, transparent 1.5px)",
              backgroundSize: "12px 12px",
            }}
            aria-hidden
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Left Column: Heading, Copy & Electric-Blue CTA */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA]">
                  WHY ZETABYTES
                </div>
                <h2 className="mt-4 font-heading text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#101828] dark:text-white sm:text-4xl lg:text-[48px]">
                  Technology designed around the way{" "}
                  <span className="relative inline-block text-[#2563EB] dark:text-[#60A5FA]">
                    schools
                    <svg
                      viewBox="0 0 180 14"
                      fill="none"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-1 left-0 h-[9px] w-full"
                      aria-hidden
                    >
                      <defs>
                        <linearGradient id="schoolsUnderline" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#2563EB" />
                          <stop offset="100%" stopColor="#22D3EE" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M3 10 Q 90 2, 177 8"
                        stroke="url(#schoolsUnderline)"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  work.
                </h2>
                <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#64748B] dark:text-slate-300 sm:text-base">
                  We combine{" "}
                  <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    locally relevant product design
                  </span>{" "}
                  with{" "}
                  <strong className="font-semibold text-[#101828] dark:text-white">
                    modern software engineering
                  </strong>{" "}
                  to support the evolving needs of{" "}
                  <strong className="font-semibold text-[#101828] dark:text-white">
                    educational institutions in Nepal
                  </strong>
                  .
                </p>
                <Link
                  to="/about-us"
                  className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(37,99,235,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_18px_32px_-12px_rgba(37,99,235,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 active:scale-[0.98]"
                >
                  Discover our story
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              {/* Right Column: Three White Elevated Feature Cards (Keeping Far-Right School Visible) */}
              <div className="space-y-4 sm:space-y-5 lg:col-span-6 lg:w-full lg:max-w-[530px]">
                {DNA_PILLARS.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.article
                      key={item.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: i * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group flex min-h-[120px] items-start gap-4 rounded-2xl border border-[#E5E7EB]/90 bg-white/92 p-5 shadow-[0_10px_30px_-16px_rgba(16,24,40,0.12),0_2px_6px_-2px_rgba(16,24,40,0.05)] backdrop-blur-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#2563EB]/35 hover:bg-white hover:shadow-[0_20px_42px_-18px_rgba(16,24,40,0.18),0_6px_16px_-8px_rgba(37,99,235,0.2)] dark:border-white/12 dark:bg-[#101622]/95 sm:items-center sm:gap-5 sm:p-6"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB] ring-1 ring-[#2563EB]/12 transition-all duration-200 group-hover:bg-[#2563EB] group-hover:text-white group-hover:shadow-[0_8px_18px_-6px_rgba(37,99,235,0.55)] dark:bg-[#2563EB]/15 dark:text-[#60A5FA] dark:group-hover:bg-[#2563EB] dark:group-hover:text-white sm:h-14 sm:w-14">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-base font-bold tracking-tight text-[#101828] dark:text-white sm:text-[17px]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#64748B] dark:text-slate-300 sm:text-[14.5px]">
                          {item.body}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. TRUSTED BY + KEY METRICS STRIP — Compact Light Frosted Glassmorphism */}
        <section
          id="trusted-by"
          data-header-theme="light"
          className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-[#F4F7FC] via-[#F8FAFE] to-[#F2F6FC] dark:border-white/10 dark:from-[#070B13] dark:via-[#090E18] dark:to-[#060911]"
        >
          {/* Subtle Pastel Ambient Orbs for Frosted Glass Refraction */}
          <div
            className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 72%)",
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-20 top-1/3 h-80 w-80 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(56,189,248,0.16) 0%, transparent 72%)",
            }}
            aria-hidden
          />

          <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((st, idx) => {
                const Icon = resolveStatIcon(st.label, idx);
                return (
                  <Reveal key={st.label} delay={idx * 0.04}>
                    <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/90 bg-white/65 p-6 shadow-[0_12px_32px_-16px_rgba(10,25,47,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl ring-1 ring-[#2563EB]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/80 hover:ring-[#2563EB]/25 hover:shadow-[0_20px_40px_-18px_rgba(37,99,235,0.18)] dark:border-white/15 dark:bg-[#101622]/85 dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.65)] dark:ring-white/10 dark:hover:bg-[#151D2D] dark:hover:ring-[#60A5FA]/35">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-heading text-3xl font-extrabold tracking-tight text-[#0A192F] tabular-nums dark:text-white sm:text-[36px]">
                          {typeof st.value === "number" ? (
                            <AnimatedNumber
                              value={st.value}
                              suffix={st.suffix ?? ""}
                              decimals={st.decimals ?? 0}
                            />
                          ) : (
                            <>
                              {st.value}
                              {st.suffix ?? ""}
                            </>
                          )}
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/80 bg-[#2563EB]/10 text-[#2563EB] transition-colors duration-200 group-hover:bg-[#2563EB]/15 dark:border-white/10 dark:bg-[#2563EB]/20 dark:text-[#38BDF8]">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                      </div>
                      <div>
                        <div className="mt-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#38BDF8]">
                          {st.label}
                        </div>
                        <div className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                          {st.sub}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-10 border-t border-slate-200/70 pt-8 dark:border-white/10">
              <div className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                TRUSTED BY INSTITUTIONS ACROSS NEPAL
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
                {clients.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center gap-2.5 rounded-full border border-white/90 bg-white/65 px-4 py-2 text-xs font-semibold text-[#0A192F] shadow-[0_8px_22px_-12px_rgba(10,25,47,0.14),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-lg ring-1 ring-slate-900/5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85 hover:ring-[#2563EB]/25 dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-100 dark:shadow-none dark:ring-0 dark:hover:bg-white/[0.1]"
                  >
                    {c.logo_url ? (
                      <img
                        src={c.logo_url}
                        alt={c.name}
                        className="h-5 w-5 rounded object-contain"
                      />
                    ) : (
                      <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
                    )}
                    <span>{c.name}</span>
                    {c.city && (
                      <span className="text-[11px] font-normal text-slate-400">· {c.city}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. MODULE-WISE PRODUCT SHOWCASE (Solar System + Sticky Laptop Story + Highlights Grid) */}
        <CoreModulesShowcase />

        {/* 4.5 BUILT FOR EVERY ROLE IN YOUR SCHOOL + 3-STEP SWITCH WITHOUT DISRUPTION */}
        <section className="border-b border-slate-200/70 bg-white py-24 dark:border-white/10 dark:bg-[#05070C]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#38BDF8]">
                BUILT FOR EVERY ROLE
              </div>
              <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#0B1324] dark:text-white sm:text-4xl">
                One platform—tailored for everyone in your school.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                <span className="font-semibold text-[#2563EB] dark:text-[#38BDF8]">
                  Shaurya Software
                </span>{" "}
                gives{" "}
                <strong className="font-semibold text-[#0B1324] dark:text-white">
                  principals, accountants, teachers, and parents
                </strong>{" "}
                their own clean workspace—all synced in real time.
              </p>
            </Reveal>

            {/* Interactive Role Selector Tabs */}
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {SCHOOL_ROLES.map((role, idx) => {
                const RoleIcon = role.icon;
                const isActive = activeRoleIdx === idx;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setActiveRoleIdx(idx)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? "border-[#0A192F] bg-[#0A192F] text-white shadow-xs dark:border-[#2563EB] dark:bg-[#2563EB]"
                        : "border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#2563EB]/50 hover:bg-white hover:text-[#0A192F] dark:border-white/10 dark:bg-[#101622] dark:text-slate-200 dark:hover:border-[#38BDF8]/40 dark:hover:text-white"
                    }`}
                  >
                    <RoleIcon
                      className={`h-4 w-4 ${isActive ? "text-[#38BDF8] dark:text-white" : "text-[#2563EB] dark:text-[#38BDF8]"}`}
                    />
                    {role.label}
                  </button>
                );
              })}
            </div>

            {/* Active Role Detail Card */}
            <div className="mt-8">
              <AnimatePresence mode="wait">
                {(() => {
                  const role = SCHOOL_ROLES[activeRoleIdx];
                  const RoleIcon = role.icon;
                  return (
                    <motion.div
                      key={role.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="grid items-center gap-8 rounded-3xl border border-slate-200/80 bg-[#F6F8FB] p-7 dark:border-white/10 dark:bg-[#090D16] sm:p-10 lg:grid-cols-12"
                    >
                      <div className="lg:col-span-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#0A192F] dark:border-white/15 dark:bg-[#101622] dark:text-slate-100">
                          <RoleIcon className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" />
                          {role.label}
                        </div>
                        <h3 className="mt-4 font-heading text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#0B1324] dark:text-white sm:text-3xl">
                          {role.headline}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                          {role.summary}
                        </p>
                        <button
                          type="button"
                          onClick={() => openTrial({ productSlug: "zean-school" })}
                          className="group mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-[#0A192F] px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-all hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#38BDF8] dark:hover:text-[#060D1A]"
                        >
                          Book a live demo
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
                        {role.bullets.map((pt) => (
                          <div
                            key={pt}
                            className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white p-4 text-xs font-semibold leading-relaxed text-slate-700 shadow-2xs dark:border-white/10 dark:bg-[#101622] dark:text-slate-200 sm:text-[13px]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>

            {/* Compact 3-Step Smooth Migration Strip */}
            <div className="mt-14 rounded-3xl border border-slate-200/80 bg-[#0A192F] p-7 text-white dark:border-white/10 sm:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    SWITCH WITHOUT DISRUPTION
                  </div>
                  <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl">
                    Move from Excel &amp; registers in 3 simple steps.
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => openTrial({ productSlug: "zean-school" })}
                  className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full bg-white px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#0A192F] transition hover:bg-[#38BDF8] hover:text-[#070D19] sm:self-auto"
                >
                  Schedule onboarding <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-7 grid gap-6 md:grid-cols-3">
                {MIGRATION_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                  >
                    <div className="font-mono text-xs font-bold tracking-[0.18em] text-[#38BDF8]">
                      STEP {item.step}
                    </div>
                    <h4 className="mt-2.5 font-heading text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300/85 sm:text-[13px]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. CLIENT PROOF — Continuous Horizontal Marquee (Pauses on Hover) */}
        <section className="flex min-h-[72vh] flex-col justify-center overflow-hidden border-b border-slate-200/70 bg-[#F8FAFC] py-24 dark:border-white/10 dark:bg-[#090D16]">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#38BDF8]">
                CLIENT VOICES
              </div>
              <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#0B1324] dark:text-white sm:text-4xl">
                Trusted by teams across Nepal.
              </h2>
            </Reveal>
          </div>

          <div className="marquee-container relative mt-12 w-full overflow-hidden py-3">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 gap-6 pr-6" aria-hidden={dup === 1}>
                  {(testimonials.length < 4
                    ? [...testimonials, ...testimonials]
                    : testimonials
                  ).map((t, idx) => (
                    <figure
                      key={`${dup}-${t.id}-${idx}`}
                      className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-md dark:border-white/10 dark:bg-[#101622] dark:hover:border-[#38BDF8]/40 sm:w-[390px]"
                    >
                      <blockquote className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                        “{t.quote}”
                      </blockquote>
                      <figcaption className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/10">
                        <div>
                          <div className="text-sm font-bold text-[#0B1324] dark:text-white">
                            {t.author_name}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-300">
                            {t.author_role}
                          </div>
                        </div>
                        <span
                          className="h-2 w-2 rounded-full bg-[#2563EB]/60 dark:bg-[#38BDF8]"
                          aria-hidden
                        />
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center text-sm font-medium text-brand">
            One Shaurya subscription. Connected school management experiences.
          </p>
        </section>

        {/* 6. FREQUENTLY ASKED QUESTIONS */}
        <section className="flex min-h-[85vh] items-center bg-white py-28 dark:bg-[#05070C]">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0A192F]/15 bg-[#0A192F]/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A192F] dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                <HelpCircle className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#38BDF8]" />
                Zetabytes Nepal FAQs
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#0B1324] dark:text-white sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Everything you need to know about partnering with our Kathmandu engineering team and
                deploying our platforms for your organization.
              </p>
            </Reveal>

            {/* 4 Quick-Fact Info Cards */}
            <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: MapPin, label: "LOCATION", value: "Kathmandu, Nepal" },
                { icon: Layers, label: "CORE FOCUS", value: "SaaS & Engineering" },
                { icon: Building2, label: "MODEL", value: "Products & Custom IT" },
                { icon: ShieldCheck, label: "BILLING & SUPPORT", value: "NPR · Local Team" },
              ].map((meta, idx) => {
                const MetaIcon = meta.icon;
                return (
                  <Reveal key={meta.label} delay={idx * 0.06} y={18}>
                    <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-4 text-center dark:border-white/10 dark:bg-[#101622]">
                      <MetaIcon className="mx-auto h-4 w-4 text-[#2563EB] dark:text-[#38BDF8]" />
                      <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        {meta.label}
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-[#0B1324] dark:text-white sm:text-[13px]">
                        {meta.value}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Individual Rounded FAQ Cards (Live from CMS) */}
            <div className="mx-auto mt-8 max-w-4xl space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <Reveal key={item.q} delay={idx * 0.05} y={18}>
                    <div
                      className={`rounded-xl border bg-white transition-colors dark:bg-[#101622] ${
                        isOpen
                          ? "border-slate-300 shadow-2xs dark:border-[#38BDF8]/40"
                          : "border-slate-200/80 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/20"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <span className="text-[15px] font-bold text-[#0B1324] dark:text-white">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#2563EB] dark:text-[#38BDF8]" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. FULL-BLEED TWO-TIER STATEMENT CTA (Architectural Petrol-Slate + Matte Ink) */}
        <section data-header-theme="dark" className="overflow-hidden">
          {/* Upper Matte Petrol-Slate Band */}
          <div
            className="relative px-4 py-24 text-center text-white sm:px-6 lg:px-8 lg:py-28"
            style={{
              background: "linear-gradient(160deg, #0A192F 0%, #0F223D 55%, #0B1A30 100%)",
            }}
          >
            <Reveal className="relative mx-auto max-w-3xl">
              <h2 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px]">
                {s?.cta_title || "Ready to take control of your"}{" "}
                <span className="text-[#38BDF8]">{s?.cta_emphasis || "operations?"}</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-200/85 sm:text-lg">
                {s?.cta_subtitle ||
                  "Talk directly with our Kathmandu engineering team and see how Zetabytes fits your workflow."}
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => openTrial()}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-xs font-bold uppercase tracking-[0.15em] text-[#0A192F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38BDF8] hover:text-[#070D19] active:scale-[0.98]"
                >
                  Get in touch
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <Link
                  to="/pricing"
                  className="inline-flex h-12 items-center rounded-full border border-white/25 bg-white/5 px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-[#38BDF8]/15 hover:text-[#38BDF8]"
                >
                  View NPR Pricing
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Lower Matte Ink Statement Band */}
          <div className="border-t border-white/10 bg-[#070D19] px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
            <Reveal>
              <div className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                Have an idea?{" "}
                <button
                  type="button"
                  onClick={() => openTrial()}
                  className="text-[#38BDF8] transition hover:text-[#38BDF8]"
                >
                  Let&apos;s build it.
                </button>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
