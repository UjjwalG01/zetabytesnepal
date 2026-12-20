import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Layers,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import { AnimatedNumber, Reveal } from "@/components/zeta/Reveal";
import ShapeWaves from "@/components/zeta/ShapeWaves";
import { useTrial } from "@/lib/trial-context";
import { useCmsBootstrap } from "@/lib/cms";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Zetabytes Nepal — Software Engineering & SaaS" },
      {
        name: "description",
        content:
          "Zetabytes Nepal engineers dependable cloud software for institutions across Nepal — Zean Fitness, Zean School, Student Portal, and Member App.",
      },
      { property: "og:title", content: "Zetabytes Nepal — Software Engineering & SaaS" },
      {
        property: "og:description",
        content:
          "Production-ready operational software engineered in Kathmandu for gyms, wellness clubs, and schools across Nepal.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
});

const DNA_PILLARS = [
  {
    badge: "Real ROI",
    title: "Real ROI, not vanity metrics",
    body: (
      <>
        <strong className="font-semibold text-[#0D0E12]">
          Automate renewals, dues follow-up, and reporting
        </strong>{" "}
        so your team spends time on growth and customers—not manual paperwork.
      </>
    ),
  },
  {
    badge: "Enterprise Security",
    title: "Enterprise-grade security",
    body: (
      <>
        <strong className="font-semibold text-[#0D0E12]">Role-based access, audit trails</strong>,
        encrypted backups, and{" "}
        <strong className="font-semibold text-[#0D0E12]">Nepal-hosted data options</strong> built
        in from day one.
      </>
    ),
  },
  {
    badge: "Local Support",
    title: "Local support, real people",
    body: (
      <>
        Onboarding, training, and ongoing support delivered directly from{" "}
        <strong className="font-semibold text-[#0D0E12]">
          Kathmandu in Nepali and English
        </strong>
        .
      </>
    ),
  },
] as const;

const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Renewals, dues, and attendance used to eat our entire morning. Zean Fitness turned front-desk admin into a 10-minute check.",
    author_name: "Aashish Sharma",
    author_role: "Owner, Peak Fitness Kathmandu",
  },
  {
    id: 2,
    quote:
      "Parents finally receive fee reminders and term results on time. Our administration saves at least two full days every month.",
    author_name: "Sabina Karki",
    author_role: "Principal, Himalaya Public School",
  },
  {
    id: 3,
    quote:
      "Their engineers came on-site in Pokhara. Migrating years of messy Excel sheets took less than a week with zero downtime.",
    author_name: "Rajesh Thapa",
    author_role: "Director, Pokhara Sports Club",
  },
];

const FALLBACK_STATS = [
  { label: "Active Organizations", value: 45, suffix: "+", sub: "Businesses & institutions served" },
  { label: "Daily Active Users", value: 1200, suffix: "+", sub: "Across web & mobile platforms" },
  { label: "Platform Uptime", value: 99.9, suffix: "%", decimals: 1, sub: "Cloud infrastructure SLA" },
  { label: "Cities Reached", value: 18, suffix: "", sub: "Deployed across Nepal" },
];

const FALLBACK_CLIENTS = [
  { id: 1, name: "Peak Fitness Kathmandu", city: "Kathmandu", logo_url: null as string | null },
  { id: 2, name: "Himalaya Public School", city: "Lalitpur", logo_url: null as string | null },
  { id: 3, name: "Pokhara Sports Club", city: "Pokhara", logo_url: null as string | null },
  { id: 4, name: "Everest Academy", city: "Kathmandu", logo_url: null as string | null },
];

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
    q: "How does billing work—do you support NPR and local payment gateways?",
    a: "All plans and engagements are billed transparently in NPR with VAT-ready invoices. Our platforms also support native eSewa, Khalti, Fonepay, and bank transfer integrations.",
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

function HomePage() {
  const { openTrial } = useTrial();
  const { data: cms } = useCmsBootstrap();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [videoPaused, setVideoPaused] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const s = cms?.settings;
  const testimonials = cms?.testimonials?.length ? cms.testimonials : FALLBACK_TESTIMONIALS;
  const stats = s?.stats?.length ? s.stats : FALLBACK_STATS;
  const clients = cms?.clients?.length ? cms.clients : FALLBACK_CLIENTS;
  const heroChecks = s?.hero_checks?.length
    ? s.hero_checks
    : ["14-day free trial", "On-site onboarding", "NPR billing (eSewa & Khalti)"];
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
    <div className="bg-white text-[#0D0E12]">
      {/* 1. HERO — Full-Bleed Cinematic Video Hero (when set in CMS) OR Executive White Hero */}
      {s?.hero_video_url ? (
        <section
          data-header-theme="dark"
          className="sticky top-0 z-0 flex min-h-screen items-center justify-center overflow-hidden bg-[#0A0D12] pt-[72px] text-white"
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
                {s.hero_title}{" "}
                <span className="text-[#5EEAD4]">{s.hero_emphasis}</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl">
                {s.hero_subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button
                  size="lg"
                  onClick={() => openTrial()}
                  className="group h-12 rounded-full bg-white px-8 text-sm font-bold text-[#0A0D12] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2DD4BF] hover:text-[#0A0D12]"
                >
                  Build with us
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
                <Link
                  to="/products"
                  className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5EEAD4] hover:bg-[#5EEAD4]/15 hover:text-[#5EEAD4]"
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
          className="sticky top-0 z-0 flex min-h-screen items-center overflow-hidden bg-[#0b0b0c] pt-[72px] text-white will-change-transform"
        >
          {/* Interactive ShapeWaves Background */}
          <div className="absolute inset-0">
            <ShapeWaves
              text="</>"
              fontFamily='Geist, "Geist Sans", system-ui, sans-serif'
              fontWeight={500}
              textSize={0.6}
              shapes="mixed"
              cellSize={14}
              dotSize={0.75}
              color="#929292"
              hoverColor="#ffffff"
              backgroundColor="#0b0b0c"
              speed={1}
              scale={1}
              contrast={1}
              brightness={0.4}
              flow={0}
              direction={0}
              fade={0.25}
              interactive
              splashRadius={40}
              splashStrength={0.4}
              glow={0.35}
              intro
              introDuration={1.6}
              paused={false}
            />
          </div>

          {/* Subtle Left-to-Right Readability Scrim */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0b0c]/85 via-[#0b0b0c]/50 to-transparent"
            aria-hidden
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <Reveal className="max-w-2xl" y={18}>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5EEAD4]">
                ZETABYTES NEPAL
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[58px]">
                {s?.hero_title ?? "Software engineering built for"}{" "}
                <span className="text-[#5EEAD4]">
                  {s?.hero_emphasis ?? "modern organizations."}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[18px]">
                {s?.hero_subtitle ??
                  "Zetabytes Nepal builds scalable cloud platforms, enterprise SaaS, and custom digital products engineered in Kathmandu for growing businesses and institutions."}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button
                  size="lg"
                  onClick={() => openTrial()}
                  className="group h-12 rounded-full bg-white px-7 text-[15px] font-bold text-[#0b0b0c] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2DD4BF] hover:text-[#0A0D12]"
                >
                  Build with us
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
                <Link
                  to="/products"
                  className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-6 text-[15px] font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5EEAD4] hover:bg-[#5EEAD4]/15 hover:text-[#5EEAD4]"
                >
                  Explore products
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/65">
                {heroChecks.map((check) => (
                  <span key={check} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#5EEAD4]" />
                    {check}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Lower sections slide smoothly up and cover the pinned Hero */}
      <div
        data-header-theme="light"
        className="relative z-10 bg-white shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.4)] will-change-transform"
      >
      {/* 1.5 TRUSTED BY + KEY METRICS STRIP (CMS-Driven) */}
      <section id="trusted-by" className="border-y border-slate-200/70 bg-[#F8F9FC]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((st, idx) => (
              <Reveal key={st.label} delay={idx * 0.04}>
                <div className="border-l-2 border-[#3D3AE5]/30 pl-4">
                  <div className="font-heading text-3xl font-extrabold tracking-tight text-[#0D0E12]">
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
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#3D3AE5]">
                    {st.label}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">{st.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 border-t border-slate-200/80 pt-8">
            <div className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              TRUSTED BY INSTITUTIONS ACROSS NEPAL
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {clients.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs"
                >
                  {c.logo_url && (
                    <img
                      src={c.logo_url}
                      alt={c.name}
                      className="h-5 w-5 rounded object-contain"
                    />
                  )}
                  <span>{c.name}</span>
                  {c.city && <span className="text-[11px] font-normal text-slate-400">· {c.city}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY ZETABYTES — Full-Viewport Editorial Split */}
      <section className="flex min-h-[88vh] items-center border-b border-slate-200/70 bg-white py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5" y={24}>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
                WHY ZETABYTES
              </div>
              <h2 className="mt-4 font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0D0E12] sm:text-5xl">
                Built for Nepal, engineered for scale.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                Every platform we ship is built to{" "}
                <strong className="font-semibold text-[#0D0E12]">cut manual overhead</strong>,{" "}
                <strong className="font-semibold text-[#0D0E12]">
                  protect your operational data
                </strong>
                , and stay dependable as your organization{" "}
                <strong className="font-semibold text-[#0D0E12]">expands across Nepal</strong>.
              </p>
              <Link
                to="/about-us"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0E262B] transition hover:text-[#0D9488]"
              >
                Discover our story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="space-y-6 lg:col-span-7">
              {DNA_PILLARS.map((item, i) => (
                <Reveal key={item.badge} delay={i * 0.12} y={28}>
                  <div className="group flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div
                      className="flex h-24 w-full shrink-0 items-center justify-center rounded-2xl px-6 text-center text-white shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 sm:w-52"
                      style={{
                        background:
                          "linear-gradient(145deg, #0E262B 0%, #143B41 100%)",
                      }}
                    >
                      <span className="font-heading text-base font-bold leading-snug">
                        {item.badge}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-bold text-[#0D0E12]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLIENT PROOF */}
      <section className="flex min-h-[72vh] items-center bg-[#F8FAFC] py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
              CLIENT VOICES
            </div>
            <h2 className="mt-2.5 font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E12] sm:text-4xl">
              Trusted by teams across Nepal.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.06}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-2xs">
                  <blockquote className="text-[15px] leading-relaxed text-slate-700">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-slate-100 pt-4">
                    <div className="text-sm font-bold text-[#0D0E12]">{t.author_name}</div>
                    <div className="mt-0.5 text-xs text-slate-500">{t.author_role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      <section className="flex min-h-[85vh] items-center bg-white py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0E262B]/15 bg-[#0E262B]/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0E262B]">
              <HelpCircle className="h-3.5 w-3.5 text-[#0D9488]" />
              Zetabytes Nepal FAQs
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E12] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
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
                  <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-4 text-center">
                    <MetaIcon className="mx-auto h-4 w-4 text-[#0D9488]" />
                    <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {meta.label}
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-[#0D0E12] sm:text-[13px]">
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
                    className={`rounded-xl border bg-white transition-colors ${
                      isOpen ? "border-slate-300 shadow-2xs" : "border-slate-200/80 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-[15px] font-bold text-[#0D0E12]">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#0D9488]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </div>
                    )}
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
            background: "linear-gradient(160deg, #0E262B 0%, #13363C 55%, #0F2B30 100%)",
          }}
        >
          <Reveal className="relative mx-auto max-w-3xl">
            <h2 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[56px]">
              {s?.cta_title || "Ready to take control of your"}{" "}
              <span className="text-[#5EEAD4]">{s?.cta_emphasis || "operations?"}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-200/85 sm:text-lg">
              {s?.cta_subtitle ||
                "Talk directly with our Kathmandu engineering team and see how Zetabytes fits your workflow."}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openTrial()}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-xs font-bold uppercase tracking-[0.15em] text-[#0E262B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2DD4BF] hover:text-[#0A0D12] active:scale-[0.98]"
              >
                Get in touch
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <Link
                to="/pricing"
                className="inline-flex h-12 items-center rounded-full border border-white/25 bg-white/5 px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5EEAD4] hover:bg-[#5EEAD4]/15 hover:text-[#5EEAD4]"
              >
                View NPR Pricing
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Lower Matte Ink Statement Band */}
        <div className="border-t border-white/10 bg-[#0A0D12] px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <div className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              Have an idea?{" "}
              <button
                type="button"
                onClick={() => openTrial()}
                className="text-[#2DD4BF] transition hover:text-[#5EEAD4]"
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
