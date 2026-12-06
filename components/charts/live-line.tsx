"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

/** Deterministic pseudo-random so server and client render the same first frame. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function makeSeries(n: number, seed = 7, drift = 0.55, start = 50) {
  const rnd = seeded(seed);
  const out: number[] = [];
  let v = start;
  for (let i = 0; i < n; i++) {
    v += (rnd() - (1 - drift)) * 6;
    out.push(v);
  }
  return out;
}

function toPath(values: number[], w: number, h: number, pad = 4) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = w / (values.length - 1);
  const pts = values.map((v, i) => [i * step, pad + (h - pad * 2) * (1 - (v - min) / span)] as const);
  // Smooth with Catmull-Rom → cubic Bézier
  let d = `M${pts[0][0].toFixed(2)},${pts[0][1].toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`;
  }
  const last = pts[pts.length - 1];
  return { d, area: `${d} L${w},${h} L0,${h} Z`, last };
}

type LiveLineProps = {
  className?: string;
  points?: number;
  seed?: number;
  /** ms between new ticks; 0 = static */
  tick?: number;
  drift?: number;
  /** Show the gradient fill under the line */
  fill?: boolean;
  /** Draw-in on mount */
  draw?: boolean;
  /** Provide your own data instead of a random walk */
  data?: number[];
  strokeWidth?: number;
  /** Show pulsing dot at the latest value */
  dot?: boolean;
  tone?: "paper" | "auto";
};

/**
 * Lightweight responsive SVG line chart with a live random-walk feed.
 * Monochrome by default; with tone="auto" it turns green/red based on trend.
 */
export function LiveLine({
  className,
  points = 40,
  seed = 7,
  tick = 1600,
  drift = 0.55,
  fill = true,
  draw = true,
  data,
  strokeWidth = 1.6,
  dot = true,
  tone = "paper",
}: LiveLineProps) {
  const id = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const initial = useMemo(() => data ?? makeSeries(points, seed, drift), [data, points, seed, drift]);
  const [values, setValues] = useState(initial);

  useEffect(() => setValues(initial), [initial]);

  useEffect(() => {
    if (!tick || reduce || data) return;
    const t = setInterval(() => {
      setValues((v) => {
        const last = v[v.length - 1];
        const next = last + (Math.random() - (1 - drift)) * 6;
        return [...v.slice(1), next];
      });
    }, tick);
    return () => clearInterval(t);
  }, [tick, reduce, drift, data]);

  const W = 400;
  const H = 120;
  const { d, area, last } = toPath(values, W, H);
  const up = values[values.length - 1] >= values[0];
  const color =
    tone === "auto" ? (up ? "rgb(var(--success))" : "rgb(var(--error))") : "rgb(var(--foreground))";

  return (
    <div className={cn("relative h-full w-full", className)} aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <clipPath id={`c${id}`}>
            <motion.rect
              x="-10"
              y="-10"
              height={H + 20}
              initial={{ width: draw && !reduce ? 0 : W + 20 }}
              animate={{ width: W + 20 }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            />
          </clipPath>
          <linearGradient id={`g${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#c${id})`}>
        {fill && (
          <motion.path
            d={area}
            fill={`url(#g${id})`}
            style={{ transition: "d 0.8s ease-out" }}
            initial={draw && !reduce ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        )}
        <motion.path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          style={{ transition: "d 0.8s ease-out" }}
        />
        </g>
      </svg>
      {dot && (
        <motion.span
          className="absolute -ml-[4px] -mt-[4px] block h-2 w-2 rounded-full"
          style={{ background: color }}
          initial={false}
          animate={{ left: `${(last[0] / W) * 100}%`, top: `${(last[1] / H) * 100}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {!reduce && (
            <span className="absolute inset-0 animate-ping rounded-full" style={{ background: color, opacity: 0.6 }} />
          )}
        </motion.span>
      )}
    </div>
  );
}
