import { useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Fingerprint,
  GraduationCap,
  BookOpen,
  QrCode,
  CheckCircle2,
} from "lucide-react";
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

const PRODUCT_SPECS: Record<ProductSlug, ProductVisualSpec> = {
  "zean-fitness": {
    code: "01",
    verticalLabel: "GYM & CLUB OS",
    tagline: "Automate gate check-ins, PT rosters, and eSewa/Khalti renewals.",
    specs: ["ZKTeco / QR Gates", "Auto Renewals"],
    priceHint: "From NPR 1,999/mo",
    accent: "#3D3AE5",
    gradient: "linear-gradient(135deg, #10162F 0%, #1D2A6B 55%, #3D3AE5 100%)",
  },
  "zean-school": {
    code: "02",
    verticalLabel: "SCHOOL ERP",
    tagline: "Run admissions, parent SMS attendance, marksheets, and fee ledgers.",
    specs: ["NEB / GPA Grading", "Parent SMS"],
    priceHint: "From NPR 3,999/mo",
    accent: "#0F766E",
    gradient: "linear-gradient(135deg, #0D1B2A 0%, #1B3A4B 55%, #0F766E 100%)",
  },
  "student-portal": {
    code: "03",
    verticalLabel: "CAMPUS PORTAL",
    tagline: "White-labeled web & mobile access for students and guardians.",
    specs: ["Homework & Results", "Online Receipts"],
    priceHint: "From NPR 1,999/mo",
    accent: "#1E1B84",
    gradient: "linear-gradient(135deg, #18181B 0%, #312E81 60%, #4F46E5 100%)",
  },
  "zean-member-app": {
    code: "04",
    verticalLabel: "MEMBER MOBILE",
    tagline: "Digital QR entry passes, class bookings, and workout streaks.",
    specs: ["Instant QR Entry", "In-App Renewals"],
    priceHint: "From NPR 1,499/mo",
    accent: "#059669",
    gradient: "linear-gradient(135deg, #090D16 0%, #1E293B 55%, #059669 100%)",
  },
};

export function ProductCardGrid() {
  const { data: cms } = useCmsBootstrap();
  const { activeSlug, isTransitioning } = useProductTransition();

  const items =
    cms?.products && cms.products.length > 0
      ? cms.products.map((p) => {
          const slug = p.slug as ProductSlug;
          const base = PRODUCT_SPECS[slug] ?? PRODUCT_SPECS["zean-fitness"];
          return {
            slug,
            name: p.name,
            tagline: p.short_desc || base.tagline,
            priceHint: p.starting_price_label || base.priceHint,
            coverImageUrl: p.cover_image_url,
            spec: base,
          };
        })
      : PRODUCTS.map((p) => {
          const base = PRODUCT_SPECS[p.slug];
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

  const handleOpen = () => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    openProductWithTransition({
      slug,
      title: name,
      accent: spec.accent,
      gradient: spec.gradient,
      imageUrl: coverImageUrl,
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
      className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#3D3AE5]/50 hover:shadow-[0_18px_40px_-20px_rgba(30,27,132,0.22)]"
    >
      {/* Top Architectural Index Row */}
      <div>
        <div className="flex items-center justify-between pb-4">
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#3D3AE5]">
            {spec.code}
          </span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">
            {spec.verticalLabel}
          </span>
        </div>

        {/* Inset Framed Domain-Native Micro-UI Preview */}
        <div className="relative h-36 w-full overflow-hidden rounded-xl border border-slate-200/80 bg-[#F6F7FB]">
          {coverImageUrl ? (
            <img
              src={coverImageUrl}
              alt={name}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <MicroUiArtifact slug={slug} />
          )}
        </div>

        {/* Title & Concise Narrative */}
        <h3 className="mt-5 font-heading text-[19px] font-bold tracking-tight text-[#0D0E12] transition-colors group-hover:text-[#3D3AE5]">
          {name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-500">
          {tagline}
        </p>

        {/* Minimal Spec Line (No pill clutter) */}
        <div className="mt-4 flex items-center gap-2 font-mono text-[10.5px] text-slate-500">
          <span className="truncate">{spec.specs[0]}</span>
          <span className="text-slate-300" aria-hidden>
            |
          </span>
          <span className="truncate">{spec.specs[1]}</span>
        </div>
      </div>

      {/* Bottom Price + Circular Action Button */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="font-mono text-[11.5px] font-medium text-slate-700">{priceHint}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition-all duration-200 group-hover:border-[#3D3AE5] group-hover:bg-[#3D3AE5] group-hover:text-white">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.article>
  );
}

/* Each product gets its own authentic miniature interface artifact */
function MicroUiArtifact({ slug }: { slug: ProductSlug }) {
  if (slug === "zean-fitness") {
    return (
      <div className="flex h-full flex-col justify-between p-3.5 transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#3D3AE5]/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#3D3AE5]">
            <Fingerprint className="h-3 w-3" /> GATE #01
          </span>
          <span className="font-mono text-[9.5px] text-emerald-600">● 0.3s OK</span>
        </div>
        <div className="rounded-lg border border-slate-200/80 bg-white p-2.5 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-800">
            <span>Sanjay Rai</span>
            <span className="font-mono text-[10px] text-emerald-600">ACTIVE</span>
          </div>
          <div className="mt-2 flex items-end gap-1">
            {[40, 65, 52, 80, 72, 95, 88].map((h, i) => (
              <span
                key={i}
                style={{ height: `${Math.round(h * 0.24)}px` }}
                className={`flex-1 rounded-xs ${i === 5 ? "bg-[#3D3AE5]" : "bg-slate-200"}`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (slug === "zean-school") {
    return (
      <div className="flex h-full flex-col justify-between p-3.5 transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-teal-600/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-teal-700">
            <GraduationCap className="h-3 w-3" /> GRADE 10-A
          </span>
          <span className="font-mono text-[9.5px] text-slate-400">10:15 AM</span>
        </div>
        <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-white p-2.5 shadow-2xs">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-slate-800">Attendance</span>
            <span className="font-mono text-[11px] font-bold text-teal-700">96.8%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div className="h-full w-[94%] rounded-full bg-teal-600" />
          </div>
          <div className="flex items-center gap-1 font-mono text-[9.5px] text-slate-500">
            <CheckCircle2 className="h-3 w-3 text-emerald-500" /> Parent SMS alerts sent
          </div>
        </div>
      </div>
    );
  }

  if (slug === "student-portal") {
    return (
      <div className="flex h-full flex-col justify-between p-3.5 transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-600/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-indigo-700">
            <BookOpen className="h-3 w-3" /> TERM 2
          </span>
          <span className="font-mono text-[9.5px] text-emerald-600">FEE PAID</span>
        </div>
        <div className="rounded-lg border border-slate-200/80 bg-white p-2.5 shadow-2xs">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] font-semibold text-slate-800">Aarav Shrestha</span>
            <span className="font-mono text-xs font-bold text-[#1E1B84]">GPA 3.85</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-1.5 font-mono text-[9.5px] text-slate-500">
            <span>Receipt #8801</span>
            <span className="text-indigo-600">eSewa ✓</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between p-3.5 transition-transform duration-300 group-hover:scale-[1.02]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-700">
          <QrCode className="h-3 w-3" /> QR PASS
        </span>
        <span className="font-mono text-[9.5px] text-slate-400">14d STREAK</span>
      </div>
      <div className="flex items-center justify-between gap-2.5 rounded-lg border border-slate-200/80 bg-white p-2.5 shadow-2xs">
        <div>
          <div className="text-[11px] font-semibold text-slate-800">Digital Entry</div>
          <div className="mt-0.5 font-mono text-[9.5px] text-slate-500">Valid · Premium</div>
        </div>
        <div className="grid h-9 w-9 shrink-0 grid-cols-3 gap-0.5 rounded bg-slate-900 p-1.5">
          <span className="bg-white" />
          <span className="bg-white/25" />
          <span className="bg-white" />
          <span className="bg-white/25" />
          <span className="bg-emerald-400" />
          <span className="bg-white/25" />
          <span className="bg-white" />
          <span className="bg-white" />
          <span className="bg-white/25" />
        </div>
      </div>
    </div>
  );
}
