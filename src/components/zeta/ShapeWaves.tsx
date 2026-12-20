import { useEffect, useRef, useState } from "react";
import "./ShapeWaves.css";

const TIME_RATE = 0.22;
const SIMULATION_STEP = 1 / 60;
const WAVE_SPEED = 0.42;
const WAVE_FRICTION = 0.94;
const WAVE_DECAY = 0.972;
const SETTLED_THRESHOLD = 0.008;

export interface ShapeWavesProps {
  text?: string;
  fontFamily?: string;
  fontWeight?: number;
  textSize?: number;
  shapes?: "mixed" | "squares" | "circles" | "triangles";
  cellSize?: number;
  dotSize?: number;
  color?: string;
  hoverColor?: string;
  backgroundColor?: string;
  speed?: number;
  scale?: number;
  contrast?: number;
  brightness?: number;
  flow?: number;
  direction?: number;
  fade?: number;
  interactive?: boolean;
  splashRadius?: number;
  splashStrength?: number;
  glow?: number;
  intro?: boolean;
  introDuration?: number;
  introKey?: number;
  paused?: boolean;
  onError?: (error: Error) => void;
  className?: string;
}

function parseHex(hex: string, fallback: string): [number, number, number] {
  const src = (hex || fallback).trim().replace(/^#/, "");
  const full =
    src.length === 3
      ? src
          .split("")
          .map((c) => c + c)
          .join("")
      : src.length === 6
        ? src
        : fallback.replace(/^#/, "");
  return [
    parseInt(full.slice(0, 2), 16) || 0,
    parseInt(full.slice(2, 4), 16) || 0,
    parseInt(full.slice(4, 6), 16) || 0,
  ];
}

// Fast integer bit-mix hash (no Math.sin overhead)
function hash3(ix: number, iy: number, iz: number): number {
  let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function noise3(x: number, y: number, z: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  let fx = x - ix;
  let fy = y - iy;
  let fz = z - iz;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  fz = fz * fz * (3 - 2 * fz);

  const n000 = hash3(ix, iy, iz);
  const n100 = hash3(ix + 1, iy, iz);
  const n010 = hash3(ix, iy + 1, iz);
  const n110 = hash3(ix + 1, iy + 1, iz);
  const n001 = hash3(ix, iy, iz + 1);
  const n101 = hash3(ix + 1, iy, iz + 1);
  const n011 = hash3(ix, iy + 1, iz + 1);
  const n111 = hash3(ix + 1, iy + 1, iz + 1);

  const nx00 = n000 + (n100 - n000) * fx;
  const nx10 = n010 + (n110 - n010) * fx;
  const nx01 = n001 + (n101 - n001) * fx;
  const nx11 = n011 + (n111 - n011) * fx;

  const nxy0 = nx00 + (nx10 - nx00) * fy;
  const nxy1 = nx01 + (nx11 - nx01) * fy;

  return nxy0 + (nxy1 - nxy0) * fz;
}

export default function ShapeWaves({
  text = "</>",
  fontFamily = 'Geist, "Geist Sans", system-ui, sans-serif',
  fontWeight = 500,
  textSize = 0.6,
  shapes = "mixed",
  cellSize = 14,
  dotSize = 0.75,
  color = "#929292",
  hoverColor = "#ffffff",
  backgroundColor = "#0b0b0c",
  speed = 1,
  scale = 1,
  contrast = 1,
  brightness = 0.4,
  flow = 0,
  direction = 0,
  fade = 0.25,
  interactive = true,
  splashRadius = 40,
  splashStrength = 0.4,
  intro = true,
  introDuration = 1.6,
  paused = false,
  className = "",
}: ShapeWavesProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const baseRgb = parseHex(color, "#929292");
    const hoverRgb = parseHex(hoverColor, "#ffffff");
    const bgRgb = parseHex(backgroundColor, "#0b0b0c");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Precompute quantized color LUT (16 brightness levels × 8 hover levels) to eliminate per-cell string allocs
    const ALPHA_STEPS = 12;
    const HOVER_STEPS = 8;
    const colorLut: string[] = new Array(ALPHA_STEPS * HOVER_STEPS);
    for (let h = 0; h < HOVER_STEPS; h++) {
      const ht = h / (HOVER_STEPS - 1);
      const tr = baseRgb[0] + (hoverRgb[0] - baseRgb[0]) * ht;
      const tg = baseRgb[1] + (hoverRgb[1] - baseRgb[1]) * ht;
      const tb = baseRgb[2] + (hoverRgb[2] - baseRgb[2]) * ht;
      for (let a = 0; a < ALPHA_STEPS; a++) {
        const at = (a / (ALPHA_STEPS - 1)) * (0.55 + 0.45 * ht);
        const r = Math.round(bgRgb[0] + (tr - bgRgb[0]) * at);
        const g = Math.round(bgRgb[1] + (tg - bgRgb[1]) * at);
        const b = Math.round(bgRgb[2] + (tb - bgRgb[2]) * at);
        colorLut[h * ALPHA_STEPS + a] = `rgb(${r},${g},${b})`;
      }
    }

    let disposed = false;
    let frameId = 0;
    let width = 1;
    let height = 1;
    let cols = 1;
    let rows = 1;
    const effectiveCell = Math.max(12, cellSize);
    let cellPx = effectiveCell;
    let originY = 0;

    let maskBits = new Uint8Array(1);
    let alphaTable = new Float32Array(1);
    let radialTable = new Float32Array(1);
    let charges = new Float32Array(1);
    let heights = new Float32Array(1);
    let prevHeights = new Float32Array(1);
    let chargesActive = false;
    let simBacklog = 0;

    let time = 0;
    let lastTime = 0;
    let lastDrawTime = 0;
    let coveredByScroll = false;
    const introStart = performance.now();
    let bounds: DOMRect | null = null;
    const pointer = { x: 0, y: 0, at: 0, inside: false };

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });

    const buildMaskAndTables = () => {
      const total = cols * rows;
      maskBits = new Uint8Array(total);
      alphaTable = new Float32Array(total);
      radialTable = new Float32Array(total);

      const start = Math.max(0, 1 - fade * 2.1);
      const denom = Math.max(0.01, 1 - start);

      for (let r = 0; r < rows; r++) {
        const ny = ((originY + (r + 0.5) * cellPx) / height) * 2 - 1;
        const base = r * cols;
        for (let c = 0; c < cols; c++) {
          const nx = (((c + 0.5) * cellPx) / width) * 2 - 1;
          const rad = Math.hypot(nx, ny) * 0.72;
          radialTable[base + c] = rad;
          alphaTable[base + c] =
            fade > 0 && rad > start ? Math.max(0, 1 - (rad - start) / denom) : 1;
        }
      }

      const trimmed = text.trim();
      if (!trimmed || !maskCtx) return;

      maskCanvas.width = cols;
      maskCanvas.height = rows;
      maskCtx.fillStyle = "#000";
      maskCtx.fillRect(0, 0, cols, rows);

      let fontPx = Math.max(8, textSize * rows);
      maskCtx.font = `${fontWeight} ${fontPx}px ${fontFamily}`;
      const measured = maskCtx.measureText(trimmed).width;
      const maxW = cols * 0.78;
      if (measured > maxW) {
        fontPx = Math.max(8, (fontPx * maxW) / measured);
        maskCtx.font = `${fontWeight} ${fontPx}px ${fontFamily}`;
      }
      maskCtx.textAlign = "center";
      maskCtx.textBaseline = "middle";
      maskCtx.fillStyle = "#fff";
      maskCtx.fillText(trimmed, cols * 0.68, rows * 0.52);

      const img = maskCtx.getImageData(0, 0, cols, rows).data;
      for (let i = 0; i < total; i++) {
        maskBits[i] = img[i * 4] > 128 ? 1 : 0;
      }
    };

    const resize = () => {
      bounds = null;
      width = Math.max(1, root.clientWidth);
      height = Math.max(1, root.clientHeight);
      // 1x DPR for background canvas keeps GPU/CPU rasterization ultra-fast
      canvas.width = width;
      canvas.height = height;

      const nextCols = Math.max(1, Math.round(width / effectiveCell));
      cellPx = width / nextCols;
      const nextRows = Math.max(1, Math.floor(height / cellPx));
      originY = (height - nextRows * cellPx) / 2;

      cols = nextCols;
      rows = nextRows;
      charges = new Float32Array(cols * rows);
      heights = new Float32Array(cols * rows);
      prevHeights = new Float32Array(cols * rows);
      chargesActive = false;
      buildMaskAndTables();
    };

    const splash = (x: number, y: number, strength: number) => {
      const sigma = Math.max(0.8, (splashRadius / cellPx) * 0.5);
      const reach = Math.ceil(sigma * 2.5);
      const cx = x / cellPx - 0.5;
      const cy = (y - originY) / cellPx - 0.5;
      const minR = Math.max(0, Math.floor(cy - reach));
      const maxR = Math.min(rows - 1, Math.ceil(cy + reach));
      const minC = Math.max(0, Math.floor(cx - reach));
      const maxC = Math.min(cols - 1, Math.ceil(cx + reach));
      for (let r = minR; r <= maxR; r++) {
        const dy = r - cy;
        for (let c = minC; c <= maxC; c++) {
          const dx = c - cx;
          const bump = strength * Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
          const idx = r * cols + c;
          heights[idx] = Math.min(1.2, heights[idx] + bump);
        }
      }
      chargesActive = true;
    };

    const stepRipples = () => {
      const lastC = cols - 1;
      const lastR = rows - 1;
      let peak = 0;
      for (let r = 0; r < rows; r++) {
        const up = (r === 0 ? r : r - 1) * cols;
        const down = (r === lastR ? r : r + 1) * cols;
        const base = r * cols;
        for (let c = 0; c < cols; c++) {
          const idx = base + c;
          const left = base + (c === 0 ? c : c - 1);
          const right = base + (c === lastC ? c : c + 1);
          const h = heights[idx];
          const lap = heights[left] + heights[right] + heights[up + c] + heights[down + c] - 4 * h;
          const vel = (h - prevHeights[idx]) * WAVE_FRICTION;
          const next = (h + vel + WAVE_SPEED * lap) * WAVE_DECAY;
          prevHeights[idx] = next;
          const ch = Math.min(1, Math.max(0, next));
          charges[idx] = ch;
          if (ch > peak) peak = ch;
        }
      }
      const swap = heights;
      heights = prevHeights;
      prevHeights = swap;
      return peak;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive || coveredByScroll) return;
      if (!bounds) bounds = root.getBoundingClientRect();
      const now = performance.now();
      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;
      const inside = x >= 0 && y >= 0 && x <= bounds.width && y <= bounds.height;
      if (inside) {
        const elapsed = pointer.inside ? Math.max(8, now - pointer.at) : 16;
        const dist = pointer.inside ? Math.hypot(x - pointer.x, y - pointer.y) : 0;
        const vel = (dist / elapsed) * 1000;
        splash(x, y, Math.min(1, 0.25 + vel * 0.0006) * splashStrength);
      }
      pointer.x = x;
      pointer.y = y;
      pointer.at = now;
      pointer.inside = inside;
    };

    const handleScroll = () => {
      bounds = null;
      const nowCovered = window.scrollY >= window.innerHeight - 10;
      if (coveredByScroll && !nowCovered && !frameId && !disposed) {
        lastTime = 0;
        frameId = requestAnimationFrame(render);
      }
      coveredByScroll = nowCovered;
    };

    const render = (now: number) => {
      frameId = 0;
      if (disposed || coveredByScroll || document.hidden) return;

      // Run at ~30fps when idle, 60fps when mouse ripples or intro are active
      const introActive =
        intro && !reduceMotion.matches && now - introStart < introDuration * 1100;
      const minInterval = chargesActive || introActive ? 16 : 33;
      if (lastDrawTime && now - lastDrawTime < minInterval) {
        frameId = requestAnimationFrame(render);
        return;
      }
      lastDrawTime = now;

      const dt = lastTime ? Math.min(0.1, (now - lastTime) / 1000) : 0;
      lastTime = now;

      if (!paused && speed > 0 && !reduceMotion.matches) {
        time += dt * TIME_RATE * speed;
      }

      if (chargesActive) {
        simBacklog = Math.min(simBacklog + dt, SIMULATION_STEP * 4);
        let peak = 1;
        while (simBacklog >= SIMULATION_STEP) {
          simBacklog -= SIMULATION_STEP;
          peak = stepRipples();
        }
        if (peak < SETTLED_THRESHOLD) {
          heights.fill(0);
          previousFillZero(prevHeights, charges);
          chargesActive = false;
        }
      }

      const introT =
        !intro || reduceMotion.matches
          ? 2
          : Math.min(2, ((now - introStart) / 1000 / Math.max(0.1, introDuration)) * 1.6);

      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      const angleRad = (direction * Math.PI) / 180;
      const driftX = Math.cos(angleRad) * flow * time * 8;
      const driftY = Math.sin(angleRad) * flow * time * 8;
      const freq = 1 / (12 * Math.max(0.2, scale));
      const maxRadius = cellPx * 0.5 * Math.min(0.92, Math.max(0.2, dotSize));
      const bias = 0.5 - (brightness - 0.5) * 0.4;
      const contrastMul = 2.4 * contrast;

      let lastFill = "";

      for (let r = 0; r < rows; r++) {
        const cy = originY + (r + 0.5) * cellPx;
        const nyFreq = (r + driftY) * freq + 78.2;
        const base = r * cols;
        for (let c = 0; c < cols; c++) {
          const idx = base + c;
          if (maskBits[idx]) continue;

          const alpha = alphaTable[idx];
          if (alpha <= 0.03) continue;

          let scaleMult = 1;
          if (introT < 1.55) {
            const p = Math.min(1, Math.max(0, (introT - radialTable[idx]) / 0.25));
            if (p <= 0.02) continue;
            scaleMult = p;
          }

          const n = noise3((c + driftX) * freq + 12.9, nyFreq, time);
          const tone = Math.min(0.999, Math.max(0, (n - bias) * contrastMul + 0.5));
          const band = (tone * 3) | 0;
          const ch = charges[idx];
          const stepped = (band + ((Math.min(0.999, ch) * 3) | 0)) % 3;

          let shapeType = 2 - stepped;
          let radius = maxRadius * scaleMult;
          if (shapes !== "mixed") {
            shapeType = shapes === "squares" ? 0 : shapes === "circles" ? 1 : 2;
            radius *= 0.45 + (stepped / 2) * 0.55;
          }

          const mixT = Math.min(1, Math.max(0, (ch - 0.12) / 0.7));
          const hIdx = Math.round(mixT * (HOVER_STEPS - 1));
          const aIdx = Math.round(alpha * (ALPHA_STEPS - 1));
          const fill = colorLut[hIdx * ALPHA_STEPS + aIdx];
          if (fill !== lastFill) {
            ctx.fillStyle = fill;
            lastFill = fill;
          }

          const cx = (c + 0.5) * cellPx;
          if (shapeType === 0) {
            ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
          } else if (shapeType === 1) {
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.moveTo(cx, cy - radius);
            ctx.lineTo(cx + radius, cy + radius);
            ctx.lineTo(cx - radius, cy + radius);
            ctx.fill();
          }
        }
      }

      frameId = requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (!document.hidden && !coveredByScroll && !frameId && !disposed) {
        lastTime = 0;
        frameId = requestAnimationFrame(render);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(root);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    resize();
    coveredByScroll = window.scrollY >= window.innerHeight - 10;
    setReady(true);
    if (!coveredByScroll) {
      frameId = requestAnimationFrame(render);
    }

    return () => {
      disposed = true;
      if (frameId) cancelAnimationFrame(frameId);
      ro.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [
    text,
    fontFamily,
    fontWeight,
    textSize,
    shapes,
    cellSize,
    dotSize,
    color,
    hoverColor,
    backgroundColor,
    speed,
    scale,
    contrast,
    brightness,
    flow,
    direction,
    fade,
    interactive,
    splashRadius,
    splashStrength,
    intro,
    introDuration,
    paused,
  ]);

  return (
    <div
      ref={rootRef}
      className={`shape-waves ${className}`}
      data-ready={ready}
      style={{ backgroundColor }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="shape-waves__canvas" />
    </div>
  );
}

function previousFillZero(a: Float32Array, b: Float32Array) {
  a.fill(0);
  b.fill(0);
}
