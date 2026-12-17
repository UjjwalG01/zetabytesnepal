import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowRight,
  CheckCircle2,
  Dumbbell,
  GraduationCap,
  Sparkles,
  Users,
  Building2,
  TrendingUp,
  ShieldCheck,
  Quote,
  MousePointerSquareDashedIcon,
  MessageSquare,
  Smartphone,
  Target,
  BarChart3,
  ClipboardList,
  Boxes,
  Wallet,
} from "lucide-react";
import { DashboardMockup } from "@/components/zeta/DashboardMockup";
import { useTrial } from "@/lib/trial-context";
import { PRODUCTS, SITE_URL } from "@/lib/site";
import { Reveal } from "@/components/zeta/Reveal";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Zetabytes Nepal — Smart SaaS for mobile & Education" },
      {
        name: "description",
        content:
          "Modern management SaaS built in Nepal — Shaurya School for schools, plus student & member apps.",
      },
      { property: "og:title", content: "Zetabytes Nepal — Smart SaaS for mobile & Education" },
      {
        property: "og:description",
        content:
          "Shaurya Mobile, Shaurya School, Student Portal and Member App — one platform, made in Nepal.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
});

const STATS = [
  { value: "1.2K+", label: "Active students managed" },
  { value: "3+", label: "Schools in Kathmandu" },
  { value: "1", label: "Cities served across Nepal" },
  { value: "99.8%", label: "Platform uptime SLA" },
];

function HomePage() {
  const { openTrial } = useTrial();
  const [product, setProduct] = useState<"mobile" | "school">("mobile");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <Reveal className="flex flex-col justify-center" y={30}>
            <Badge
              variant="secondary"
              className="w-fit gap-1.5 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-brand"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Smart SaaS built in Nepal
            </Badge>
            <h1 className="mt-5 font-heading text-4xl font-bold sm:text-5xl lg:text-6xl">
              Smart management for <span className="text-brand">Schools and Colleges.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Zetabytes Nepal builds {" "}
              <strong className="text-foreground">Shaurya Software</strong> modern SaaS to manage schools, colleges and academic institutions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={() => openTrial()}
                className="bg-brand text-brand-foreground hover:bg-brand/90"
              >
                Start Free Trial <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/products">Explore products</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-xs text-muted-foreground">
              {["No credit card", "14-day trial", "Onboarding included"].map((t) => (
                <div key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand" /> {t}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} y={30}>
            <div className="mb-4 flex justify-center lg:justify-end">
              <Tabs value={product} onValueChange={(v) => setProduct(v as "mobile" | "school")}>
                <TabsList>
                  <TabsTrigger value="school" className="gap-1.5">
                    <GraduationCap className="h-4 w-4" /> Shaurya School
                  </TabsTrigger>
                  <TabsTrigger value="mobile" className="gap-1.5">
                    <MousePointerSquareDashedIcon className="h-4 w-4" /> Shaurya Mobile
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <DashboardMockup product={product} />
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-3xl font-bold text-brand sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>


      {/* Product Overview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="Our Platform"
          title="One platform. One subscription. All school operations."
          subtitle="SHAURYA School brings academic, financial, administrative, and operational management together in one integrated platform, with connected mobile and parent/student experiences."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: GraduationCap,
              title: "Academic Management",
              description:
                "Manage student information, admissions, enrollment, classes, sections, attendance, examinations, and academic records.",
            },
            {
              icon: Wallet,
              title: "Fees & Finance",
              description:
                "Organize fee structures, collections, student ledgers, financial transactions, accounting, and financial reports.",
            },
            {
              icon: Building2,
              title: "Administration",
              description:
                "Manage staff, institutional information, user roles, permissions, and everyday administrative workflows.",
            },
            {
              icon: Boxes,
              title: "Inventory & Procurement",
              description:
                "Manage stock, inventory movements, purchasing activities, vendors, and related operational records.",
            },
            {
              icon: ClipboardList,
              title: "School Operations",
              description:
                "Coordinate transport, schedules, operational activities, and other essential school management processes.",
            },
            {
              icon: BarChart3,
              title: "Reports & Documents",
              description:
                "Access management dashboards, academic reports, financial reports, and configurable school documents.",
            },
          ].map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border bg-card p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg animate-fade-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="mt-4 font-heading text-base font-semibold">
                  {item.title}
                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>

                <Link
                  to="/products/$slug"
                  params={{ slug: "shaurya-school" }}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand"
                >
                  Explore Products
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Us */}
      <section className="border-y bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Why Zetabytes"
            title="Technology designed around the way schools work"
            subtitle="We combine locally relevant product design with modern software engineering to support the evolving needs of educational institutions in Nepal."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Designed for Nepali Schools",
                body:
                  "Built around school operations, academic structures, financial practices, and administrative requirements relevant to educational institutions in Nepal.",
              },
              {
                icon: ShieldCheck,
                title: "Security & Data Isolation",
                body:
                  "A multi-tenant architecture with role-based access control and database-level tenant isolation to protect institutional information.",
              },
              {
                icon: Users,
                title: "Local Support & Assistance",
                body:
                  "Work directly with a Nepal-based team for product enquiries, implementation discussions, onboarding, and ongoing assistance.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="mt-4 font-heading font-semibold">
                    {item.title}
                  </div>

                  <div className="mt-2 text-sm text-muted-foreground">
                    {item.body}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Connected Ecosystem */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            eyebrow="Connected School Ecosystem"
            title="Keep your school community connected"
            subtitle="SHAURYA extends beyond the administrative office, connecting school management with mobile access and parent/student experiences."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Smartphone,
              title: "Mobile Experience",
              body:
                "Access relevant school services and information through the SHAURYA mobile experience.",
            },
            {
              icon: Users,
              title: "Parent & Student Portal",
              body:
                "Provide parents and students with access to relevant academic information, updates, and school services.",
            },
            {
              icon: MessageSquare,
              title: "Connected Communication",
              body:
                "Support information sharing and communication between school administrators, teachers, parents, and students.",
            },
          ].map((item, i) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-4 font-heading font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm font-medium text-brand">
          One Shaurya subscription. Connected school management experiences.
        </p>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border bg-brand p-10 text-brand-foreground shadow-lg sm:p-16">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                Bring your entire school together with Shaurya
              </h2>

              <p className="mt-3 text-brand-foreground/85">
                Simplify school operations with one integrated platform.
                Contact our team to explore the features, discuss pricing,
                and arrange a product demonstration for your institution.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button
                size="lg"
                variant="secondary"
                className="bg-background text-foreground hover:bg-background/90"
                asChild
              >
                <Link to="/products/$slug" params={{ slug: "shaurya-school" }}>
                  Explore Products
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-brand-foreground/40 bg-transparent text-brand-foreground hover:bg-brand-foreground/10"
                asChild
              >
                <Link to="/contact">Request a Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

function SectionHead({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{eyebrow}</div>
      <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
