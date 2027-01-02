import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Dumbbell, GraduationCap, Layers } from "lucide-react";
import { useTrial } from "@/lib/trial-context";
import { SITE_URL, type ProductSlug } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { Reveal } from "@/components/zeta/Reveal";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
  head: () => ({
    meta: [
      { title: "Pricing — Shaurya Software NPR Plans | Zetabytes Nepal" },
      {
        name: "description",
        content:
          "Transparent NPR pricing for Shaurya Software (School Operation Management System) and Student/Parent Portals. Monthly or yearly billing with local support.",
      },
      { property: "og:title", content: "Pricing — Zetabytes Nepal" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/pricing` }],
  }),
});

type Plan = {
  id?: number;
  name: string;
  price: number;
  originalPrice?: number;
  discountPct?: number;
  capacity?: string;
  tag: string;
  features: string[];
  highlight?: boolean;
  isCustom?: boolean;
};

const PLANS: Record<string, (yearly: boolean) => Plan[]> = {
  "zean-school": (y) => [
    {
      name: "Starter School",
      price: y ? 1530 : 1700,
      tag: "For small & primary schools",
      features: [
        "Up to 300 students",
        "Attendance & exams",
        "Fee collection & receipts",
        "Parent SMS alerts",
        "Kathmandu support",
      ],
    },
    {
      name: "Standard School",
      price: y ? 1700 : 2000,
      tag: "Growing K-12 institutions",
      features: [
        "Up to 1,000 students",
        "Student & Parent Portal",
        "NEB / GPA marksheets",
        "Inventory & transport",
        "Fee ledgers & digital receipts",
        "Priority support",
      ],
      highlight: true,
    },
    {
      name: "Enterprise Campus",
      price: y ? 2550 : 3000,
      tag: "Multi-branch & custom",
      features: [
        "Unlimited students",
        "Multi-branch management",
        "Custom ERP modules",
        "Dedicated on-site onboarding",
        "API & webhook access",
        "24×7 priority support",
      ],
    },
  ],
  "student-portal": (y) => [
    {
      name: "Starter",
      price: y ? 1699 : 1999,
      tag: "Small institution portal",
      features: [
        "Up to 500 users",
        "Notifications & circulars",
        "Attendance & result view",
        "Basic customization",
      ],
    },
    {
      name: "Custom Build",
      price: 0,
      tag: "Priced per requirement",
      features: [
        "Custom modules",
        "School-branded mobile app",
        "OTP & role scoping",
        "Dedicated onboarding",
      ],
      highlight: true,
      isCustom: true,
    },
  ],
};

const TABS: { slug: string; label: string; icon: typeof GraduationCap }[] = [
  { slug: "zean-school", label: "Shaurya Software", icon: GraduationCap },
  { slug: "student-portal", label: "Student/Parent Portal", icon: Layers },
];

function PricingPage() {
  const { openTrial } = useTrial();
  const { data: cms } = useCmsBootstrap();
  const [selectedSlug, setSelectedSlug] = useState<string>("zean-school");
  const [yearly, setYearly] = useState(false);

  // Build product tabs live from CMS products that have at least 1 published pricing plan
  const cmsTabs = useMemo(() => {
    const prods = cms?.products ?? [];
    const withPlans = prods
      .map((p) => ({
        slug: p.slug,
        label: p.name,
        vertical: p.vertical,
        plans: (p.pricing_plans ?? []).filter((pl) => pl.is_published !== false),
      }))
      .filter((p) => p.plans.length > 0);
    return withPlans;
  }, [cms]);

  const tabs = useMemo(() => {
    if (cmsTabs.length > 0) {
      return cmsTabs.map((t) => ({
        slug: t.slug,
        label: t.label,
        icon:
          t.vertical === "education"
            ? GraduationCap
            : t.slug === "zean-fitness"
              ? Dumbbell
              : Layers,
      }));
    }
    return TABS;
  }, [cmsTabs]);

  const activeSlug = tabs.some((t) => t.slug === selectedSlug)
    ? selectedSlug
    : (tabs[0]?.slug ?? "zean-fitness");

  const plans: Plan[] = useMemo(() => {
    const matched = cmsTabs.find((t) => t.slug === activeSlug);
    if (matched) {
      return matched.plans.map((pl) => {
        const discount = pl.yearly_discount_pct ?? 15;
        const base = pl.monthly_price_npr ?? 0;
        const isCustom = pl.is_custom_quote || base <= 0;
        const discounted = yearly && discount > 0 ? Math.round(base * (1 - discount / 100)) : base;
        return {
          id: pl.id,
          name: pl.name,
          price: isCustom ? 0 : discounted,
          originalPrice: yearly && discount > 0 && !isCustom ? base : undefined,
          discountPct: discount,
          capacity: pl.capacity_label,
          tag: pl.tag,
          features: pl.features ?? [],
          highlight: pl.is_recommended,
          isCustom,
        };
      });
    }
    const fallbackFn = PLANS[activeSlug as ProductSlug];
    return fallbackFn ? fallbackFn(yearly) : [];
  }, [cmsTabs, activeSlug, yearly]);

  const maxDiscount = useMemo(() => {
    const discounts = plans.map((p) => p.discountPct ?? 0).filter((d) => d > 0);
    return discounts.length ? Math.max(...discounts) : 15;
  }, [plans]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-heading text-4xl font-bold sm:text-5xl">
          Simple pricing, priced in NPR
        </h1>
        <p className="mt-4 text-muted-foreground">
          Switch products or billing frequency below. All plans include onboarding and local support
          from our Kathmandu team.
        </p>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
        <Tabs value={activeSlug} onValueChange={setSelectedSlug}>
          <TabsList className="flex-wrap">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <TabsTrigger key={t.slug} value={t.slug} className="gap-1.5">
                  <Icon className="h-4 w-4" /> {t.label}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-3 rounded-full border bg-card px-4 py-2">
          <span
            className={`text-sm ${!yearly ? "font-semibold text-foreground" : "text-muted-foreground"}`}
          >
            Monthly
          </span>
          <Switch checked={yearly} onCheckedChange={setYearly} />
          <span
            className={`text-sm ${yearly ? "font-semibold text-foreground" : "text-muted-foreground"}`}
          >
            Yearly{" "}
            <Badge variant="secondary" className="ml-1 bg-brand/10 text-brand hover:bg-brand/10">
              Save up to {maxDiscount}%
            </Badge>
          </span>
        </div>
      </div>

      <div
        className={`mt-12 grid gap-6 ${
          plans.length === 1
            ? "mx-auto max-w-md"
            : plans.length === 3
              ? "md:grid-cols-3"
              : "sm:grid-cols-2 lg:mx-auto lg:max-w-4xl"
        }`}
      >
        {plans.map((p, i) => (
          <Reveal key={p.id ?? p.name} delay={i * 0.08}>
            <div
              className={`relative h-full rounded-2xl border bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-lg ${
                p.highlight ? "border-brand ring-1 ring-brand/40" : ""
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-0.5 text-xs font-semibold text-brand-foreground">
                  Most popular
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <div className="font-heading text-lg font-semibold">{p.name}</div>
                {yearly && p.discountPct && p.discountPct > 0 && !p.isCustom && (
                  <span className="rounded-full bg-[#2563EB]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB] dark:bg-[#38BDF8]/15 dark:text-[#38BDF8]">
                    {p.discountPct}% OFF
                  </span>
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                {p.capacity ? `${p.capacity} · ` : ""}
                {p.tag}
              </div>
              <div className="mt-5 flex flex-wrap items-baseline gap-2">
                {!p.isCustom && p.price > 0 ? (
                  <>
                    <span className="font-heading text-4xl font-bold">
                      Rs. {p.price.toLocaleString()}
                    </span>
                    {p.originalPrice && p.originalPrice > p.price && (
                      <span className="text-sm text-muted-foreground line-through">
                        Rs. {p.originalPrice.toLocaleString()}
                      </span>
                    )}
                    <span className="text-sm text-muted-foreground">
                      / {yearly ? "mo, billed yearly" : "month"}
                    </span>
                  </>
                ) : (
                  <span className="font-heading text-3xl font-bold">Custom</span>
                )}
              </div>
              <Button
                className={`mt-5 w-full ${
                  p.highlight ? "bg-brand text-brand-foreground hover:bg-brand/90" : ""
                }`}
                variant={p.highlight ? "default" : "outline"}
                onClick={() =>
                  openTrial({ productSlug: activeSlug as ProductSlug, planLabel: p.name })
                }
              >
                Get Started
              </Button>
              <ul className="mt-6 space-y-2 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Prices are indicative. Modules & pricing can be tailored to your organization — contact us
        for a bespoke quote.
      </p>
    </section>
  );
}
