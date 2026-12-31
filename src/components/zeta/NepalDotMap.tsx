import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { KATHMANDU_POINT, NEPAL_DOTS, NEPAL_VIEWBOX } from "./nepalDotGrid";

interface NepalDotMapProps {
  address?: string;
}

export function NepalDotMap({ address = "Chabahil-07, Kathmandu, Nepal" }: NepalDotMapProps) {
  const { x: kx, y: ky } = KATHMANDU_POINT;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `Zetabytes Nepal, ${address}`,
  )}`;

  // Leader line endpoint neatly above-right of Kathmandu inside the open eastern space
  const labelX = kx + 86;
  const labelY = ky - 86;

  return (
    <section
      data-header-theme="dark"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0E17] py-20 text-white sm:py-24"
    >
      {/* Subtle Ambient Royal Cobalt Spotlight Centered Behind Nepal */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 48% at 54% 58%, rgba(37, 99, 235, 0.16) 0%, rgba(10, 14, 23, 0) 72%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header (Matches Reference Screenshot) */}
        <div className="text-center">
          <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#38BDF8]">
            OUR PRESENCE
          </div>
          <h2 className="mt-2.5 font-heading text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
            Footprint
          </h2>
        </div>

        {/* Dot-Matrix Official Nepal Map */}
        <div className="mx-auto mt-8 max-w-5xl">
          <svg
            viewBox={`0 0 ${NEPAL_VIEWBOX.width} ${NEPAL_VIEWBOX.height}`}
            className="h-auto w-full select-none overflow-visible"
            role="img"
            aria-label={`Map of Nepal marking Zetabytes Nepal head office at ${address}`}
          >
            <defs>
              <radialGradient id="ktmHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.9" />
                <stop offset="30%" stopColor="#3B82F6" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
              </radialGradient>
              <filter id="ktmGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* 1,739 Official Nepal Dot-Matrix Coordinates */}
            <g>
              {NEPAL_DOTS.map(([x, y], idx) => {
                const dist = Math.hypot(x - kx, y - ky);
                const nearFactor = dist < 72 ? 1 - dist / 72 : 0;
                const fill = nearFactor > 0.35 ? "#60A5FA" : "#4A6FA5";
                const opacity = nearFactor > 0 ? 0.68 + nearFactor * 0.32 : 0.66;
                const radius = nearFactor > 0.45 ? 2.9 : 2.55;
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r={radius}
                    fill={fill}
                    opacity={opacity}
                  />
                );
              })}
            </g>

            {/* Soft Radial Glow Halo Around Kathmandu */}
            <circle cx={kx} cy={ky} r={44} fill="url(#ktmHalo)" />

            {/* Animated Expanding Pulse Rings */}
            <motion.circle
              cx={kx}
              cy={ky}
              r={8}
              fill="none"
              stroke="#60A5FA"
              strokeWidth={1.6}
              initial={{ r: 7, opacity: 0.85 }}
              animate={{ r: 34, opacity: 0 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.circle
              cx={kx}
              cy={ky}
              r={8}
              fill="none"
              stroke="#38BDF8"
              strokeWidth={1.2}
              initial={{ r: 7, opacity: 0.7 }}
              animate={{ r: 28, opacity: 0 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.9 }}
            />

            {/* Crisp Leader Line to Kathmandu Office Callout */}
            <polyline
              points={`${kx + 8},${ky - 8} ${kx + 46},${labelY} ${labelX},${labelY}`}
              fill="none"
              stroke="#60A5FA"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={labelX} cy={labelY} r={2.5} fill="#38BDF8" />

            {/* Clickable Kathmandu Office Callout Card Inside SVG */}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group cursor-pointer"
              aria-label={`Open ${address} in Google Maps`}
            >
              <g transform={`translate(${labelX + 8}, ${labelY - 26})`}>
                <rect
                  x={0}
                  y={0}
                  width={214}
                  height={52}
                  rx={12}
                  fill="#0F172A"
                  fillOpacity={0.92}
                  stroke="#3B82F6"
                  strokeOpacity={0.45}
                  strokeWidth={1.2}
                />
                <circle cx={20} cy={26} r={5} fill="#38BDF8" />
                <text
                  x={34}
                  y={22}
                  fill="#FFFFFF"
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
                >
                  Kathmandu Office
                </text>
                <text
                  x={34}
                  y={39}
                  fill="#94A3B8"
                  fontSize="11.2"
                  fontWeight="500"
                  fontFamily="Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
                >
                  {address.replace(/,\s*Nepal$/i, "")}
                </text>
              </g>
            </a>

            {/* Luminous Core Office Marker Dot */}
            <circle cx={kx} cy={ky} r={7.2} fill="#3B82F6" filter="url(#ktmGlow)" />
            <circle cx={kx} cy={ky} r={3.6} fill="#FFFFFF" />
          </svg>
        </div>

        {/* Bottom Centered Legend (Matches Reference Screenshot) */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-center text-sm">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-[#3B82F6] shadow-[0_0_12px_#38BDF8]"
            aria-hidden
          />
          <span className="font-semibold text-white">Kathmandu, Nepal</span>
          <span className="text-slate-500">·</span>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-[#38BDF8]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Head Office ({address})</span>
          </a>
        </div>
      </div>
    </section>
  );
}
