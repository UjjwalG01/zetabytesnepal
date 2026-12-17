import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Target, Heart, Rocket } from "lucide-react";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/about-us")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Us — Zetabytes Nepal" },
      {
        name: "description",
        content:
          "Zetabytes Nepal is a Kathmandu-based SaaS company building Shaurya Mobile, Shaurya School and companion apps for institutions across Nepal.",
      },
      { property: "og:title", content: "About Zetabytes Nepal" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/about-us` }],
  }),
});


function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            About Us
          </div>

          <h1 className="mt-2 font-heading text-4xl font-bold sm:text-5xl">
            Building smarter schools across Nepal
          </h1>

          <p className="mt-5 text-muted-foreground">
            <strong className="text-foreground">
              Zetabytes Nepal Pvt. Ltd.
            </strong>{" "}
            is a Nepal-based technology company developing{" "}
            <strong className="text-foreground">SHAURYA School</strong> —
            a modern, all-in-one school operations management platform.
            We help schools bring their academic, financial, administrative,
            and operational activities together through one integrated system.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="animate-fade-up">
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Our story
            </h2>

            <p className="mt-4 text-muted-foreground">
              Schools manage many interconnected responsibilities every day —
              from student records, attendance, examinations, and fee collection
              to staff administration, inventory, finance, and reporting.
              When these activities are managed through disconnected tools
              and manual processes, maintaining accurate information and
              coordinating daily operations becomes difficult.
            </p>

            <p className="mt-4 text-muted-foreground">
              We founded Zetabytes Nepal to address these challenges through
              practical, locally relevant technology. Our focus is to build
              software around the real operational needs of Nepali schools,
              rather than forcing institutions to adapt to complicated systems
              that do not fit their workflows.
            </p>

            <p className="mt-4 text-muted-foreground">
              This vision drives the development of SHAURYA School — a unified
              platform designed to simplify school management, improve
              information accessibility, and support better coordination
              across the institution.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Target,
                title: "Our mission",
                body: "Make modern, reliable school management technology accessible to educational institutions across Nepal.",
              },
              {
                icon: Heart,
                title: "Our values",
                body: "Customer-focused development, transparency, reliability, and continuous improvement.",
              },
              {
                icon: Rocket,
                title: "How we work",
                body: "We build practical technology through modular architecture, thoughtful design, and real operational requirements.",
              },
              {
                icon: CheckCircle2,
                title: "Our commitment",
                body: "Support schools throughout their digital transformation with dependable technology and local assistance.",
              },
            ].map((v) => {
              const Icon = v.icon;

              return (
                <div key={v.title} className="rounded-2xl border bg-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="mt-3 font-heading text-sm font-semibold">
                    {v.title}
                  </div>

                  <div className="mt-1 text-sm text-muted-foreground">
                    {v.body}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Overview */}
      <section className="border-y bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold">
              One platform for school operations
            </h2>

            <p className="mt-3 text-muted-foreground">
              SHAURYA brings essential school management functions together
              in one connected platform.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Academic Management",
                body: "Student records, enrollment, attendance, examinations, and academic activities.",
              },
              {
                title: "Finance & Fees",
                body: "Fee management, collections, financial records, and reporting.",
              },
              {
                title: "Administration",
                body: "Staff management, school administration, and institutional workflows.",
              },
              {
                title: "Operations & Reports",
                body: "Inventory, operational tools, documents, and management insights.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border bg-card p-5">
                <h3 className="font-heading font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Our vision for education technology
          </h2>

          <p className="mt-5 text-muted-foreground">
            We believe every school deserves access to technology that makes
            its work more organized, efficient, and transparent. Our vision
            is to contribute to a more digitally connected education sector
            in Nepal by building dependable software that grows with the
            needs of schools.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border bg-brand p-10 text-brand-foreground sm:p-14">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold">
                Let's transform school management together
              </h2>

              <p className="mt-2 text-brand-foreground/85">
                Discover how SHAURYA School can help bring your institution's
                operations together through one integrated platform.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
                asChild
              >
                <Link to="/contact">Contact us</Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-brand-foreground/40 bg-transparent text-brand-foreground hover:bg-brand-foreground/10"
                asChild
              >
                <Link to="/products">Explore SHAURYA</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

