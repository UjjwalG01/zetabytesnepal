import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site";
import { ProductCardGrid } from "@/components/zeta/ProductCardGrid";

export const Route = createFileRoute("/products")({
  component: ProductsLayout,
  head: () => ({
    meta: [
      { title: "Products — Zean Software Suite | Zetabytes Nepal" },
      {
        name: "description",
        content:
          "Explore the Zean Software Suite: Zean Fitness, Zean School, Student Portal and Member App from Zetabytes Nepal.",
      },
      { property: "og:title", content: "Zean Software Suite — Zetabytes Nepal" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/products` }],
  }),
});

function ProductsLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isIndex = pathname === "/products" || pathname === "/products/";

  if (!isIndex) return <Outlet />;

  return (
    <section className="min-h-[calc(100vh-78px)] bg-[#F4F6FA] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
            Zetabytes Software Suite
          </div>
          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Products built for modern organizations
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Select any product below to view its full capabilities, modules, and live preview.
          </p>
        </div>

        <div className="mt-8">
          <ProductCardGrid />
        </div>
      </div>
    </section>
  );
}
