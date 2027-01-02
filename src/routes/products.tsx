import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Code2 } from "lucide-react";
import { SITE_URL } from "@/lib/site";
import { ProductCardGrid } from "@/components/zeta/ProductCardGrid";

export const Route = createFileRoute("/products")({
  component: ProductsLayout,
  head: () => ({
    meta: [
      { title: "Products — Shaurya Software & Portals | Zetabytes Nepal" },
      {
        name: "description",
        content:
          "Explore Shaurya Software (School Operation Management System) and branded Student & Parent Portals engineered by Zetabytes Nepal.",
      },
      { property: "og:title", content: "Shaurya Software & Products — Zetabytes Nepal" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/products` }],
  }),
});

function ProductsLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isIndex = pathname === "/products" || pathname === "/products/";

  if (!isIndex) return <Outlet />;

  return (
    <section className="min-h-[calc(100vh-78px)] bg-[#F6F8FB] py-10 dark:bg-[#05070C] sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#0B1324] dark:text-white sm:text-4xl">
            Products built for modern{" "}
            <span className="text-[#2563EB] dark:text-[#38BDF8]">Nepali institutions</span>
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
            Explore our flagship cloud platform,{" "}
            <span className="font-semibold text-[#2563EB] dark:text-[#38BDF8]">
              Shaurya Software
            </span>
            , along with{" "}
            <strong className="font-semibold text-[#0B1324] dark:text-white">
              companion portals
            </strong>
            —or partner with our Kathmandu team on{" "}
            <strong className="font-semibold text-[#0B1324] dark:text-white">
              custom software
            </strong>
            .
          </p>
        </div>

        <div className="mt-8">
          <ProductCardGrid />
        </div>

        {/* Custom Engineering Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200/80 bg-[#0A192F] p-6 text-white dark:border-white/10 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#38BDF8]">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold text-white">
                Need custom software or integrations?
              </h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-300/85 sm:text-sm">
                Beyond Shaurya Software, our Kathmandu engineers build tailored web apps, internal
                ERPs, mobile portals, and local payment integrations.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-white px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#0A192F] transition hover:bg-[#38BDF8] hover:text-[#070D19]"
          >
            Talk to engineering <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
