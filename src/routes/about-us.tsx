import { useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  Eye,
  FolderSearch,
  Headset,
  Layers,
  Lightbulb,
  MapPin,
  MessageSquareOff,
  ShieldCheck,
  Target,
  Wallet,
} from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { useTrial } from "@/lib/trial-context";
import { ShauryaShowcase } from "@/components/zeta/ShauryaShowcase";

const EASE = [0.22, 1, 0.36, 1] as const;

export const Route = createFileRoute("/about-us")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Us — ZetaBytes Nepal & Shaurya School Management" },
      {
        name: "description",
        content:
          "Learn why ZetaBytes Nepal is building Shaurya — a unified school management platform designed around the everyday needs of educational institutions in Nepal.",
      },
      { property: "og:title", content: "About ZetaBytes Nepal — Building Shaurya" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about-us` }],
  }),
});

const CHALLENGES = [
  { icon: CalendarClock, title: "Manual attendance and record keeping." },
  { icon: FolderSearch, title: "Disorganized student information." },
  { icon: Wallet, title: "Complex fee administration." },
  { icon: BookOpen, title: "Difficult access to academic records." },
  { icon: MessageSquareOff, title: "Disconnected school communication." },
] as const;

const NEPAL_FOCUS = [
  {
    icon: MapPin,
    label: "LOCAL RELEVANCE",
    body: "Software designed around the needs and practices of Nepali schools.",
  },
  {
    icon: Layers,
    label: "PRACTICAL OPERATIONS",
    body: "Tools that help bring essential administrative activities together.",
  },
  {
    icon: Headset,
    label: "LOCAL SUPPORT",
    body: "A Nepal-based team for product guidance, implementation, and assistance.",
  },
] as const;

const VALUES = [
  {
    icon: Target,
    label: "MISSION",
    body: "Simplify school operations through practical technology.",
  },
  {
    icon: Eye,
    label: "VISION",
    body: "Contribute to a more connected and digitally empowered education ecosystem in Nepal.",
  },
  {
    icon: Lightbulb,
    label: "INNOVATION",
    body: "Build useful software around real institutional needs.",
  },
  {
    icon: ShieldCheck,
    label: "TRUST",
    body: "Prioritize security, reliability, transparency, and responsible technology.",
  },
] as const;

function SectionHeading({
  eyebrow,
  title,
  centered = false,
  children,
}: {
  eyebrow: string;
  title: string;
  centered?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : ""}>
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA]">
        {eyebrow}
      </div>
      <h2 className="mt-3 font-heading text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#101828] dark:text-white sm:text-4xl lg:text-[42px]">
        {title}
      </h2>
      {children}
    </div>
  );
}

function AboutPage() {
  const { openTrial } = useTrial();
  const { data: cms } = useCmsBootstrap();
  const reduced = Boolean(useReducedMotion());

  const heroRef = useRef<HTMLElement | null>(null);
  const ctaRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const { scrollYProgress: ctaScroll } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], reduced ? [0, 0] : [0, 48]);
  const heroImgY = useTransform(heroScroll, [0, 1], reduced ? [0, 0] : [0, 20]);
  const ctaGlowY = useTransform(ctaScroll, [0, 1], reduced ? [0, 0] : [-36, 36]);

  const fadeUp = (delay = 0, duration = 0.55) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 as const },
    transition: { duration, delay, ease: EASE },
  });

  const shauryaProduct =
    cms?.products?.find(
      (p) =>
        p.slug.toLowerCase().includes("shaurya") ||
        p.name.toLowerCase().includes("shaurya") ||
        p.slug === "zean-school",
    ) ?? cms?.products?.[0];
  const shauryaSlug = shauryaProduct?.slug ?? "zean-school";

  return (
    <div className="bg-white text-[#101828] dark:bg-[#05070C] dark:text-white">
      {/* 1. HERO / OUR PURPOSE */}
      <section
        ref={heroRef}
        data-header-theme="light"
        className="relative overflow-hidden border-b border-[#E5E7EB]/80 bg-white dark:border-white/10 dark:bg-[#05070C]"
      >
        <motion.div
          style={{ y: heroBgY }}
          className="pointer-events-none absolute -right-24 -top-20 h-[520px] w-[580px] rounded-full blur-3xl dark:opacity-25"
          aria-hidden
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(37,99,235,0.12) 0%, rgba(34,211,238,0.06) 44%, transparent 72%)",
            }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-12 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="lg:col-span-6">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB] dark:text-[#60A5FA]"
            >
              ABOUT ZETABYTES
            </motion.div>
            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
              className="mt-4 font-heading text-4xl font-extrabold leading-[1.07] tracking-[-0.035em] text-[#101828] dark:text-white sm:text-5xl lg:text-[54px]"
            >
              Building technology that makes school management{" "}
              <span className="relative inline-block text-[#2563EB] dark:text-[#60A5FA]">
                simpler
                <svg
                  viewBox="0 0 180 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1 left-0 h-[9px] w-full"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="aboutSimplerLine" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#22D3EE" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M3 10 Q 90 2, 177 8"
                    stroke="url(#aboutSimplerLine)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </motion.h1>
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#64748B] dark:text-slate-300 sm:text-[17px]"
            >
              At ZetaBytes Nepal, we believe schools deserve technology that understands how they
              operate. That&apos;s why we&apos;re building Shaurya — a unified school management
              platform designed around the needs of Nepali educational institutions.
            </motion.p>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/products/$slug"
                params={{ slug: shauryaSlug }}
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#2563EB] px-7 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(37,99,235,0.65)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Explore Shaurya{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#why-shaurya"
                className="inline-flex h-12 items-center rounded-full border border-[#E5E7EB] bg-white px-6 text-sm font-semibold text-[#101828] shadow-2xs transition hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:text-[#2563EB] dark:border-white/15 dark:bg-[#101622] dark:text-white"
              >
                Our Story
              </a>
            </motion.div>
          </div>

          <motion.div
            style={{ y: heroImgY }}
            initial={reduced ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
            className="relative lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F8FAFC] p-2 shadow-[0_32px_70px_-24px_rgba(16,24,40,0.18)] dark:border-white/12 dark:bg-[#101622]">
              <img
                src="/product-shaurya-desk.jpg"
                alt="Administrator using Shaurya school management software on a laptop in a Nepali school office"
                fetchPriority="high"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            </div>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
              className="mt-4 flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white/95 px-4 py-3 shadow-[0_14px_34px_-16px_rgba(16,24,40,0.2)] backdrop-blur-sm dark:border-white/12 dark:bg-[#101622]/95 sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#101828] text-xs font-extrabold text-white dark:bg-[#2563EB]">
                S
              </span>
              <div>
                <div className="text-xs font-bold text-[#101828] dark:text-white">
                  SHAURYA · Flagship Product
                </div>
                <div className="text-[11px] text-[#64748B] dark:text-slate-300">
                  School Management Software for Nepal
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. WHY WE BUILT SHAURYA */}
      <section
        id="why-shaurya"
        className="scroll-mt-20 overflow-x-clip border-b border-[#E5E7EB]/80 bg-[#F8FAFC] py-20 dark:border-white/10 dark:bg-[#090D16] sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white p-2 shadow-[0_24px_60px_-24px_rgba(16,24,40,0.16)] dark:border-white/12 dark:bg-[#101622]">
              <img
                src="/hero-classroom.jpg"
                alt="Teacher guiding Nepali students with a laptop in a classroom"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover object-top lg:aspect-[4/5]"
              />
            </div>
            <p className="mt-3 text-center text-xs text-[#64748B] dark:text-slate-400">
              Bringing everyday classroom and administrative records together.
            </p>
          </motion.div>

          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0, 0.6)}>
              <SectionHeading
                eyebrow="WHY WE BUILT SHAURYA"
                title="Schools deserve better than scattered systems."
              >
                <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[#64748B] dark:text-slate-300 sm:text-base">
                  <p>
                    Managing a school involves countless daily responsibilities. From student
                    attendance and academic records to financial operations and communication,
                    disconnected processes can make administration unnecessarily complicated.
                  </p>
                  <p>
                    We are building{" "}
                    <strong className="font-semibold text-[#101828] dark:text-white">
                      Shaurya
                    </strong>{" "}
                    to bring essential school operations together in one organized digital platform.
                  </p>
                </div>
              </SectionHeading>
            </motion.div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {CHALLENGES.map(({ icon: Icon, title }, idx) => (
                <motion.div
                  key={title}
                  {...fadeUp(idx * 0.07, 0.45)}
                  className={`group flex items-center gap-3.5 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_8px_22px_-16px_rgba(16,24,40,0.12)] transition hover:-translate-y-0.5 hover:border-[#2563EB]/35 dark:border-white/12 dark:bg-[#101622] ${idx === CHALLENGES.length - 1 ? "sm:col-span-2" : ""}`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                    <Icon className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  <span className="text-sm font-semibold text-[#101828] dark:text-white">
                    {title}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTRODUCING SHAURYA */}
      <ShauryaShowcase cmsModules={shauryaProduct?.modules} shauryaSlug={shauryaSlug} />

      {/* 4. BUILT FOR NEPALI SCHOOLS */}
      <section className="overflow-x-clip border-b border-[#E5E7EB]/80 bg-[#F8FAFC] py-20 dark:border-white/10 dark:bg-[#090D16] sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <motion.div
            initial={reduced ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-6"
          >
            <SectionHeading
              eyebrow="BUILT FOR NEPALI SCHOOLS"
              title="Technology designed around the way Nepali schools work."
            >
              <p className="mt-5 text-[15px] leading-relaxed text-[#64748B] dark:text-slate-300 sm:text-base">
                We understand that educational institutions in Nepal have their own administrative
                practices, operational requirements, and expectations. Shaurya is being developed
                with these realities in mind.
              </p>
            </SectionHeading>
            <div className="mt-8 space-y-4">
              {NEPAL_FOCUS.map(({ icon: Icon, label, body }, idx) => (
                <motion.div
                  key={label}
                  {...fadeUp(idx * 0.08, 0.48)}
                  className="flex items-start gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xs dark:border-white/12 dark:bg-[#101622]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB] dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#101828] dark:text-white">
                      {label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#64748B] dark:text-slate-300">
                      {body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_28px_65px_-22px_rgba(16,24,40,0.18)] dark:border-white/12 dark:bg-[#101622]">
              <motion.img
                src="/hero-shaurya.jpg"
                alt="Smiling Nepali student at a school desk"
                loading="lazy"
                initial={reduced ? false : { scale: 1.07, opacity: 0.85 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#101828]/80 via-[#101828]/35 to-transparent"
                aria-hidden
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2.5 text-white">
                <MapPin className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden />
                <span className="text-xs font-medium sm:text-sm">
                  Developed in Kathmandu for educational institutions across Nepal
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MISSION, VISION & VALUES */}
      <section className="border-b border-[#E5E7EB]/80 bg-white py-20 dark:border-white/10 dark:bg-[#05070C] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp(0, 0.65)}>
            <SectionHeading
              centered
              eyebrow="MISSION, VISION & VALUES"
              title="Driven by a vision of better education management."
            />
          </motion.div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, label, body }, idx) => (
              <motion.article
                key={label}
                {...fadeUp(idx * 0.08, 0.5)}
                className="group flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC]/70 p-7 shadow-[0_8px_24px_-18px_rgba(16,24,40,0.12)] transition hover:-translate-y-1 hover:border-[#2563EB]/30 hover:bg-white hover:shadow-[0_18px_38px_-18px_rgba(16,24,40,0.14)] dark:border-white/12 dark:bg-[#101622]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] ring-1 ring-[#2563EB]/10 transition-transform group-hover:scale-105 group-hover:bg-[#2563EB] group-hover:text-white dark:bg-[#2563EB]/15 dark:text-[#60A5FA]">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB] dark:text-[#60A5FA]">
                  {label}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#101828] dark:text-slate-200">
                  {body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL CALL TO ACTION */}
      <section
        ref={ctaRef}
        data-header-theme="dark"
        className="relative overflow-hidden px-4 py-24 text-center text-white sm:px-6 sm:py-28 lg:px-8"
        style={{ background: "linear-gradient(160deg, #101828 0%, #142B52 55%, #0B1730 100%)" }}
      >
        <motion.div
          style={{ y: ctaGlowY }}
          className="pointer-events-none absolute inset-0"
          aria-hidden
        >
          <div
            className="mx-auto h-full max-w-4xl opacity-80"
            style={{
              background:
                "radial-gradient(ellipse 60% 55% at 50% 48%, rgba(37,99,235,0.28) 0%, rgba(34,211,238,0.1) 45%, transparent 76%)",
            }}
          />
        </motion.div>
        <div className="relative z-10 mx-auto max-w-3xl">
          <motion.h2
            {...fadeUp(0, 0.65)}
            className="font-heading text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl"
          >
            The future of school management starts with better technology.
          </motion.h2>
          <motion.p
            {...fadeUp(0.1, 0.6)}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg"
          >
            Discover how Shaurya can help your institution simplify everyday operations and move
            toward a more connected school environment.
          </motion.p>
          <motion.div
            {...fadeUp(0.2, 0.55)}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/products/$slug"
              params={{ slug: shauryaSlug }}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#2563EB] px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.7)] transition hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              Explore Shaurya{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              onClick={() => openTrial({ productSlug: shauryaSlug })}
              className="inline-flex h-12 items-center rounded-full border border-white/25 bg-white px-7 text-sm font-semibold text-[#101828] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#EFF6FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              Book a Demo
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
