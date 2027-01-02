import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Bus,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Cloud,
  Fingerprint,
  Globe,
  GraduationCap,
  Headphones,
  Package,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Wallet,
  Wrench,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { useCmsBootstrap } from "@/lib/cms";
import { useTheme } from "@/lib/theme";

interface OrbitNode {
  id: string;
  label: string;
  shortLabel: string;
  targetSpotlight: string;
  icon: React.ComponentType<{ className?: string }>;
  angle: number;
}

const INNER_ORBIT: OrbitNode[] = [
  {
    id: "academic",
    label: "Academic & Student ERP",
    shortLabel: "Academics",
    targetSpotlight: "mod-academic",
    icon: GraduationCap,
    angle: 0,
  },
  {
    id: "finance",
    label: "Fees, Finance & NPR Billing",
    shortLabel: "Fees & Finance",
    targetSpotlight: "mod-finance",
    icon: Wallet,
    angle: 120,
  },
  {
    id: "attendance",
    label: "Daily Attendance & Biometrics",
    shortLabel: "Attendance",
    targetSpotlight: "mod-academic",
    icon: Fingerprint,
    angle: 240,
  },
];

const OUTER_ORBIT: OrbitNode[] = [
  {
    id: "exams",
    label: "Examinations & NEB GPA",
    shortLabel: "Exams & GPA",
    targetSpotlight: "mod-academic",
    icon: ClipboardList,
    angle: 18,
  },
  {
    id: "portals",
    label: "Student & Parent Portals",
    shortLabel: "Parent Portal",
    targetSpotlight: "mod-portals",
    icon: Smartphone,
    angle: 90,
  },
  {
    id: "notify",
    label: "Parent SMS & Alerts",
    shortLabel: "SMS Alerts",
    targetSpotlight: "mod-portals",
    icon: Bell,
    angle: 162,
  },
  {
    id: "inventory",
    label: "Staff, HR & Inventory",
    shortLabel: "Inventory",
    targetSpotlight: "mod-admin",
    icon: Package,
    angle: 234,
  },
  {
    id: "transport",
    label: "Transport & Operations",
    shortLabel: "Transport",
    targetSpotlight: "mod-admin",
    icon: Bus,
    angle: 306,
  },
];

const ALL_ORBIT_NODES = [...INNER_ORBIT, ...OUTER_ORBIT];

const CORE_PILLS = [
  { label: "Student & Enrollment Records", target: "mod-academic" },
  { label: "Daily Attendance & SMS Alerts", target: "mod-academic" },
  { label: "Examinations & NEB Marksheets", target: "mod-academic" },
  { label: "Fees, Finance & Ledgers", target: "mod-finance" },
  { label: "Staff, Roles & Permissions", target: "mod-admin" },
  { label: "Inventory & Procurement", target: "mod-admin" },
  { label: "Transport & Route Tracking", target: "mod-admin" },
  { label: "Branded Student/Parent Portal", target: "mod-portals" },
] as const;

interface SpotlightModule {
  id: string;
  tabLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  title: string;
  description: React.ReactNode;
  features: [string, string, string, string];
  ctaLabel: string;
  ctaKind: "product" | "pricing" | "portal";
  bgTint: string;
  darkBgTint: string;
  accentCircle: string;
  mockupKind: "academic" | "finance" | "admin" | "portals";
}

const SPOTLIGHT_MODULES: SpotlightModule[] = [
  {
    id: "mod-academic",
    tabLabel: "Academic ERP",
    icon: GraduationCap,
    badge: "Academic & Attendance Management",
    title: "Complete school & campus management",
    description: (
      <>
        Organize{" "}
        <strong className="font-semibold text-[#0B1324] dark:text-white">
          student profiles, admissions, classes, and sections
        </strong>
        , daily attendance with{" "}
        <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          instant Nepali/English parent SMS alerts
        </span>
        , and{" "}
        <strong className="font-semibold text-[#0B1324] dark:text-white">
          NEB-ready GPA marksheets
        </strong>{" "}
        from one unified cloud platform.
      </>
    ),
    features: [
      "Admissions & Profiles",
      "Daily Attendance & SMS",
      "NEB / GPA Marksheets",
      "Timetables & Routines",
    ],
    ctaLabel: "Explore Shaurya Software",
    ctaKind: "product",
    bgTint: "#F3F7FD",
    darkBgTint: "#070A12",
    accentCircle: "#0A192F",
    mockupKind: "academic",
  },
  {
    id: "mod-finance",
    tabLabel: "Fees & Finance",
    icon: Wallet,
    badge: "Fees, Finance & Accounting",
    title: "Automated fee collection & NPR accounting",
    description: (
      <>
        Configure class-wise fee structures, manage{" "}
        <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          fee collections, student ledgers, and accounting records
        </span>{" "}
        automatically, track{" "}
        <strong className="font-semibold text-[#0B1324] dark:text-white">
          student ledgers &amp; overdue dues
        </strong>
        , and export clean financial reports with full{" "}
        <strong className="font-semibold text-[#0B1324] dark:text-white">
          BS &amp; AD fiscal year support
        </strong>
        .
      </>
    ),
    features: [
      "Fee Structures & Dues",
      "BS & AD Fiscal Years",
      "Student Fee Ledgers",
      "Financial Reports",
    ],
    ctaLabel: "View NPR Pricing",
    ctaKind: "pricing",
    bgTint: "#F6F8FB",
    darkBgTint: "#090D17",
    accentCircle: "#1E3A5F",
    mockupKind: "finance",
  },
  {
    id: "mod-admin",
    tabLabel: "Admin & Inventory",
    icon: Package,
    badge: "Administration, Inventory & Transport",
    title: "Streamlined staff, stock & school operations",
    description: (
      <>
        Manage{" "}
        <strong className="font-semibold text-[#0B1324] dark:text-white">
          faculty records with role-based permissions
        </strong>
        , track{" "}
        <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          school inventory, purchasing, and vendor stocks
        </span>
        , and coordinate{" "}
        <strong className="font-semibold text-[#0B1324] dark:text-white">
          bus routes &amp; daily operations
        </strong>{" "}
        effortlessly.
      </>
    ),
    features: [
      "Role-Based Permissions",
      "Stock & Procurement",
      "Transport & Routes",
      "Document & ID Exports",
    ],
    ctaLabel: "Explore Shaurya Software",
    ctaKind: "product",
    bgTint: "#F5F8FC",
    darkBgTint: "#060911",
    accentCircle: "#2563EB",
    mockupKind: "admin",
  },
  {
    id: "mod-portals",
    tabLabel: "Parent Portal",
    icon: Smartphone,
    badge: "Branded Student & Parent Portal",
    title: "Real-time connection with parents & students",
    description: (
      <>
        Launch a{" "}
        <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          custom-branded web &amp; mobile portal
        </span>{" "}
        under your school&apos;s name—giving parents instant visibility into{" "}
        <strong className="font-semibold text-[#0B1324] dark:text-white">
          daily attendance, exam results, homework notices
        </strong>
        , and{" "}
        <strong className="font-semibold text-[#0B1324] dark:text-white">
          online fee receipts
        </strong>
        .
      </>
    ),
    features: [
      "School-Branded App",
      "Live Attendance Alerts",
      "Digital Result Cards",
      "Online Fee Receipts",
    ],
    ctaLabel: "Explore Student Portal",
    ctaKind: "portal",
    bgTint: "#F2F6FC",
    darkBgTint: "#080C15",
    accentCircle: "#2563EB",
    mockupKind: "portals",
  },
];

const PLATFORM_HIGHLIGHTS = [
  {
    icon: Wrench,
    title: "Built for Nepali Schools",
    body: "Designed specifically around Nepal's academic structures, NEB grading, and institutional workflows.",
  },
  {
    icon: Headphones,
    title: "Local Kathmandu Support",
    body: "Direct phone, WhatsApp, and on-site training from our engineering team in Nepali and English.",
  },
  {
    icon: TrendingUp,
    title: "Faster Fee Collections",
    body: "Automate fee invoices, parent reminders, and online receipts so zero dues slip through the cracks.",
  },
  {
    icon: Cloud,
    title: "No Server Required",
    body: "100% cloud-hosted with zero expensive local server hardware or manual backup headaches.",
  },
  {
    icon: Smartphone,
    title: "Student & Parent Portals",
    body: "Dedicated web and mobile portals for administrators, teachers, students, and parents.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Reliable",
    body: "Role-based access control, audit logs, encrypted daily backups, and 99.9% uptime SLA.",
  },
  {
    icon: Globe,
    title: "Local Integrations",
    body: "Native Nepali SMS gateways, biometric attendance hardware, and tailored institutional integrations.",
  },
  {
    icon: Calendar,
    title: "Dual Calendar (BS & AD)",
    body: "Full compatibility with both Nepali Bikram Sambat and English fiscal years and reporting.",
  },
] as const;

export function CoreModulesShowcase() {
  const { data: cms } = useCmsBootstrap();
  const { isDark } = useTheme();
  const [activeNode, setActiveNode] = useState<string>(INNER_ORBIT[0].id);
  const [activeSlide, setActiveSlide] = useState<number>(0);

  // Track which module step is centered in the viewport to drive the sticky laptop preview
  useEffect(() => {
    const elements = SPOTLIGHT_MODULES.map((m) => document.getElementById(m.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = SPOTLIGHT_MODULES.findIndex((m) => m.id === entry.target.id);
            if (idx >= 0) setActiveSlide(idx);
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToModule = (id: string) => {
    const idx = SPOTLIGHT_MODULES.findIndex((m) => m.id === id);
    if (idx >= 0) setActiveSlide(idx);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // Resolve Shaurya Software (or first published school/ERP product) live from CMS
  const shauryaProduct =
    cms?.products?.find(
      (p) =>
        p.slug.toLowerCase().includes("shaurya") ||
        p.name.toLowerCase().includes("shaurya") ||
        p.slug === "zean-school",
    ) ?? cms?.products?.[0];
  const portalProduct =
    cms?.products?.find(
      (p) => p.slug.includes("portal") || p.name.toLowerCase().includes("portal"),
    ) ?? shauryaProduct;

  const shauryaSlug = shauryaProduct?.slug ?? "zean-school";
  const portalSlug = portalProduct?.slug ?? shauryaSlug;

  // Look up optional CMS-uploaded module screenshot for each spotlight step
  const getSpotlightImage = (idx: number): string | null => {
    const mods = shauryaProduct?.modules ?? [];
    if (mods[idx]?.screenshot_url) return mods[idx].screenshot_url;
    return null;
  };

  const activeLabel = ALL_ORBIT_NODES.find((n) => n.id === activeNode)?.label ?? "Shaurya Software";
  const currentMod = SPOTLIGHT_MODULES[activeSlide];
  const currentImg = getSpotlightImage(activeSlide);

  return (
    <div>
      {/* PART 1: SOLAR SYSTEM ORBITAL MODULES ECOSYSTEM + CHECKLIST */}
      <section className="flex min-h-screen items-center border-b border-slate-200/70 bg-white py-20 dark:border-white/12 dark:bg-[#05070C]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            {/* Left: Large Solar System Orbital Ecosystem (Logo in Center, 2 Rotating Rings) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center lg:col-span-6"
            >
              <div className="orbit-system relative flex h-[360px] w-[360px] items-center justify-center sm:h-[460px] sm:w-[460px]">
                {/* Soft Radial Ambient Glow */}
                <div
                  className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#2563EB]/12 blur-3xl dark:bg-[#2563EB]/25 sm:h-72 sm:w-72"
                  aria-hidden
                />

                {/* Static Track Guides (3 crisp concentric rings like editorial orbital diagram) */}
                <div className="pointer-events-none absolute h-[180px] w-[180px] rounded-full border border-[#2563EB]/15 dark:border-[#38BDF8]/20 sm:h-[210px] sm:w-[210px]" />
                <div className="pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-dashed border-slate-300/85 dark:border-slate-700/70 sm:h-[296px] sm:w-[296px]" />
                <div className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-slate-200/90 dark:border-slate-700/60 sm:h-[420px] sm:w-[420px]" />

                {/* Inner Orbit Ring (Clockwise) */}
                <div className="orbit-ring-cw pointer-events-none absolute inset-0">
                  {INNER_ORBIT.map((node) => {
                    const Icon = node.icon;
                    const isActive = activeNode === node.id;
                    return (
                      <div
                        key={node.id}
                        className="absolute left-1/2 top-1/2"
                        style={{
                          transform: `rotate(${node.angle}deg) translateY(-130px) rotate(-${node.angle}deg)`,
                        }}
                      >
                        <div className="orbit-counter-ccw -translate-x-1/2 -translate-y-1/2">
                          <button
                            type="button"
                            onMouseEnter={() => setActiveNode(node.id)}
                            onClick={() => {
                              setActiveNode(node.id);
                              scrollToModule(node.targetSpotlight);
                            }}
                            title={node.label}
                            className={`pointer-events-auto group flex items-center gap-2 rounded-xl border px-3 py-2 shadow-sm transition-all duration-200 ${
                              isActive
                                ? "scale-105 border-[#2563EB] bg-[#0A192F] text-white shadow-md dark:border-[#38BDF8] dark:bg-[#2563EB]"
                                : "border-slate-200/90 bg-white text-[#0A192F] hover:border-[#2563EB] hover:bg-[#0A192F] hover:text-white dark:border-white/15 dark:bg-[#101622] dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:bg-[#2563EB]"
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive
                                  ? "text-[#38BDF8] dark:text-white"
                                  : "text-[#2563EB] group-hover:text-[#38BDF8] dark:text-[#38BDF8] dark:group-hover:text-white"
                              }`}
                            />
                            <span className="whitespace-nowrap text-[11px] font-semibold">
                              {node.shortLabel}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Outer Orbit Ring (Counter-Clockwise) */}
                <div className="orbit-ring-ccw pointer-events-none absolute inset-0">
                  {OUTER_ORBIT.map((node) => {
                    const Icon = node.icon;
                    const isActive = activeNode === node.id;
                    return (
                      <div
                        key={node.id}
                        className="absolute left-1/2 top-1/2"
                        style={{
                          transform: `rotate(${node.angle}deg) translateY(-202px) rotate(-${node.angle}deg)`,
                        }}
                      >
                        <div className="orbit-counter-cw -translate-x-1/2 -translate-y-1/2">
                          <button
                            type="button"
                            onMouseEnter={() => setActiveNode(node.id)}
                            onClick={() => {
                              setActiveNode(node.id);
                              scrollToModule(node.targetSpotlight);
                            }}
                            title={node.label}
                            className={`pointer-events-auto group flex items-center gap-2 rounded-xl border px-3 py-2 shadow-sm transition-all duration-200 ${
                              isActive
                                ? "scale-105 border-[#2563EB] bg-[#0A192F] text-white shadow-md dark:border-[#38BDF8] dark:bg-[#2563EB]"
                                : "border-slate-200/90 bg-white text-slate-700 hover:border-[#2563EB] hover:bg-[#0A192F] hover:text-white dark:border-white/15 dark:bg-[#101622] dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:bg-[#2563EB]"
                            }`}
                          >
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive
                                  ? "text-[#38BDF8] dark:text-white"
                                  : "text-[#2563EB] group-hover:text-[#38BDF8] dark:text-[#38BDF8] dark:group-hover:text-white"
                              }`}
                            />
                            <span className="whitespace-nowrap text-[11px] font-semibold">
                              {node.shortLabel}
                            </span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Center Sun: Larger Glowing Zetabytes Nepal Logo Core */}
                <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#2563EB]/25 bg-white shadow-[0_18px_50px_-10px_rgba(37,99,235,0.28)] dark:border-[#3B82F6]/45 dark:bg-[#0D1526] dark:shadow-[0_0_50px_-8px_rgba(37,99,235,0.55)] sm:h-32 sm:w-32">
                  <div className="absolute -inset-3 rounded-full border border-[#2563EB]/15 dark:border-[#38BDF8]/20" />
                  <img
                    src="/logo.png"
                    alt="Zetabytes Nepal"
                    className="h-11 w-auto object-contain dark:brightness-0 dark:invert sm:h-12"
                  />
                </div>
              </div>

              {/* Active Module Indicator Pill */}
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-1.5 text-[11px] font-medium text-slate-600 dark:border-white/15 dark:bg-[#101622] dark:text-slate-300">
                <span className="h-2 w-2 rounded-full bg-[#2563EB] dark:bg-[#38BDF8]" />
                <span>Click any module:</span>
                <strong className="font-semibold text-[#0A192F] dark:text-white">
                  {activeLabel}
                </strong>
              </div>
            </motion.div>

            {/* Right: Our Core Modules + Staggered Slide-In Feature Pills */}
            <div className="lg:col-span-6">
              <Reveal y={18}>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#38BDF8]">
                  PRODUCT ECOSYSTEM
                </div>
                <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#0B1324] dark:text-white sm:text-4xl">
                  Our Core Modules
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    Shaurya Software
                  </span>{" "}
                  brings{" "}
                  <strong className="font-semibold text-[#0B1324] dark:text-white">
                    daily school operations, NPR fee billing, parent SMS
                  </strong>
                  , and{" "}
                  <strong className="font-semibold text-[#0B1324] dark:text-white">
                    branded mobile portals
                  </strong>{" "}
                  together—deploy only what you need and scale anytime.
                </p>
              </Reveal>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {CORE_PILLS.map((pill, idx) => (
                  <motion.button
                    key={pill.label}
                    type="button"
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => scrollToModule(pill.target)}
                    className="group flex items-center gap-3 rounded-xl border border-slate-200/85 bg-[#F8FAFC] px-4 py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-white hover:shadow-xs dark:border-white/12 dark:bg-[#101622] dark:hover:border-[#38BDF8]/50 dark:hover:bg-[#132645]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0A192F] text-[#38BDF8] transition-colors group-hover:bg-[#2563EB] group-hover:text-white dark:bg-[#2563EB]/25">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-semibold text-slate-800 group-hover:text-[#0A192F] dark:text-slate-200 dark:group-hover:text-white">
                      {pill.label}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 2: STICKY LAPTOP RIGHT + SCROLLING MODULE STORY LEFT (Vercel / Apple Style) */}
      <section
        id="module-spotlight"
        className="relative z-0 border-b border-slate-200/70 transition-colors duration-700 dark:border-white/12"
        style={{ backgroundColor: isDark ? currentMod.darkBgTint : currentMod.bgTint }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Vertical Scrolling Module Story */}
            <div className="divide-y divide-slate-200/70 dark:divide-white/10 lg:col-span-6 lg:divide-y-0 lg:pb-[100vh]">
              {SPOTLIGHT_MODULES.map((mod, idx) => {
                const isActive = activeSlide === idx;
                const isLast = idx === SPOTLIGHT_MODULES.length - 1;
                const uploadedImg = getSpotlightImage(idx);
                const targetSlug = mod.ctaKind === "portal" ? portalSlug : shauryaSlug;

                return (
                  <div
                    key={mod.id}
                    id={mod.id}
                    onClick={() => setActiveSlide(idx)}
                    className={`flex flex-col justify-center py-16 transition-opacity duration-500 lg:min-h-screen lg:py-24 ${
                      isLast ? "lg:sticky lg:top-0" : ""
                    } ${isActive ? "opacity-100" : "lg:opacity-30 lg:hover:opacity-65"}`}
                  >
                    <div className="relative">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#0A192F] shadow-2xs dark:border-white/15 dark:bg-[#101622] dark:text-slate-100">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: isDark ? "#38BDF8" : mod.accentCircle }}
                          />
                          {mod.badge}
                        </span>
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          0{idx + 1} / 0{SPOTLIGHT_MODULES.length}
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[#0B1324] dark:text-white sm:text-4xl">
                        {mod.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                        {mod.description}
                      </p>

                      {/* Mobile Inline Laptop Preview */}
                      <div className="mt-8 lg:hidden">
                        <LaptopModuleFrame
                          title={mod.badge}
                          accentColor={mod.accentCircle}
                          imageUrl={uploadedImg}
                          kind={mod.mockupKind}
                        />
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-2.5">
                        {mod.features.map((feat) => (
                          <div
                            key={feat}
                            className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:border-white/12 dark:bg-[#101622] dark:text-slate-200"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#38BDF8]" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-7">
                        {mod.ctaKind === "pricing" ? (
                          <Link
                            to="/pricing"
                            className="group inline-flex h-11 items-center gap-2 rounded-lg bg-[#0A192F] px-6 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#38BDF8] dark:hover:text-[#060D1A]"
                          >
                            {mod.ctaLabel}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
                        ) : (
                          <Link
                            to="/products/$slug"
                            params={{ slug: targetSlug }}
                            className="group inline-flex h-11 items-center gap-2 rounded-lg bg-[#0A192F] px-6 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#38BDF8] dark:hover:text-[#060D1A]"
                          >
                            {mod.ctaLabel}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Sticky Stationary Laptop — Only Screen Content Changes */}
            <div className="hidden lg:sticky lg:top-0 lg:col-span-6 lg:flex lg:h-screen lg:flex-col lg:justify-center">
              <div className="w-full">
                <LaptopModuleFrame
                  title={currentMod.badge}
                  accentColor={currentMod.accentCircle}
                  imageUrl={currentImg}
                  kind={currentMod.mockupKind}
                  animateScreen
                />

                {/* Subtle Step Indicator Dots Below Pinned Laptop */}
                <div className="mt-7 flex items-center justify-center gap-2">
                  {SPOTLIGHT_MODULES.map((mod, idx) => {
                    const isCurrent = activeSlide === idx;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => scrollToModule(mod.id)}
                        title={mod.badge}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isCurrent
                            ? "w-8 bg-[#0A192F] dark:bg-[#38BDF8]"
                            : "w-2 bg-slate-300 hover:bg-[#2563EB] dark:bg-slate-600 dark:hover:bg-[#38BDF8]"
                        }`}
                        aria-label={`Jump to ${mod.badge}`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 3: PLATFORM HIGHLIGHTS 8-CARD GRID — Slides Up & Covers Module 04 Like a Curtain */}
      <section className="relative z-20 flex min-h-screen items-center border-b border-slate-200/70 bg-white py-20 shadow-[0_-24px_60px_-15px_rgba(14,38,43,0.14)] dark:border-white/12 dark:bg-[#05070C] dark:shadow-[0_-24px_60px_-15px_rgba(0,0,0,0.65)] lg:-mt-[100vh]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/70 bg-[#F5F8FC] p-6 dark:border-white/12 dark:bg-[#090D16] sm:p-10 lg:p-12">
            <Reveal className="mx-auto max-w-2xl text-center" y={18}>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#38BDF8]">
                BUILT FOR EVERYDAY RELIABILITY
              </div>
              <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#0B1324] dark:text-white sm:text-4xl">
                Everything your organization needs in one suite
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PLATFORM_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, scale: 0.9, y: 16 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 24,
                      delay: idx * 0.05,
                    }}
                  >
                    <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-md dark:border-white/12 dark:bg-[#101622] dark:hover:border-[#38BDF8]/40">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A192F]/8 text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-[#38BDF8]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-heading text-[15px] font-bold text-[#0B1324] dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[13px]">
                        {item.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* Sleek Laptop Device Frame with CMS Screenshot or Live Domain Preview */
function LaptopModuleFrame({
  title,
  accentColor,
  imageUrl,
  kind,
  animateScreen = false,
}: {
  title: string;
  accentColor: string;
  imageUrl: string | null;
  kind: SpotlightModule["mockupKind"];
  animateScreen?: boolean;
}) {
  const screenKey = `${kind}-${imageUrl ?? "builtin"}`;

  return (
    <div className="relative mx-auto max-w-[540px] px-2 py-4">
      {/* Subtle Architectural Accent Disc */}
      <div
        className="pointer-events-none absolute -bottom-2 -left-1 h-28 w-28 rounded-full opacity-20 blur-xs transition-colors duration-500 sm:h-36 sm:w-36"
        style={{ backgroundColor: accentColor }}
        aria-hidden
      />

      {/* Laptop Lid (Stays Rock-Solid Stationary) */}
      <div className="relative overflow-hidden rounded-t-2xl border-[6px] border-[#0E1722] bg-white shadow-[0_24px_60px_-20px_rgba(14,23,34,0.32)]">
        {/* Top Browser Chrome */}
        <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50 px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
          </div>
          <span className="truncate font-mono text-[10px] text-slate-500">{title}</span>
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
        </div>

        {/* Screen Content — Smoothly Transitions Inside Fixed Bezel */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
          {animateScreen ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={screenKey}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full"
              >
                {imageUrl ? (
                  <img src={imageUrl} alt={title} className="h-full w-full object-cover" />
                ) : (
                  <BuiltInScreenPreview kind={kind} />
                )}
              </motion.div>
            </AnimatePresence>
          ) : imageUrl ? (
            <img src={imageUrl} alt={title} className="h-full w-full object-cover" />
          ) : (
            <BuiltInScreenPreview kind={kind} />
          )}
        </div>
      </div>

      {/* Laptop Base Lip */}
      <div className="relative mx-auto h-3 w-[104%] -translate-x-[2%] rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400 shadow-md">
        <div className="mx-auto h-1 w-16 rounded-b-full bg-slate-500/60" />
      </div>
    </div>
  );
}

function BuiltInScreenPreview({ kind }: { kind: SpotlightModule["mockupKind"] }) {
  if (kind === "admin") {
    return (
      <div className="flex h-full flex-col justify-between p-4 text-left">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "Active Staff", val: "64", delta: "98% present" },
            { label: "School Buses", val: "12", delta: "All routes live" },
            { label: "Inventory", val: "418", delta: "3 low stock" },
          ].map((c) => (
            <div key={c.label} className="rounded-lg border border-slate-200/80 bg-[#F8FAFC] p-2.5">
              <div className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                {c.label}
              </div>
              <div className="mt-1 font-heading text-lg font-extrabold text-[#0B1324]">{c.val}</div>
              <div className="text-[9.5px] font-medium text-[#2563EB]">{c.delta}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex-1 overflow-hidden rounded-lg border border-slate-200/80">
          <div className="grid grid-cols-4 bg-slate-50 px-3 py-1.5 text-[9.5px] font-semibold uppercase text-slate-400">
            <span>Module</span>
            <span>Owner</span>
            <span>Scope</span>
            <span>Status</span>
          </div>
          {[
            ["Staff & HR", "Principal", "64 Faculty", "Synced"],
            ["Transport", "Ops Desk", "12 Routes", "On Time"],
            ["Inventory", "Store Admin", "Labs & Books", "Audited"],
          ].map(([modName, owner, scope, status]) => (
            <div
              key={modName}
              className="grid grid-cols-4 border-t border-slate-100 px-3 py-2 text-[11px] text-slate-700"
            >
              <span className="font-semibold text-[#0B1324]">{modName}</span>
              <span>{owner}</span>
              <span className="text-slate-500">{scope}</span>
              <span className="font-semibold text-emerald-600">{status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "academic") {
    return (
      <div className="flex h-full flex-col justify-between p-4 text-left">
        <div className="flex items-center justify-between rounded-lg bg-[#0A192F] px-3.5 py-2.5 text-white">
          <div>
            <div className="text-[9px] uppercase tracking-wider text-[#38BDF8]">
              TERM 2 · GRADE 10-A
            </div>
            <div className="text-xs font-bold">Daily Attendance &amp; Parent SMS</div>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#38BDF8]">
            96.4% Present
          </span>
        </div>
        <div className="my-3 grid flex-1 grid-cols-2 content-center gap-2.5">
          {[
            { name: "Aarav Shrestha", detail: "GPA 3.85 · Roll 12", tag: "Present ✓" },
            { name: "Nisha Basnet", detail: "GPA 3.72 · Roll 04", tag: "Present ✓" },
            { name: "Kabir Lama", detail: "Bus #04 · Roll 21", tag: "SMS Sent" },
            { name: "Sita Gurung", detail: "Fee Paid · Roll 08", tag: "Present ✓" },
          ].map((st) => (
            <div
              key={st.name}
              className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-[#F8FAFC] px-3 py-3"
            >
              <div>
                <div className="text-[11px] font-bold text-[#0B1324]">{st.name}</div>
                <div className="text-[9.5px] text-slate-500">{st.detail}</div>
              </div>
              <span className="text-[10px] font-semibold text-[#2563EB]">{st.tag}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-500">
          <span>Parent SMS Alerts Delivered: 48 / 48</span>
          <span className="font-semibold text-[#2563EB]">NEB Marksheets Ready ✓</span>
        </div>
      </div>
    );
  }

  if (kind === "finance") {
    return (
      <div className="flex h-full flex-col justify-between p-4 text-left">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[9.5px] font-semibold uppercase tracking-wider text-slate-400">
              FY 2082/83 (BS) · NPR REVENUE
            </div>
            <div className="font-heading text-xl font-extrabold text-[#0B1324]">NPR 8,42,500</div>
          </div>
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
            <BarChart3 className="h-3 w-3" /> +18.4% MoM
          </div>
        </div>
        {/* Clean Mini Bar Chart */}
        <div className="my-3 flex flex-1 items-end gap-2 rounded-lg border border-slate-200/80 bg-[#F8FAFC] px-4 pb-3 pt-4">
          {[42, 58, 51, 68, 74, 86, 94].map((h, i) => (
            <div key={i} className="flex flex-1 items-end justify-center">
              <div
                className="w-full rounded-t-md"
                style={{
                  height: `${Math.round(h * 0.95)}px`,
                  backgroundColor: i === 6 ? "#2563EB" : "#0A192F",
                  opacity: i === 6 ? 1 : 0.25 + i * 0.1,
                }}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-500">
          <span>Student Ledgers · BS &amp; AD Accounting</span>
          <span className="font-semibold text-[#2563EB]">VAT Invoices Ready ✓</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between bg-[#F6F8FB] p-4 text-left">
      <div className="flex items-center justify-between rounded-lg bg-[#0A192F] px-3.5 py-2.5 text-white">
        <div>
          <div className="text-[9px] uppercase tracking-wider text-[#38BDF8]">
            SHAURYA SCHOOL PORTAL
          </div>
          <div className="text-xs font-bold">Student &amp; Parent Self-Service</div>
        </div>
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#38BDF8]">
          OTP Verified
        </span>
      </div>
      <div className="my-3 grid flex-1 grid-cols-2 items-stretch gap-3">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <div>
            <div className="text-[9px] font-semibold uppercase tracking-wider text-[#2563EB]">
              STUDENT PORTAL
            </div>
            <div className="mt-1 text-xs font-bold text-[#0B1324]">Results &amp; Homework</div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-lg bg-[#0A192F] px-3 py-2 text-white">
            <span className="text-[10px]">Term 2 · GPA 3.85</span>
            <span className="font-mono text-[10px] text-[#38BDF8]">PDF ✓</span>
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <div>
            <div className="text-[9px] font-semibold uppercase tracking-wider text-[#2563EB]">
              PARENT PORTAL
            </div>
            <div className="mt-1 text-xs font-bold text-[#0B1324]">Live Updates</div>
          </div>
          <div className="mt-3 space-y-1.5 text-[10px] text-slate-600">
            <div className="flex justify-between">
              <span>Attendance</span>
              <span className="font-semibold text-emerald-600">96.4%</span>
            </div>
            <div className="flex justify-between">
              <span>Term Fee</span>
              <span className="font-semibold text-emerald-600">Paid ✓</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-slate-200/70 pt-2 text-[10px] text-slate-500">
        <span>Branded Web &amp; Mobile Apps</span>
        <span className="font-semibold text-[#2563EB]">Digital Fee Receipts ✓</span>
      </div>
    </div>
  );
}
