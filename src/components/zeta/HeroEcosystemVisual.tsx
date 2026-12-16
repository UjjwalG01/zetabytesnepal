import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Fingerprint,
  Wallet,
  Smartphone,
  LayoutDashboard,
  Activity,
  CheckCircle2,
} from "lucide-react";

type NodeId = "gates" | "billing" | "mobile" | "erp";

const NODES: {
  id: NodeId;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  telemetryTitle: string;
  telemetryDetail: string;
  telemetryMetric: string;
}[] = [
  {
    id: "gates",
    title: "Biometric & QR Gates",
    subtitle: "ZKTeco · RFID · Turnstiles",
    badge: "0.3s verify",
    icon: Fingerprint,
    telemetryTitle: "GATE #01 · PATAN FLAGSHIP",
    telemetryDetail: "Sanjay Rai verified via fingerprint · Membership active",
    telemetryMetric: "336 today",
  },
  {
    id: "billing",
    title: "eSewa & Khalti Billing",
    subtitle: "NPR Invoices · Auto Dues",
    badge: "Instant settle",
    icon: Wallet,
    telemetryTitle: "PAYMENT GATEWAY · ESEWA",
    telemetryDetail: "Invoice #INV-2041 reconciled · Receipt sent via SMS",
    telemetryMetric: "NPR 2,999",
  },
  {
    id: "mobile",
    title: "Member & Parent Apps",
    subtitle: "QR Pass · Homework · Alerts",
    badge: "iOS & Android",
    icon: Smartphone,
    telemetryTitle: "PARENT SMS & MOBILE SYNC",
    telemetryDetail: "Grade 10-A attendance published · 18 guardian alerts delivered",
    telemetryMetric: "96.8% rate",
  },
  {
    id: "erp",
    title: "Zean Cloud ERP",
    subtitle: "Fitness OS · School ERP",
    badge: "99.9% SLA",
    icon: LayoutDashboard,
    telemetryTitle: "CLOUD ENGINE · KATHMANDU",
    telemetryDetail: "45+ schools & 1,200+ gym members synced in real time",
    telemetryMetric: "18 cities",
  },
];

export function HeroEcosystemVisual() {
  const [activeId, setActiveId] = useState<NodeId>("gates");
  const [paused, setPaused] = useState(false);

  // Gently auto-cycle through connected system nodes when not hovered
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = NODES.findIndex((n) => n.id === prev);
        return NODES[(idx + 1) % NODES.length].id;
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeNode = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden rounded-[24px] border border-slate-200/90 bg-[#F8F9FD] p-5 shadow-[0_24px_64px_-28px_rgba(30,27,132,0.22)] sm:p-7"
    >
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.65]"
        style={{
          backgroundSize: "32px 32px",
          backgroundImage:
            "linear-gradient(to right, rgba(203,213,225,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(203,213,225,0.45) 1px, transparent 1px)",
        }}
        aria-hidden
      />

      {/* Soft brand radial ambient light */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3D3AE5]/12 blur-3xl"
        aria-hidden
      />

      {/* Top System Status Header */}
      <div className="relative flex items-center justify-between pb-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 shadow-2xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Zetabytes Connected Architecture
        </div>
        <span className="text-[11px] font-medium text-slate-400">Hover any node</span>
      </div>

      {/* Connected Circuit Architecture Diagram */}
      <div className="relative py-2">
        {/* Animated SVG Connection Lines (Desktop & Tablet) */}
        <svg
          viewBox="0 0 560 280"
          fill="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
          preserveAspectRatio="none"
          aria-hidden
        >
          {/* Base circuit paths from 4 corners to center (280, 140) */}
          {[
            { id: "gates", d: "M 135 66 C 210 66, 225 140, 280 140" },
            { id: "billing", d: "M 425 66 C 350 66, 335 140, 280 140" },
            { id: "mobile", d: "M 135 214 C 210 214, 225 140, 280 140" },
            { id: "erp", d: "M 425 214 C 350 214, 335 140, 280 140" },
          ].map((path) => {
            const isActive = activeId === path.id;
            return (
              <g key={path.id}>
                <path
                  d={path.d}
                  stroke={isActive ? "#3D3AE5" : "#CBD5E1"}
                  strokeWidth={isActive ? 2.2 : 1.5}
                  strokeDasharray={isActive ? "none" : "4 4"}
                  className="transition-all duration-300"
                />
                {isActive && (
                  <motion.path
                    d={path.d}
                    stroke="#10B981"
                    strokeWidth={3}
                    strokeLinecap="round"
                    initial={{ pathLength: 0.15, pathOffset: 0 }}
                    animate={{ pathOffset: [0, 1] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* 2x2 Connected Nodes + Center Core Hub */}
        <div className="relative grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-x-16 sm:gap-y-12">
          {NODES.map((node) => {
            const Icon = node.icon;
            const isActive = activeId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
                className={`group relative z-10 flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-[#3D3AE5] bg-white shadow-[0_14px_30px_-16px_rgba(61,58,229,0.35)] ring-1 ring-[#3D3AE5]/15"
                    : "border-slate-200/90 bg-white/90 hover:border-slate-300 hover:bg-white"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-[#3D3AE5] text-white"
                      : "bg-slate-100 text-slate-600 group-hover:bg-[#3D3AE5]/10 group-hover:text-[#3D3AE5]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[13.5px] font-bold text-slate-900">
                      {node.title}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[11.5px] text-slate-500">
                    {node.subtitle}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-emerald-500" : "bg-slate-400"
                      }`}
                    />
                    {node.badge}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Center Core Hub Badge (Desktop & Tablet) */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 sm:flex">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#3D3AE5]/25 bg-white shadow-[0_12px_32px_-8px_rgba(61,58,229,0.38)]">
            <motion.span
              animate={{ scale: [1, 1.28, 1], opacity: [0.35, 0, 0.35] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-2xl border-2 border-[#3D3AE5]"
            />
            <img src="/logo.png" alt="Zetabytes Core" className="h-7 w-auto object-contain" />
          </div>
        </div>
      </div>

      {/* Live Telemetry Event Bar */}
      <div className="relative mt-5 overflow-hidden rounded-xl border border-slate-200/90 bg-white px-4 py-3 shadow-2xs">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5">
              <Activity className="mt-0.5 h-4 w-4 shrink-0 text-[#3D3AE5]" />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#3D3AE5]">
                  {activeNode.telemetryTitle}
                </div>
                <div className="mt-0.5 text-xs font-medium text-slate-700">
                  {activeNode.telemetryDetail}
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {activeNode.telemetryMetric}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
