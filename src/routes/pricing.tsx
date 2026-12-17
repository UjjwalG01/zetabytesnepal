import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Dumbbell, GraduationCap, Users, Building2 } from "lucide-react";
import { useTrial } from "@/lib/trial-context";
import { SITE_URL, type ProductSlug } from "@/lib/site";
import { Reveal } from "@/components/zeta/Reveal";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
  head: () => ({
    meta: [
      { title: "Pricing — Zetabytes Nepal" },
      {
        name: "description",
        content:
          "Transparent NPR pricing for Shaurya Mobile, Shaurya School, Student Portal and Member App. Monthly or yearly billing with 15% savings.",
      },
      { property: "og:title", content: "Pricing — Zetabytes Nepal" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/pricing` }],
  }),
});

type Plan = { name: string; price: number; tag: string; features: string[]; highlight?: boolean };

const PLANS: Record<ProductSlug, (yearly: boolean) => Plan[]> = {
  "shaurya-school": (y) => [
    {
      name: "Standard",
      price: y ? 20400 / 12 : 2000,
      tag: y
        ? "Save 15% with yearly billing"
        : "Essential school management solution",
      features: [
        "Student & academic management",
        "Attendance management",
        "Examinations & results",
        "Fee collection & payment records",
        "Staff & administration management",
        "Standard reports & documents",
        "Parent & student portal included",
        "SHAURYA mobile app included",
        "Role-based access & permissions",
        "Standard technical support",
      ],
    },
    {
      name: "Premium",
      price: y ? 25500 / 12 : 2500,
      tag: y
        ? "Save 15% with yearly billing"
        : "Complete school operations solution",
      features: [
        "Everything in Standard",
        "Advanced academic management",
        "Advanced attendance & examination tools",
        "Fees & financial management",
        "Inventory & procurement management",
        "Advanced reports & analytics",
        "Customizable documents & print layouts",
        "Parent & student portal included",
        "SHAURYA mobile app included",
        "Advanced roles & permissions",
        "Priority technical support",
      ],
      highlight: true,
    },
    {
      name: "Enterprise",
      price: 0,
      tag: "Tailored solution for large institutions",
      features: [
        "Everything in Premium",
        "Custom module requirements",
        "Advanced workflow customization",
        "Multi-school or multi-branch requirements",
        "Custom integrations & API requirements",
        "Dedicated onboarding & implementation",
        "Customized reports & dashboards",
        "Dedicated technical support",
        "Custom service-level agreement",
        "Pricing based on requirements",
      ],
    },
  ],
};

const TABS: { slug: ProductSlug; label: string; icon: typeof Dumbbell }[] = [
  { slug: "shaurya-school", label: "Shaurya School", icon: GraduationCap },
  // { slug: "shaurya-mobile", label: "Shaurya Mobile", icon: Dumbbell },
  // { slug: "student-portal", label: "Student Portal", icon: Users },
  // { slug: "zean-member-app", label: "Member App", icon: Building2 },
];

function PricingPage() {
  const { openTrial } = useTrial();
  const [product, setProduct] = useState<ProductSlug>("shaurya-school");
  const [yearly, setYearly] = useState(false);

  const plans = useMemo(() => PLANS[product](yearly), [product, yearly]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Pricing</div>
        <h1 className="mt-2 font-heading text-4xl font-bold sm:text-5xl">
          Simple pricing, priced in NPR
        </h1>
        <p className="mt-4 text-muted-foreground">
          Switch products or billing frequency below. All plans include onboarding and local support
          from our Kathmandu team.
        </p>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
        <Tabs value={product} onValueChange={(v) => setProduct(v as ProductSlug)}>
          <TabsList className="flex-wrap">
            {TABS.map((t) => {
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
              Save 15%
            </Badge>
          </span>
        </div>
      </div>

      <div
        className={`mt-12 grid gap-6 ${plans.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:mx-auto lg:max-w-4xl"
          }`}
      >
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div
              className={`relative h-full rounded-2xl border bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-lg ${p.highlight ? "border-brand ring-1 ring-brand/40" : ""
                }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-0.5 text-xs font-semibold text-brand-foreground">
                  Most popular
                </div>
              )}
              <div className="font-heading text-lg font-semibold">{p.name}</div>
              <div className="text-xs text-muted-foreground">{p.tag}</div>
              <div className="mt-5 flex items-baseline gap-1">
                {p.price > 0 ? (
                  <>
                    <span className="font-heading text-4xl font-bold">
                      Rs. {p.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      / {yearly ? "mo, billed yearly" : "month"}
                    </span>
                  </>
                ) : (
                  <span className="font-heading text-3xl font-bold">Custom</span>
                )}
              </div>
              <Button
                className={`mt-5 w-full ${p.highlight ? "bg-brand text-brand-foreground hover:bg-brand/90" : ""
                  }`}
                variant={p.highlight ? "default" : "outline"}
                onClick={() => openTrial({ productSlug: product, planLabel: p.name })}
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
