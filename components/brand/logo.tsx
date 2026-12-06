"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * LearnVestX mark.
 *
 * The "X" is two strokes crossing:
 *  - a bold rising arrow  → growth, the upside you learn to capture
 *  - a faint falling line → risk, the downside you learn to respect
 * The falling stroke passes *behind* the rising one (gap at the crossing),
 * so growth always sits on top of risk. Learn the downside, ride the upside.
 */
export const LOGO_PATHS = {
  rise: "M9 23 L23 9",
  arrow: "M15.5 9 H23 V16.5",
  fallA: "M9 9 L13.4 13.4",
  fallB: "M18.6 18.6 L23 23",
};

type MarkProps = {
  size?: number;
  className?: string;
  /** Draw strokes in on mount. */
  animated?: boolean;
  /** Render as a filled tile (paper bg, ink glyph) instead of a bare glyph. */
  tile?: boolean;
};

export function LogoMark({ size = 32, className, animated = false, tile = true }: MarkProps) {
  const reduce = useReducedMotion();
  const draw = animated && !reduce;
  const ease = [0.65, 0, 0.35, 1] as const;

  const stroke = (d: string, delay: number, width: number, opacity = 1) =>
    draw ? (
      <motion.path
        d={d}
        strokeWidth={width}
        strokeOpacity={opacity}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, delay, ease }}
      />
    ) : (
      <path d={d} strokeWidth={width} strokeOpacity={opacity} />
    );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {tile && <rect width="32" height="32" rx="9" className="fill-foreground" />}
      <g
        className={tile ? "stroke-background" : "stroke-current"}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {stroke(LOGO_PATHS.fallA, 0.05, 2.2, 0.45)}
        {stroke(LOGO_PATHS.fallB, 0.2, 2.2, 0.45)}
        {stroke(LOGO_PATHS.rise, 0.35, 3.2)}
        {stroke(LOGO_PATHS.arrow, 0.75, 3.2)}
      </g>
    </svg>
  );
}

export function Logo({
  className,
  size = 28,
  animated = false,
  showWordmark = true,
}: {
  className?: string;
  size?: number;
  animated?: boolean;
  showWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={size} animated={animated} />
      {showWordmark && (
        <span className="text-[17px] font-semibold tracking-[-0.03em] text-foreground">
          LearnVest<span className="text-muted-foreground">X</span>
        </span>
      )}
      {!showWordmark && <span className="sr-only">LearnVestX</span>}
    </span>
  );
}
