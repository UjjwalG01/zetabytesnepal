import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, BookOpen, CheckCircle2 } from "lucide-react";
import { PRODUCTS, type ProductSlug } from "@/lib/site";
import { useCmsBootstrap } from "@/lib/cms";
import { useProductTransition } from "@/lib/product-transition";

type ProductVisualSpec = {
  code: string;
  verticalLabel: string;
  tagline: string;
  specs: [string, string];
  priceHint: string;
  accent: string;
  gradient: string;
};

const PRODUCT_SPECS: Record<string, ProductVisualSpec> = {
  "zean-school": {
    code: "01",
    verticalLabel: "SCHOOL MANAGEMENT",
    tagline: "Run admissions, parent SMS attendance, marksheets, and fee ledgers.",
    specs: ["NEB / GPA Grading", "Parent SMS"],
    priceHint: "From NPR 3,999/mo",
    accent: "#2563EB",
    gradient: "linear-gradient(135deg, #071222 0%, #0A192F 55%, #2563EB 100%)",
  },
  "student-portal": {
    code: "02",
    verticalLabel: "CAMPUS PORTAL",
    tagline: "White-labeled web & mobile access for students and guardians.",
    specs: ["Homework & Results", "Online Receipts"],
    priceHint: "From NPR 1,999/mo",
    accent: "#0A192F",
    gradient: "linear-gradient(135deg, #0A192F 0%, #112240 60%, #2563EB 100%)",
  },
};

export function ProductCardGrid() {
  const { data: cms } = useCmsBootstrap();
  const { activeSlug, isTransitioning } = useProductTransition();

  const items =
    cms?.products && cms.products.length > 0
      ? cms.products.map((p, idx) => {
          const slug = p.slug as ProductSlug;
          const isPortal = slug.includes("portal") || p.name.toLowerCase().includes("portal");
          const fallback = isPortal
            ? PRODUCT_SPECS["student-portal"]
            : PRODUCT_SPECS["zean-school"];
          const rawCategory = (p.category || "").trim();
          const isGenericCategory =
            !rawCategory || /^saas(\s+platform)?$|^software$/i.test(rawCategory);
          const spec: ProductVisualSpec = {
            ...fallback,
            code: p.code || String(idx + 1).padStart(2, "0"),
            verticalLabel: isGenericCategory ? fallback.verticalLabel : rawCategory.toUpperCase(),
            specs: [p.highlights?.[0] || fallback.specs[0], p.highlights?.[1] || fallback.specs[1]],
          };
          return {
            slug,
            name: p.name,
            tagline: p.short_desc || fallback.tagline,
            priceHint: p.starting_price_label || fallback.priceHint,
            coverImageUrl: p.cover_image_url,
            spec,
          };
        })
      : PRODUCTS.map((p) => {
          const base = PRODUCT_SPECS[p.slug] ?? PRODUCT_SPECS["zean-school"];
          return {
            slug: p.slug,
            name: p.name,
            tagline: base.tagline,
            priceHint: base.priceHint,
            coverImageUrl: null as string | null,
            spec: base,
          };
        });

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, idx) => (
        <ZetaProductCard
          key={item.slug}
          index={idx}
          slug={item.slug}
          name={item.name}
          tagline={item.tagline}
          priceHint={item.priceHint}
          coverImageUrl={item.coverImageUrl}
          spec={item.spec}
          dimmed={isTransitioning && activeSlug !== item.slug}
        />
      ))}
    </div>
  );
}

function ZetaProductCard({
  index,
  slug,
  name,
  tagline,
  priceHint,
  coverImageUrl,
  spec,
  dimmed,
}: {
  index: number;
  slug: ProductSlug;
  name: string;
  tagline: string;
  priceHint: string;
  coverImageUrl: string | null;
  spec: ProductVisualSpec;
  dimmed: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { openProductWithTransition } = useProductTransition();
  const isPortal = slug.includes("portal") || name.toLowerCase().includes("portal");
  const displayImageUrl = coverImageUrl || (!isPortal ? "/product-shaurya-desk.jpg" : null);

  const handleOpen = () => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    openProductWithTransition({
      slug,
      title: name,
      accent: spec.accent,
      gradient: spec.gradient,
      imageUrl: displayImageUrl,
      rect: {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      },
    });
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 18 }}
      animate={{
        opacity: dimmed ? 0.35 : 1,
        scale: dimmed ? 0.97 : 1,
        y: 0,
      }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      onClick={handleOpen}
      className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/45 hover:shadow-[0_18px_40px_-20px_rgba(10,25,47,0.22)] dark:border-white/12 dark:bg-[#101622] dark:hover:border-[#38BDF8]/45 dark:hover:shadow-[0_20px_44px_-20px_rgba(0,0,0,0.65)]"
    >
      {/* Top Architectural Index Row */}
      <div>
        <div className="flex items-center justify-between pb-3">
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2563EB] dark:text-[#38BDF8]">
            {spec.code}
          </span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">
            {spec.verticalLabel}
          </span>
        </div>

        {/* Inset Framed Product Picture / Micro-UI Preview */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-[#F6F7FB] dark:border-white/12 dark:bg-[#081326]">
          {displayImageUrl ? (
            <img
              src={displayImageUrl}
              alt={name}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <MicroUiArtifact slug={slug} />
          )}
        </div>

        {/* Title & Concise Narrative */}
        <h3 className="mt-4 font-heading text-[18px] font-bold tracking-tight text-[#0D0E12] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#38BDF8]">
          {name}
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-500 dark:text-slate-300">
          {tagline}
        </p>

        {/* Minimal Spec Line (No pill clutter) */}
        <div className="mt-3 flex items-center gap-2 font-mono text-[10.5px] text-slate-500 dark:text-slate-300">
          <span className="truncate">{spec.specs[0]}</span>
          <span className="text-slate-300 dark:text-slate-600" aria-hidden>
            |
          </span>
          <span className="truncate">{spec.specs[1]}</span>
        </div>
      </div>

      {/* Bottom Price + Circular Action Button */}
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-white/12">
        <span className="font-mono text-[11.5px] font-medium text-slate-700 dark:text-slate-200">
          {priceHint}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-200 group-hover:border-[#0A192F] group-hover:bg-[#0A192F] group-hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:group-hover:border-[#38BDF8] dark:group-hover:bg-[#38BDF8] dark:group-hover:text-[#060D1A]">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.article>
  );
}

/* Each product gets its own authentic miniature interface artifact */
function MicroUiArtifact({ slug }: { slug: ProductSlug }) {
  if (slug.includes("portal")) {
    return (
      <div className="flex h-full flex-col justify-between p-3.5 transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB]/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#2563EB]">
            <BookOpen className="h-3 w-3" /> TERM 2
          </span>
          <span className="font-mono text-[9.5px] text-emerald-600">FEE PAID</span>
        </div>
        <div className="rounded-lg border border-slate-200/80 bg-white p-2.5 shadow-2xs">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] font-semibold text-slate-800">Aarav Shrestha</span>
            <span className="font-mono text-xs font-bold text-[#0A192F]">GPA 3.85</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-1.5 font-mono text-[9.5px] text-slate-500">
            <span>Receipt #8801</span>
            <span className="text-[#2563EB]">Paid ✓</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between p-3.5 transition-transform duration-300 group-hover:scale-[1.02]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB]/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#2563EB]">
          <GraduationCap className="h-3 w-3" /> GRADE 10-A
        </span>
        <span className="font-mono text-[9.5px] text-slate-400">10:15 AM</span>
      </div>
      <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-white p-2.5 shadow-2xs">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-slate-800">Attendance</span>
          <span className="font-mono text-[11px] font-bold text-[#2563EB]">96.8%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[94%] rounded-full bg-[#2563EB]" />
        </div>
        <div className="flex items-center gap-1 font-mono text-[9.5px] text-slate-500">
          <CheckCircle2 className="h-3 w-3 text-emerald-500" /> Parent SMS alerts sent
        </div>
      </div>
    </div>
  );
}
