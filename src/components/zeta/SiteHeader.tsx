import { useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { Logo } from "./Logo";
import type { ProductSlug } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { useTrial } from "@/lib/trial-context";

type MenuKey = "solutions" | "company";
type SolutionVertical = "fitness" | "education";

const SOLUTIONS_DATA: Record<
  SolutionVertical,
  {
    tabTitle: string;
    tabSub: string;
    heading: string;
    seeAllSlug: ProductSlug;
    items: { title: string; desc: string; slug: ProductSlug }[];
  }
> = {
  fitness: {
    tabTitle: "Fitness & Wellness",
    tabSub: "For gym owners, clubs & studio operators",
    heading: "Gym & Club Operations",
    seeAllSlug: "zean-fitness",
    items: [
      {
        title: "Biometric & QR Gates",
        desc: "ZKTeco fingerprint, RFID & QR turnstiles synced with active plans.",
        slug: "zean-fitness",
      },
      {
        title: "Automated Renewals",
        desc: "eSewa, Khalti & WhatsApp nudges that recover dues automatically.",
        slug: "zean-fitness",
      },
      {
        title: "Zean Member App",
        desc: "Digital entry pass, live class bookings & workout streak tracking.",
        slug: "zean-member-app",
      },
    ],
  },
  education: {
    tabTitle: "Schools & Education",
    tabSub: "For principals, administrators & colleges",
    heading: "School & Campus ERP",
    seeAllSlug: "zean-school",
    items: [
      {
        title: "Attendance & Parent SMS",
        desc: "Morning roll-calls with instant Nepali/English SMS absence alerts.",
        slug: "zean-school",
      },
      {
        title: "NEB & GPA Marksheets",
        desc: "Custom grading schemes and print-ready report cards in minutes.",
        slug: "zean-school",
      },
      {
        title: "Student & Parent Portal",
        desc: "Branded web + mobile portal for homework, routines & fee receipts.",
        slug: "student-portal",
      },
    ],
  },
};

const COMPANY_LINKS = [
  {
    title: "About Us",
    desc: "Our Kathmandu story, engineering team, and how we work with clients.",
    to: "/about-us",
  },
  {
    title: "NPR Pricing",
    desc: "Transparent monthly and annual local plans with zero hidden USD fees.",
    to: "/pricing",
  },
  {
    title: "Contact Office",
    desc: "Visit Chabahil-07, Kathmandu or start an instant WhatsApp chat.",
    to: "/contact",
  },
  {
    title: "CMS Admin Portal",
    desc: "Sign in to manage leads, live pricing, products, and site content.",
    to: "/admin",
  },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [activeVertical, setActiveVertical] = useState<SolutionVertical>("fitness");
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const closeTimer = useRef<number | null>(null);

  const { openTrial } = useTrial();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { data: cms } = useCmsBootstrap();

  const announcement = cms?.settings?.announcement_bar;

  const openMenu = (key: MenuKey) => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setActiveMenu(key);
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 130);
  };

  const closeImmediately = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setActiveMenu(null);
  };

  const currentSolution = SOLUTIONS_DATA[activeVertical];

  return (
    <div className="sticky top-0 z-50">
      {/* Optional Live CMS Top Announcement Bar */}
      {announcement && (
        <div className="bg-[#0D0E12] px-4 py-2 text-center text-xs text-white/90">
          <span>{announcement}</span>
        </div>
      )}

      <header
        className="relative border-b border-slate-200/80 bg-white/95 backdrop-blur-md"
        onMouseLeave={scheduleClose}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Official Logo */}
          <Logo />

          {/* Center Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <Link
              to="/"
              onMouseEnter={closeImmediately}
              className={`rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${pathname === "/"
                  ? "text-[#3D3AE5]"
                  : "text-slate-700 hover:text-[#3D3AE5]"
                }`}
            >
              Home
            </Link>

            {/* Direct click to All Products (no hover dropdown) */}
            <Link
              to="/products"
              onMouseEnter={closeImmediately}
              className={`rounded-lg px-4 py-2 text-[14px] font-medium transition-colors ${pathname.startsWith("/products")
                  ? "bg-[#3D3AE5] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#3D3AE5]"
                }`}
            >
              Our Products
            </Link>

            {/* Solutions Mega-Menu Trigger */}
            <button
              type="button"
              onMouseEnter={() => openMenu("solutions")}
              onClick={() => (activeMenu === "solutions" ? closeImmediately() : openMenu("solutions"))}
              aria-expanded={activeMenu === "solutions"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${activeMenu === "solutions"
                  ? "text-[#3D3AE5]"
                  : "text-slate-700 hover:text-[#3D3AE5]"
                }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${activeMenu === "solutions" ? "rotate-180 text-[#3D3AE5]" : "text-slate-400"
                  }`}
              />
            </button>

            <Link
              to="/pricing"
              onMouseEnter={closeImmediately}
              className={`rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${pathname.startsWith("/pricing")
                  ? "text-[#3D3AE5]"
                  : "text-slate-700 hover:text-[#3D3AE5]"
                }`}
            >
              Pricing
            </Link>

            {/* Company Mega-Menu Trigger */}
            <button
              type="button"
              onMouseEnter={() => openMenu("company")}
              onClick={() => (activeMenu === "company" ? closeImmediately() : openMenu("company"))}
              aria-expanded={activeMenu === "company"}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${activeMenu === "company" ||
                  pathname.startsWith("/about-us") ||
                  pathname.startsWith("/contact")
                  ? "text-[#3D3AE5]"
                  : "text-slate-700 hover:text-[#3D3AE5]"
                }`}
            >
              <span>Company</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${activeMenu === "company" ? "rotate-180 text-[#3D3AE5]" : "text-slate-400"
                  }`}
              />
            </button>
          </nav>

          {/* Right CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-[13.5px] font-medium text-slate-600 hover:text-slate-900"
            >
              <Link to="/admin">CMS Login</Link>
            </Button>
            <Button
              size="default"
              onClick={() => openTrial()}
              className="h-10 rounded-lg bg-[#3D3AE5] px-5 text-[14px] font-semibold text-white shadow-xs transition hover:bg-[#2F2CC9]"
            >
              Contact us
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Full-Width Centered Enterprise Mega-Menu Panels (Fusemachines-style) */}
        <AnimatePresence>
          {activeMenu === "solutions" && (
            <motion.div
              key="mega-solutions"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => openMenu("solutions")}
              onMouseLeave={scheduleClose}
              className="absolute left-0 right-0 top-full z-50 hidden border-b border-slate-200/90 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18)] lg:block"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
                {/* Left Column: FOR Vertical Switcher */}
                <div className="col-span-3 border-r border-slate-100 pr-6">
                  <div className="px-3 pb-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    FOR
                  </div>
                  <div className="space-y-1.5">
                    {(["fitness", "education"] as const).map((v) => {
                      const tab = SOLUTIONS_DATA[v];
                      const active = activeVertical === v;
                      return (
                        <button
                          key={v}
                          type="button"
                          onMouseEnter={() => setActiveVertical(v)}
                          onClick={() => setActiveVertical(v)}
                          className={`w-full rounded-xl px-3.5 py-3 text-left transition-colors ${active
                              ? "bg-[#3D3AE5]/[0.07] text-[#3D3AE5]"
                              : "text-slate-700 hover:bg-slate-50"
                            }`}
                        >
                          <div className="text-[14px] font-semibold">{tab.tabTitle}</div>
                          <div className="mt-0.5 text-[12px] text-slate-500">{tab.tabSub}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Middle Column: Dynamic Capabilities Grid */}
                <div className="col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <span className="font-heading text-[15px] font-bold text-slate-900">
                        {currentSolution.heading}
                      </span>
                      <Link
                        to="/products/$slug"
                        params={{ slug: currentSolution.seeAllSlug }}
                        onClick={closeImmediately}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#3D3AE5] hover:underline"
                      >
                        See all <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-5">
                      {currentSolution.items.map((item) => (
                        <Link
                          key={item.title}
                          to="/products/$slug"
                          params={{ slug: item.slug }}
                          onClick={closeImmediately}
                          className="group rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                        >
                          <div className="text-[14px] font-semibold text-slate-900 transition-colors group-hover:text-[#3D3AE5]">
                            {item.title}
                          </div>
                          <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">
                            {item.desc}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Royal-Indigo Featured Callout Card */}
                <div className="col-span-3">
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-[#3D3AE5] p-6 text-white">
                    <div>
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
                        NOT SURE WHERE TO START?
                      </div>
                      <h3 className="mt-2 font-heading text-lg font-bold leading-snug">
                        Free Migration &amp; Setup Audit
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-white/80">
                        We review your current Excel sheets, hardware, and fee workflows and map a
                        zero-downtime rollout in Nepal.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        closeImmediately();
                        openTrial({
                          productSlug: activeVertical === "fitness" ? "zean-fitness" : "zean-school",
                        });
                      }}
                      className="mt-5 w-full rounded-lg bg-white px-4 py-2.5 text-center text-xs font-semibold text-[#3D3AE5] transition hover:bg-white/95"
                    >
                      Book Free Audit
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeMenu === "company" && (
            <motion.div
              key="mega-company"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => openMenu("company")}
              onMouseLeave={scheduleClose}
              className="absolute left-0 right-0 top-full z-50 hidden border-b border-slate-200/90 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18)] lg:block"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
                {/* Left Brand Spotlight Card */}
                <div className="col-span-4">
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-[#F4F6FA] p-6">
                    <div>
                      <span className="inline-block rounded bg-[#3D3AE5] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                        KATHMANDU, NEPAL
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                        Smart operations for Nepali institutions.
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        Zetabytes Nepal Pvt. Ltd. engineers Zean Fitness, Zean School, and branded
                        companion apps backed by local support and NPR billing.
                      </p>
                    </div>
                    <Link
                      to="/about-us"
                      onClick={closeImmediately}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D3AE5] hover:underline"
                    >
                      Read our story <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right 2-Column Structured Links Grid */}
                <div className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-4 self-center">
                  {COMPANY_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeImmediately}
                      className="group rounded-xl p-3.5 transition-colors hover:bg-slate-50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[15px] font-semibold text-slate-900 transition-colors group-hover:text-[#3D3AE5]">
                          {item.title}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-[#3D3AE5] group-hover:opacity-100" />
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-500">
                        {item.desc}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
            >
              <div className="space-y-1.5 px-4 py-4">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#3D3AE5] hover:bg-slate-100"
                >
                  Our Products
                </Link>

                {/* Mobile Solutions Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(mobileSection === "solutions" ? null : "solutions")
                    }
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
                  >
                    <span>Solutions</span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${mobileSection === "solutions" ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  {mobileSection === "solutions" && (
                    <div className="mt-1 space-y-1 pl-3">
                      {[...SOLUTIONS_DATA.fitness.items, ...SOLUTIONS_DATA.education.items].map(
                        (item) => (
                          <Link
                            key={item.title}
                            to="/products/$slug"
                            params={{ slug: item.slug }}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2 hover:bg-slate-100"
                          >
                            <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                            <div className="text-xs text-slate-500">{item.desc}</div>
                          </Link>
                        ),
                      )}
                    </div>
                  )}
                </div>

                <Link
                  to="/pricing"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  Pricing
                </Link>

                {/* Mobile Company Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(mobileSection === "company" ? null : "company")
                    }
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
                  >
                    <span>Company</span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${mobileSection === "company" ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  {mobileSection === "company" && (
                    <div className="mt-1 space-y-1 pl-3">
                      {COMPANY_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-3 py-2 hover:bg-slate-100"
                        >
                          <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                          <div className="text-xs text-slate-500">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
                  <Button variant="outline" size="sm" asChild onClick={() => setMobileOpen(false)}>
                    <Link to="/admin">CMS Login</Link>
                  </Button>
                  <Button
                    size="sm"
                    className="bg-[#3D3AE5] text-white hover:bg-[#2F2CC9]"
                    onClick={() => {
                      setMobileOpen(false);
                      openTrial();
                    }}
                  >
                    Contact us
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
