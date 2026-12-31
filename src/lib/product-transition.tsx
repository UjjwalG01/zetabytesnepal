import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductSlug } from "@/lib/site";

export interface TransitionCardSnapshot {
  slug: ProductSlug;
  title: string;
  accent: string;
  gradient: string;
  imageUrl?: string | null;
  rect: { top: number; left: number; width: number; height: number };
}

interface ProductTransitionContextValue {
  activeSlug: ProductSlug | null;
  isTransitioning: boolean;
  openProductWithTransition: (snapshot: TransitionCardSnapshot) => void;
}

const ProductTransitionContext = createContext<ProductTransitionContextValue | null>(null);

export function ProductTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [snapshot, setSnapshot] = useState<TransitionCardSnapshot | null>(null);
  const [phase, setPhase] = useState<"idle" | "expanding" | "curtain" | "revealing">("idle");

  const openProductWithTransition = useCallback(
    (snap: TransitionCardSnapshot) => {
      setSnapshot(snap);
      setPhase("expanding");

      // Phase 1 -> 2: Card expands to full-bleed, then dark obsidian curtain settles
      window.setTimeout(() => {
        setPhase("curtain");
      }, 360);

      // Navigate while screen is covered by the dark obsidian canvas
      window.setTimeout(() => {
        navigate({ to: "/products/$slug", params: { slug: snap.slug } });
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        setPhase("revealing");
      }, 640);

      // Cleanly unmount overlay once detail page is revealed
      window.setTimeout(() => {
        setPhase("idle");
        setSnapshot(null);
      }, 1050);
    },
    [navigate],
  );

  return (
    <ProductTransitionContext.Provider
      value={{
        activeSlug: snapshot?.slug ?? null,
        isTransitioning: phase !== "idle",
        openProductWithTransition,
      }}
    >
      {children}

      {/* Full-screen Lusion-style shared-element transition overlay */}
      <AnimatePresence>
        {snapshot && phase !== "idle" && (
          <motion.div
            key="lusion-transition-layer"
            initial={{ opacity: 1 }}
            animate={{ opacity: phase === "revealing" ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
          >
            {/* Crisp light backdrop that fades in behind the expanding card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "expanding" ? 0.85 : 1 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0 bg-[#F4F6FA] dark:bg-[#05070C]"
            />

            {/* Expanding card from exact clicked DOMRect to full viewport */}
            <motion.div
              initial={{
                top: snapshot.rect.top,
                left: snapshot.rect.left,
                width: snapshot.rect.width,
                height: snapshot.rect.height,
                borderRadius: 20,
              }}
              animate={{
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                borderRadius: 0,
              }}
              transition={{ duration: 0.56, ease: [0.76, 0, 0.24, 1] }}
              style={{ position: "fixed" }}
              className="overflow-hidden"
            >
              <div
                className="relative h-full w-full"
                style={{ background: snapshot.gradient }}
              >
                {snapshot.imageUrl && (
                  <img
                    src={snapshot.imageUrl}
                    alt={snapshot.title}
                    className="h-full w-full object-cover"
                  />
                )}
                {/* Smooth light editorial veil sweeping over the expanded visual */}
                <motion.div
                  initial={{ opacity: 0.08 }}
                  animate={{ opacity: phase === "expanding" ? 0.35 : 0.96 }}
                  transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute inset-0 bg-[#F4F6FA] dark:bg-[#05070C]"
                />
                {/* Subtle centered product wordmark pulse during handoff */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: phase === "curtain" ? 1 : 0,
                    y: phase === "curtain" ? 0 : -8,
                  }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="font-heading text-2xl font-bold tracking-tight text-[#0D0E12] dark:text-white sm:text-4xl">
                    {snapshot.title}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ProductTransitionContext.Provider>
  );
}

export function useProductTransition() {
  const ctx = useContext(ProductTransitionContext);
  if (!ctx) {
    throw new Error("useProductTransition must be used within ProductTransitionProvider");
  }
  return ctx;
}
