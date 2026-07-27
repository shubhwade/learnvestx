"use client";

import { useAnimatedNumber } from "@/hooks/use-animated-number";

/**
 * Declarative animated number for currency / counts in the dashboard.
 * Smoothly ticks from the previous value to `value`, matching the landing
 * page's live-data feel. Honors prefers-reduced-motion (snaps instantly).
 *
 * @example
 *   <AnimatedNumber value={portfolio.totalValue} format={formatCurrency} />
 *   <AnimatedNumber value={stats.lessonsCompleted} className="font-mono" />
 */
type AnimatedNumberProps = {
  value: number;
  /** Optional formatter (e.g. currency or grouping). */
  format?: (n: number) => string;
  /** Animation duration in ms. */
  duration?: number;
  className?: string;
};

export function AnimatedNumber({
  value,
  format,
  duration = 600,
  className,
}: AnimatedNumberProps) {
  const display = useAnimatedNumber(value, duration);
  const text = format ? format(display) : Math.round(display).toLocaleString("en-IN");
  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {text}
    </span>
  );
}
