import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  Moon,
  Sun,
} from "lucide-react";
import { Logo } from "./Logo";
import { useCmsBootstrap } from "@/lib/cms";
import { useTrial } from "@/lib/trial-context";
import { ENABLE_THEME_TOGGLE, useTheme } from "@/lib/theme";

type MenuKey = "company";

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
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const [overDark, setOverDark] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const { openTrial } = useTrial();
  const { isDark, toggleTheme } = useTheme();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { data: cms } = useCmsBootstrap();

  const announcement = cms?.settings?.announcement_bar;
  const isHome = pathname === "/";
  const isDarkHeader = isDark || (overDark && !activeMenu && !mobileOpen);
  const isTransparentTop = isHome && !condensed && overDark && !activeMenu && !mobileOpen;

  useEffect(() => {
    const checkHeaderTheme = () => {
      const y = window.scrollY;
      setCondensed(y > 40);

      const probeY = 36;
      const themedSections = document.querySelectorAll<HTMLElement>("[data-header-theme]");
      let activeTheme: string = "light";
      themedSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          activeTheme = el.dataset.headerTheme || "light";
        }
      });
      setOverDark(activeTheme === "dark");
    };

    checkHeaderTheme();
    const timer = window.setTimeout(checkHeaderTheme, 80);
    window.addEventListener("scroll", checkHeaderTheme, { passive: true });
    window.addEventListener("resize", checkHeaderTheme, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", checkHeaderTheme);
      window.removeEventListener("resize", checkHeaderTheme);
    };
  }, [pathname]);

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

  return (
    <div className={isHome ? "fixed left-0 right-0 top-0 z-50" : "sticky top-0 z-50"}>
      {/* Optional Live CMS Top Announcement Bar */}
      {announcement && (
        <div className="bg-[#0B1324] px-4 py-2 text-center text-xs text-white/90">
          <span>{announcement}</span>
        </div>
      )}

      <header
        className={`relative transition-all duration-300 ${
          isTransparentTop
            ? "border-b border-transparent bg-transparent"
            : isDarkHeader
              ? "border-b border-white/10 bg-[#05070C]/90 backdrop-blur-md"
              : `border-b border-slate-200/80 bg-white/95 backdrop-blur-md ${condensed ? "shadow-xs" : ""}`
        }`}
        onMouseLeave={scheduleClose}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
            condensed ? "h-[58px]" : "h-[78px]"
          }`}
        >
          {/* Left: Official Logo */}
          <Logo compact={condensed} inverted={isDarkHeader} />

          {/* Center Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <Link
              to="/"
              onMouseEnter={closeImmediately}
              className={`rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${
                isDarkHeader
                  ? pathname === "/"
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                  : pathname === "/"
                    ? "text-[#2563EB]"
                    : "text-slate-700 hover:text-[#2563EB]"
              }`}
            >
              Home
            </Link>

            {/* Direct click to All Products (no hover dropdown) */}
            <Link
              to="/products"
              onMouseEnter={closeImmediately}
              className={`rounded-lg px-4 py-2 text-[14px] font-medium transition-colors ${
                isDarkHeader
                  ? pathname.startsWith("/products")
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                  : pathname.startsWith("/products")
                    ? "bg-[#0A192F] text-white shadow-xs"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#2563EB]"
              }`}
            >
              Our Products
            </Link>

            <Link
              to="/pricing"
              onMouseEnter={closeImmediately}
              className={`rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${
                isDarkHeader
                  ? pathname.startsWith("/pricing")
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                  : pathname.startsWith("/pricing")
                    ? "text-[#2563EB]"
                    : "text-slate-700 hover:text-[#2563EB]"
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
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${
                isDarkHeader
                  ? activeMenu === "company" ||
                      pathname.startsWith("/about-us") ||
                      pathname.startsWith("/contact")
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                  : activeMenu === "company" ||
                      pathname.startsWith("/about-us") ||
                      pathname.startsWith("/contact")
                    ? "text-[#2563EB]"
                    : "text-slate-700 hover:text-[#2563EB]"
              }`}
            >
              <span>Company</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeMenu === "company"
                    ? isDarkHeader
                      ? "rotate-180 text-white"
                      : "rotate-180 text-[#2563EB]"
                    : isDarkHeader
                      ? "text-slate-300"
                      : "text-slate-400"
                }`}
              />
            </button>
          </nav>

          {/* Right Theme Toggle + CTA */}
          <div className="hidden items-center gap-2.5 lg:flex">
            {ENABLE_THEME_TOGGLE && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to night mode"}
                title={isDark ? "Light mode" : "Night mode"}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                  isDarkHeader
                    ? "border-white/20 bg-white/5 text-white/90 hover:border-[#38BDF8]/50 hover:bg-white/10"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#2563EB]/40 hover:bg-slate-50 hover:text-[#2563EB]"
                }`}
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-[#38BDF8]" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
            )}
            <Button
              size="default"
              onClick={() => openTrial()}
              className={`rounded-lg px-5 font-semibold transition-all duration-300 ${
                condensed ? "h-8 text-[13px]" : "h-10 text-[14px]"
              } ${
                isDarkHeader
                  ? "border border-white/25 bg-white/10 text-white backdrop-blur-xs hover:bg-white/20 dark:border-transparent dark:bg-[#2563EB] dark:hover:bg-[#38BDF8] dark:hover:text-[#060D1A]"
                  : "bg-[#0A192F] text-white shadow-xs hover:bg-[#112240]"
              }`}
            >
              Contact us
            </Button>
          </div>

          {/* Mobile Theme Toggle + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            {ENABLE_THEME_TOGGLE && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to night mode"}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                  isDarkHeader
                    ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {isDark ? (
                  <Sun className="h-4 w-4 text-[#38BDF8]" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
            )}
            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${
                isDarkHeader
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-slate-200 text-slate-700"
              }`}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Full-Width Centered Enterprise Mega-Menu Panels (Fusemachines-style) */}
        <AnimatePresence>
          {activeMenu === "company" && (
            <motion.div
              key="mega-company"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => openMenu("company")}
              onMouseLeave={scheduleClose}
              className="absolute left-0 right-0 top-full z-50 hidden border-b border-slate-200/90 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-[#090D16] lg:block"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
                {/* Left Brand Spotlight Card */}
                <div className="col-span-4">
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-[#F4F6FA] p-6 dark:border dark:border-white/12 dark:bg-[#101622]">
                    <div>
                      <span className="inline-block rounded bg-[#0A192F] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white dark:bg-[#2563EB]">
                        KATHMANDU, NEPAL
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-bold text-slate-900 dark:text-white">
                        Smart operations for Nepali schools.
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        Zetabytes Nepal Pvt. Ltd. engineers Shaurya Software—a multi-tenant school
                        operation management platform—along with companion portals and custom
                        software backed by local support and NPR billing.
                      </p>
                    </div>
                    <Link
                      to="/about-us"
                      onClick={closeImmediately}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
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
                      className="group rounded-xl p-3.5 transition-colors hover:bg-slate-50 dark:hover:bg-white/5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[15px] font-semibold text-slate-900 transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                          {item.title}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-[#2563EB] group-hover:opacity-100 dark:group-hover:text-[#60A5FA]" />
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-500 dark:text-slate-300">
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
              className="overflow-hidden border-t border-slate-200 bg-white dark:border-white/10 dark:bg-[#090D16] lg:hidden"
            >
              <div className="space-y-1.5 px-4 py-4">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/5"
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#2563EB] hover:bg-slate-100 dark:text-[#60A5FA] dark:hover:bg-white/5"
                >
                  Our Products
                </Link>

                <Link
                  to="/pricing"
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/5"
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
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/5"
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
                          className="block rounded-lg px-3 py-2 hover:bg-slate-100 dark:hover:bg-white/5"
                        >
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-300">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-200 pt-3 dark:border-white/10">
                  <Button
                    size="sm"
                    className="w-full bg-[#0A192F] text-white hover:bg-[#112240] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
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
