import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Dumbbell,
  GraduationCap,
  Users,
  Smartphone,
} from "lucide-react";
import { AnimatedNumber, Reveal } from "@/components/zeta/Reveal";
import { useTrial } from "@/lib/trial-context";
import { useCmsBootstrap } from "@/lib/cms";
import { PRODUCTS, SITE_URL, type ProductSlug } from "@/lib/site";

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

const FALLBACK_STATS = [
  { label: "Partner Schools", value: 45, suffix: "+", decimals: 0 },
  { label: "Tracked Members", value: 1200, suffix: "+", decimals: 0 },
  { label: "Cities in Nepal", value: 18, suffix: "", decimals: 0 },
  { label: "Cloud Uptime", value: 99.9, suffix: "%", decimals: 1 },
];

const PRODUCT_ICONS: Record<ProductSlug, React.ComponentType<{ className?: string }>> = {
  "zean-fitness": Dumbbell,
  "zean-school": GraduationCap,
  "student-portal": Users,
  "zean-member-app": Smartphone,
};

const PRODUCT_ONE_LINERS: Record<ProductSlug, string> = {
  "zean-fitness": "Biometric gates, automated renewals, and eSewa/Khalti billing for gyms.",
  "zean-school": "End-to-end school ERP covering attendance SMS, NEB grading, and fees.",
  "student-portal": "White-labeled web and mobile portal for students, parents, and faculty.",
  "zean-member-app": "Digital QR entry passes, class bookings, and in-app plan renewals.",
};

const DNA_PILLARS = [
  {
    code: "01",
    title: "Built for local infrastructure",
    body: "Native eSewa & Khalti settlement, Nepali/English SMS gateways, and offline-resilient biometric sync.",
  },
  {
    code: "02",
    title: "Zero-downtime migration",
    body: "Our Kathmandu engineers import your existing Excel records and train your staff on-site within a week.",
  },
  {
    code: "03",
    title: "Direct engineering support",
    body: "Predictable NPR pricing backed directly by the product team that builds and maintains the platform.",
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

function HomePage() {
  const { openTrial } = useTrial();
  const { data: cms } = useCmsBootstrap();

  const s = cms?.settings;
  const stats = s?.stats?.length ? s.stats : FALLBACK_STATS;
  const testimonials = cms?.testimonials?.length ? cms.testimonials : FALLBACK_TESTIMONIALS;

  const products =
    cms?.products && cms.products.length > 0
      ? cms.products.map((p) => ({
          slug: p.slug as ProductSlug,
          name: p.name,
          desc: p.short_desc || PRODUCT_ONE_LINERS[p.slug as ProductSlug] || p.tag,
        }))
      : PRODUCTS.map((p) => ({
          slug: p.slug,
          name: p.name,
          desc: PRODUCT_ONE_LINERS[p.slug] ?? p.tag,
        }));

  return (
    <div className="bg-white text-[#0D0E12]">
      {/* 1. EXECUTIVE HERO — Pure White + Bespoke 3D Isometric IT Visual */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Editorial Column */}
            <Reveal className="lg:col-span-6" y={18}>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D3AE5]">
                ZETABYTES NEPAL
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0D0E12] sm:text-5xl lg:text-[58px]">
                {s?.hero_title ?? "Engineering software built for"}{" "}
                <span className="text-[#3D3AE5]">
                  {s?.hero_emphasis ?? "real scale."}
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-[18px]">
                {s?.hero_subtitle ??
                  "We build production-ready SaaS platforms and mobile ecosystems that help Nepali institutions operate faster, smarter, and with complete clarity."}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button
                  size="lg"
                  onClick={() => openTrial()}
                  className="h-12 rounded-lg bg-[#3D3AE5] px-7 text-[15px] font-semibold text-white shadow-xs transition hover:bg-[#2F2CC9]"
                >
                  Build with us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Link
                  to="/products"
                  className="inline-flex h-12 items-center gap-1.5 px-3 text-[15px] font-semibold text-slate-800 transition hover:text-[#3D3AE5]"
                >
                  Explore products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            {/* Right Bespoke 3D Isometric Graphic */}
            <Reveal delay={0.1} y={20} className="lg:col-span-6">
              <div className="relative mx-auto max-w-[560px]">
                <motion.img
                  src="/hero-isometric.jpg"
                  alt="Zetabytes Nepal Cloud Software Architecture"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full select-none object-contain mix-blend-multiply"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. MINIMAL IMPACT METRICS STRIP (Leapfrog Style) */}
      <section className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((st) => (
            <div key={st.label}>
              <div className="text-3xl font-extrabold tracking-tight text-[#0D0E12] sm:text-4xl">
                <AnimatedNumber
                  value={st.value}
                  suffix={st.suffix ?? ""}
                  decimals={st.decimals ?? 0}
                />
              </div>
              <div className="mt-1.5 text-sm font-medium text-slate-500">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHAT WE BUILD — Clean Minimal 4-Column Products Row */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D3AE5]">
                OUR PRODUCTS
              </div>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E12] sm:text-4xl">
                Platforms engineered for impact.
              </h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#3D3AE5]"
            >
              See all products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => {
            const Icon = PRODUCT_ICONS[p.slug] ?? Dumbbell;
            return (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#3D3AE5]/50 hover:shadow-[0_16px_36px_-20px_rgba(61,58,229,0.22)]"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3D3AE5]/10 text-[#3D3AE5] transition-colors group-hover:bg-[#3D3AE5] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0D0E12] group-hover:text-[#3D3AE5]">
                      {p.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                      {p.desc}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D3AE5]">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. ENGINEERING DNA (Leapfrog Editorial Split — Zero Heavy Cards) */}
      <section className="border-y border-slate-200/70 bg-[#F8F9FC] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D3AE5]">
                ENGINEERING DNA
              </div>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[#0D0E12] sm:text-4xl">
                Built in Kathmandu. Engineered for reliability.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                We combine startup speed with enterprise-grade engineering so Nepali institutions
                can run modern digital operations without foreign-software friction.
              </p>
              <Link
                to="/about-us"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#3D3AE5] hover:underline"
              >
                About our team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <div className="divide-y divide-slate-200/80 lg:col-span-7">
              {DNA_PILLARS.map((item, i) => (
                <Reveal key={item.code} delay={i * 0.06}>
                  <div className="grid gap-3 py-6 first:pt-0 last:pb-0 sm:grid-cols-12">
                    <div className="text-xs font-bold tracking-wider text-[#3D3AE5] sm:col-span-2">
                      {item.code}
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-bold text-[#0D0E12]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLIENT PROOF + FOCUSED DARK-NAVY CTA */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D3AE5]">
            CLIENT VOICES
          </div>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E12] sm:text-4xl">
            Trusted by teams across Nepal.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 border-t border-slate-200/80 pt-10 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.06}>
              <figure className="flex h-full flex-col justify-between">
                <blockquote className="text-[15px] leading-relaxed text-slate-700">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <div className="text-sm font-bold text-[#0D0E12]">{t.author_name}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{t.author_role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Clean Executive Bottom CTA */}
        <Reveal delay={0.08} className="mt-20">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1026] px-8 py-14 text-white sm:px-14 sm:py-16">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#3D3AE5]/35 blur-3xl"
              aria-hidden
            />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to build with us?
                </h2>
                <p className="mt-3 text-base text-white/75">
                  Schedule a quick discovery call with our Kathmandu team and see how Zean fits your
                  institution.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={() => openTrial()}
                  className="h-12 rounded-lg bg-white px-7 text-sm font-bold text-[#0B1026] hover:bg-white/95"
                >
                  Get in touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="h-12 rounded-lg border-white/20 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <Link to="/pricing">View NPR Pricing</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
