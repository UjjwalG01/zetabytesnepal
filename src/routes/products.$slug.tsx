
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Users,
  Wallet,
  CalendarCheck,
  BookOpen,
  MessageSquare,
  Bus,
  ClipboardList,
  ShieldCheck,
  BarChart3,
  UserCog,
  Building2,
  Boxes,
  FileText,
  Smartphone,
  Landmark,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PRODUCTS, SITE_URL, type ProductSlug } from "@/lib/site";
import { useTrial } from "@/lib/trial-context";

export const Route = createFileRoute("/products/$slug")({
  component: ProductDetailPage,

  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.slug === params.slug);

    if (!product) throw notFound();

    return { product };
  },

  head: ({ loaderData, params }) => {
    const name = loaderData?.product.name ?? "SHAURYA School";

    return {
      meta: [
        {
          title: `${name} | Zetabytes Nepal`,
        },
        {
          name: "description",
          content:
            "SHAURYA School by Zetabytes Nepal — an integrated school operations management platform for academic, financial, administrative, and operational management.",
        },
        {
          property: "og:title",
          content: `${name} | Zetabytes Nepal`,
        },
        {
          property: "og:description",
          content:
            "Manage your school's academic, financial, administrative, and operational activities through one integrated platform.",
        },
        {
          property: "og:type",
          content: "website",
        },
      ],
      links: [
        {
          rel: "canonical",
          href: `${SITE_URL}/products/${params.slug}`,
        },
      ],
    };
  },
});

type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const CONTENT: Record<
  ProductSlug,
  {
    icon: LucideIcon;
    hero: string;
    sub: string;
    features: Feature[];
    useCases: string[];
    ecosystem: Feature[];
  }
> = {
  "shaurya-school": {
    icon: GraduationCap,

    hero: "One platform for your entire school",

    sub:
      "Bring academic management, student information, attendance, examinations, fees, finance, administration, inventory, and school operations together through SHAURYA School.",

    features: [
      {
        icon: GraduationCap,
        title: "Student & Enrollment Management",
        body:
          "Organize student profiles, admissions, enrollment, guardians, class placement, and academic records.",
      },
      {
        icon: CalendarCheck,
        title: "Academic Management",
        body:
          "Manage academic years, classes, sections, subjects, academic structures, and school activities.",
      },
      {
        icon: ClipboardList,
        title: "Attendance Management",
        body:
          "Manage student and staff attendance with organized records and attendance reporting.",
      },
      {
        icon: BookOpen,
        title: "Examinations & Results",
        body:
          "Manage examinations, assessment structures, marks entry, grading, results, and marksheets.",
      },
      {
        icon: Wallet,
        title: "Fees & Collection Management",
        body:
          "Configure fee structures, assign fees, manage collections, adjustments, outstanding balances, and student ledgers.",
      },
      {
        icon: Landmark,
        title: "Finance & Accounting",
        body:
          "Organize financial transactions, accounting records, ledgers, and financial reporting.",
      },
      {
        icon: UserCog,
        title: "Staff & Administration",
        body:
          "Manage staff information, administrative activities, roles, permissions, and institutional workflows.",
      },
      {
        icon: Boxes,
        title: "Inventory & Procurement",
        body:
          "Manage inventory records, stock movements, purchasing activities, vendors, and related reports.",
      },
      {
        icon: Bus,
        title: "School Operations",
        body:
          "Support operational activities such as transport management, schedules, routes, and related records.",
      },
      {
        icon: BarChart3,
        title: "Reports & Dashboards",
        body:
          "Access organized reports and management insights across different school functions.",
      },
      {
        icon: FileText,
        title: "Documents & Printing",
        body:
          "Generate and manage school documents, financial documents, reports, and academic records.",
      },
      {
        icon: ShieldCheck,
        title: "Access Control & Security",
        body:
          "Manage user access through role-based permissions and tenant-level data isolation.",
      },
    ],

    useCases: [
      "Primary schools",
      "Secondary schools",
      "Higher secondary schools",
      "Colleges and educational institutions",
      "Boarding schools",
      "Multi-school organizations",
    ],

    ecosystem: [
      {
        icon: Smartphone,
        title: "SHAURYA Mobile App",
        body:
          "A mobile experience connected to the school's SHAURYA platform.",
      },
      {
        icon: Users,
        title: "Parent & Student Portal",
        body:
          "A dedicated access experience for parents and students to interact with relevant school information and services.",
      },
      {
        icon: MessageSquare,
        title: "School Communication",
        body:
          "Support communication and information sharing between the school and its stakeholders.",
      },
    ],
  },
};

function ProductDetailPage() {
  const { product } = Route.useLoaderData();
  const { openTrial } = useTrial();

  const content = CONTENT[product.slug as ProductSlug];
  const Icon = content.icon;

  const requestAccess = () =>
    openTrial({ productSlug: product.slug as ProductSlug });

  return (
    <>
      {/* Hero */}
      <section className="border-b bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-brand">
              Home
            </Link>

            <span>/</span>

            <Link to="/products" className="hover:text-brand">
              Products
            </Link>

            <span>/</span>

            <span className="text-foreground">{product.name}</span>
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="animate-fade-up">
              <Badge className="w-fit bg-brand/10 text-brand hover:bg-brand/10">
                School Operations Management
              </Badge>

              <h1 className="mt-4 font-heading text-4xl font-bold sm:text-5xl">
                {content.hero}
              </h1>

              <p className="mt-4 max-w-2xl text-muted-foreground">
                {content.sub}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                  onClick={requestAccess}
                >
                  Request a Demo
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>

                <Button size="lg" variant="outline" asChild>
                  <Link to="/pricing">Explore Pricing</Link>
                </Button>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-brand text-brand-foreground shadow-xl">
                <Icon className="h-20 w-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Platform Capabilities
          </div>

          <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
            Everything your school needs in one platform
          </h2>

          <p className="mt-4 text-muted-foreground">
            Connect your school's essential management functions through
            an integrated system designed to support everyday operations.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.features.map((feature) => {
            const FeatureIcon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border bg-card p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <FeatureIcon className="h-5 w-5" />
                </div>

                <div className="mt-4 font-heading font-semibold">
                  {feature.title}
                </div>

                <div className="mt-1 text-sm text-muted-foreground">
                  {feature.body}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Connected Ecosystem */}
      <section className="border-y bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Connected Ecosystem
            </div>

            <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
              More than school management software
            </h2>

            <p className="mt-4 text-muted-foreground">
              SHAURYA brings the school, parents, students, and mobile
              experiences into one connected ecosystem.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {content.ecosystem.map((item) => {
              const FeatureIcon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border bg-card p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <FeatureIcon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-4 font-heading font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm font-medium text-brand">
            Included in the main SHAURYA subscription — not separate products.
          </p>
        </div>
      </section>

      {/* Ideal For */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-bold sm:text-3xl">
          Designed for educational institutions
        </h2>

        <p className="mt-2 text-muted-foreground">
          A unified management platform for institutions with different
          academic structures and operational requirements.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {content.useCases.map((useCase) => (
            <div
              key={useCase}
              className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm text-foreground"
            >
              <CheckCircle2 className="h-4 w-4 text-brand" />
              {useCase}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border bg-brand p-10 text-brand-foreground sm:p-14">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Ready to modernize your school?
              </h2>

              <p className="mt-2 text-brand-foreground/85">
                Talk to our team to explore SHAURYA School, understand
                its capabilities, and discuss the right solution for
                your institution.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
                onClick={requestAccess}
              >
                Request a Demo
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-brand-foreground/40 bg-transparent text-brand-foreground hover:bg-brand-foreground/10"
                asChild
              >
                <Link to="/contact">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
