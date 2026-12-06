"use client";

import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

const tape = [
  ["RELIANCE", "2,847.50", "+1.24"],
  ["TCS", "3,912.10", "-0.38"],
  ["HDFCBANK", "1,724.80", "+0.92"],
  ["INFY", "1,650.25", "+2.07"],
  ["ICICIBANK", "1,180.90", "+0.41"],
  ["SBIN", "820.50", "-1.12"],
  ["ITC", "455.70", "+0.18"],
  ["BHARTIARTL", "1,150.00", "+1.66"],
  ["LT", "3,280.00", "-0.27"],
  ["MARUTI", "10,500.00", "+0.73"],
  ["TITAN", "3,150.00", "-0.54"],
  ["SUNPHARMA", "1,180.00", "+1.02"],
];

const words = ["Learn", "Quiz", "Practice", "Invest", "Compound", "Repeat"];

export function TickerTape() {
  return (
    <section aria-label="Sample market prices" className="relative z-10 -mt-px space-y-0 border-y border-border bg-background">
      <Marquee pauseOnHover className="mask-fade-x py-3 [--duration:55s] [--gap:2.5rem]">
        {tape.map(([s, p, c]) => {
          const up = !c.startsWith("-");
          return (
            <span key={s} className="flex items-center gap-3 font-mono text-xs">
              <span className="font-semibold text-foreground">{s}</span>
              <span className="text-muted-foreground tabular">₹{p}</span>
              <span className={cn("tabular", up ? "text-success" : "text-error")}>
                {up ? "▲" : "▼"} {c.replace("-", "")}%
              </span>
            </span>
          );
        })}
      </Marquee>
      <div className="border-t border-border">
        <Marquee reverse className="mask-fade-x py-6 [--duration:40s] [--gap:3rem]">
          {words.map((w) => (
            <span key={w} className="flex items-center gap-12 text-5xl font-semibold tracking-[-0.05em] text-foreground/90 sm:text-7xl">
              {w}
              <span className="text-2xl text-muted-foreground sm:text-4xl">✳</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
