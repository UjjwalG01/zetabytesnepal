import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  Target,
} from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { AnimatedNumber, Reveal } from "@/components/zeta/Reveal";
import { useTrial } from "@/lib/trial-context";

export const Route = createFileRoute("/about-us")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Us — Zetabytes Nepal" },
      {
        name: "description",
        content:
          "Zetabytes Nepal is a Kathmandu-based software engineering and SaaS company building reliable cloud platforms and digital products for modern organizations.",
      },
      { property: "og:title", content: "About Zetabytes Nepal" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about-us` }],
  }),
});

const FALLBACK_STATS = [
  { label: "Active Organizations", value: 45, suffix: "+", sub: "Businesses & institutions" },
  { label: "Daily Active Users", value: 1200, suffix: "+", sub: "Web & mobile platforms" },
  { label: "Cities Reached", value: 18, suffix: "", sub: "Deployed across Nepal" },
  { label: "Platform Uptime", value: 99.9, suffix: "%", decimals: 1, sub: "Cloud infrastructure SLA" },
];

const FALLBACK_CITIES = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Pokhara",
  "Bharatpur",
  "Butwal",
  "Biratnagar",
];

const PRINCIPLES = [
  {
    icon: Target,
    title: "Our mission",
    body: "Build dependable, modern software engineered around how Nepali organizations actually operate.",
  },
  {
    icon: Heart,
    title: "Our values",
    body: "Transparent NPR pricing, clean engineering, and direct accountability—no hidden fees or middlemen.",
  },
  {
    icon: Rocket,
    title: "How we work",
    body: "Product-led engineering teams working closely with operators to ship fast, reliable releases.",
  },
  {
    icon: CheckCircle2,
    title: "Our promise",
    body: "Smooth data migration, hands-on onboarding, and real support from Kathmandu in Nepali and English.",
  },
] as const;

function AboutPage() {
  const { openTrial } = useTrial();
  const { data: cms } = useCmsBootstrap();
  const s = cms?.settings;
  const team = cms?.team ?? [];
  const stats = s?.stats?.length ? s.stats : FALLBACK_STATS;
  const cities = s?.about_cities?.length ? s.about_cities : FALLBACK_CITIES;
  const storyParagraphs = s?.about_story?.length
    ? s.about_story
    : [
        "Zetabytes Nepal is a Kathmandu-based software engineering company focused on building dependable cloud platforms, SaaS products, and custom digital systems for growing organizations.",
        "We combine practical product design with solid engineering—delivering local payment integrations, clean data migration, and direct support from the engineers who build the software.",
      ];

  return (
    <div className="bg-white text-[#0D0E12]">
      {/* 1. ARCHITECTURAL DARK HERO + LIVE METRICS */}
      <section
        data-header-theme="dark"
        className="relative overflow-hidden text-white"
        style={{
          background: "linear-gradient(155deg, #0A1B1F 0%, #0E262B 52%, #13363C 100%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-8 lg:pb-24 lg:pt-28">
          <Reveal className="mx-auto max-w-3xl text-center" y={20}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5EEAD4]">
              <MapPin className="h-3.5 w-3.5" />
              Kathmandu, Nepal
            </span>
            <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-[58px]">
              {s?.about_headline || "Engineering dependable software in Nepal."}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-200/85 sm:text-lg">
              <strong className="font-semibold text-white">Zetabytes Nepal</strong> is a
              Kathmandu-based software engineering and product company. We design and operate{" "}
              <strong className="font-semibold text-white">
                scalable SaaS platforms, mobile ecosystems, and tailored business systems
              </strong>{" "}
              backed by local support and transparent NPR pricing.
            </p>
          </Reveal>

          {/* Integrated Animated Metrics Bar */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((st, idx) => (
              <Reveal key={st.label} delay={idx * 0.07} y={20}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xs">
                  <div className="font-heading text-3xl font-extrabold tracking-tight text-white">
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
                  <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
                    {st.label}
                  </div>
                  <div className="mt-1 text-xs text-slate-300/75">{st.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. OUR STORY + CORE PRINCIPLES */}
      <section className="flex min-h-[80vh] items-center bg-white py-24 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5" y={24}>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
                OUR STORY
              </div>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[#0D0E12] sm:text-4xl">
                Built close to the teams who rely on it every day.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                {storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {cities.length > 0 && (
                <div className="mt-8 border-t border-slate-200/80 pt-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Serving organizations across
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cities.map((city) => (
                      <span
                        key={city}
                        className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {PRINCIPLES.map((v, idx) => {
                const Icon = v.icon;
                return (
                  <Reveal key={v.title} delay={idx * 0.08} y={24}>
                    <div className="group h-full rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0D9488]/40 hover:bg-white hover:shadow-sm">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E262B] text-[#5EEAD4]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-heading text-base font-bold text-[#0D0E12]">
                        {v.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR TEAM (Live from CMS) */}
      {team.length > 0 && (
        <section className="border-t border-slate-200/70 bg-[#F8FAFC] py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center" y={20}>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
                OUR TEAM
              </div>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.03em] text-[#0D0E12] sm:text-4xl">
                Meet the people behind Zetabytes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Engineers, product builders, and support specialists dedicated to shipping reliable
                software from Kathmandu.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member, idx) => (
                <Reveal key={member.id} delay={idx * 0.08} y={24}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm">
                    <div>
                      <div className="flex items-center gap-4">
                        {member.photo_url ? (
                          <img
                            src={member.photo_url}
                            alt={member.name}
                            className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-1 ring-slate-200"
                          />
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#0E262B] font-heading text-lg font-bold text-[#5EEAD4]">
                            {member.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="truncate font-heading text-base font-bold text-[#0D0E12]">
                            {member.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#0D9488]">{member.role}</p>
                          {member.department && (
                            <span className="mt-1.5 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                              {member.department}
                            </span>
                          )}
                        </div>
                      </div>
                      {member.bio && (
                        <p className="mt-4 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                      )}
                    </div>

                    {(member.linkedin_url || member.email) && (
                      <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                        {member.linkedin_url && (
                          <a
                            href={member.linkedin_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-[#0D9488]"
                          >
                            <Linkedin className="h-3.5 w-3.5" />
                            LinkedIn
                          </a>
                        )}
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition hover:text-[#0D9488]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Email
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. FULL-BLEED CLOSING CTA (Matches Homepage Petrol-Slate + Dark Footer) */}
      <section
        data-header-theme="dark"
        className="px-4 py-24 text-center text-white sm:px-6 lg:px-8"
        style={{
          background: "linear-gradient(160deg, #0E262B 0%, #13363C 55%, #0F2B30 100%)",
        }}
      >
        <Reveal className="mx-auto max-w-3xl" y={20}>
          <h2 className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
            Let&apos;s build something <span className="text-[#5EEAD4]">dependable.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-200/85">
            Whether you want to deploy one of our SaaS platforms or discuss a custom software
            project, our Kathmandu team is ready to talk.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openTrial()}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-xs font-bold uppercase tracking-[0.15em] text-[#0E262B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2DD4BF] hover:text-[#0A0D12]"
            >
              Get in touch
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <Link
              to="/products"
              className="inline-flex h-12 items-center rounded-full border border-white/25 bg-white/5 px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5EEAD4] hover:bg-[#5EEAD4]/15 hover:text-[#5EEAD4]"
            >
              Explore products
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
