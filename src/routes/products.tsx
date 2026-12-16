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
    <section className="min-h-screen bg-[#F4F6FA] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3D3AE5]">
            Zean Software Suite
          </div>
          <h1 className="mt-2.5 font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Products built for Nepali institutions
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Select any product below to view its full capabilities, modules, and live preview.
          </p>
        </div>

        <div className="mt-12">
          <ProductCardGrid />
        </div>
      </div>
    </section>
  );
}
