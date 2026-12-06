"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Home, LineChart, Trophy, Wallet } from "lucide-react";
import { LiveLine } from "@/components/charts/live-line";
import { useTicker } from "@/components/motion/primitives";
import { LogoMark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

const inr = (n: number, d = 2) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });

const holdings = [
  { s: "RELIANCE", q: 12, base: 2847.5 },
  { s: "TCS", q: 6, base: 3912.1 },
  { s: "HDFCBANK", q: 15, base: 1724.8 },
  { s: "INFY", q: 10, base: 1650.25 },
];

function HoldingRow({ s, q, base, i }: { s: string; q: number; base: number; i: number }) {
  const p = useTicker(base, 0.002, 1800 + i * 300);
  const chg = ((p - base) / base) * 100;
  const up = chg >= 0;
  return (
    <div className="grid grid-cols-[1fr_auto_auto] items-center gap-4 px-4 py-2.5 text-[12px]">
      <div className="flex items-center gap-2.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-muted font-mono text-[9px] font-semibold">
          {s.slice(0, 2)}
        </span>
        <div>
          <div className="font-medium">{s}</div>
          <div className="text-[10px] text-muted-foreground">{q} shares</div>
        </div>
      </div>
      <motion.span key={p} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="font-mono tabular">
        {inr(p)}
      </motion.span>
      <span className={cn("w-14 text-right font-mono tabular", up ? "text-success" : "text-error")}>
        {up ? "+" : ""}
        {chg.toFixed(2)}%
      </span>
    </div>
  );
}

/** A faithful, animated miniature of the LearnVestX dashboard. */
export function ProductPreview() {
  const reduce = useReducedMotion();
  const total = useTicker(124_386.4, 0.0012, 1400);
  const gain = total - 100_000;

  return (
    <div className="relative overflow-hidden rounded-[22px] border border-border bg-card shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9)]">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-muted" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted" />
        <div className="mx-auto rounded-md bg-muted px-3 py-1 font-mono text-[10px] text-muted-foreground">
          learnvestx.app/dashboard
        </div>
      </div>

      <div className="grid grid-cols-[52px_1fr] sm:grid-cols-[180px_1fr]">
        {/* sidebar */}
        <aside className="space-y-1 border-r border-border p-2 sm:p-3">
          <div className="mb-4 flex items-center gap-2 px-1 py-1">
            <LogoMark size={22} />
            <span className="hidden text-xs font-semibold sm:inline">LearnVestX</span>
          </div>
          {[
            { i: Home, l: "Overview", a: true },
            { i: LineChart, l: "Trade" },
            { i: Wallet, l: "SIP" },
            { i: BookOpen, l: "Lessons" },
            { i: Trophy, l: "Challenges" },
          ].map(({ i: Icon, l, a }) => (
            <div
              key={l}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2 py-2 text-[12px]",
                a ? "bg-foreground text-background" : "text-muted-foreground"
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{l}</span>
            </div>
          ))}
        </aside>

        {/* main */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-3 p-4 sm:p-5">
            <div>
              <div className="eyebrow">Portfolio value</div>
              <div className="mt-1 font-mono text-2xl font-semibold tracking-tight tabular sm:text-3xl">{inr(total)}</div>
              <div className={cn("mt-1 font-mono text-xs tabular", gain >= 0 ? "text-success" : "text-error")}>
                {gain >= 0 ? "▲ +" : "▼ "}
                {inr(gain)} all time
              </div>
            </div>
            <div className="flex gap-1 rounded-full border border-border p-1 text-[10px]">
              {["1D", "1W", "1M", "1Y"].map((t, i) => (
                <span key={t} className={cn("rounded-full px-2.5 py-1", i === 2 ? "bg-foreground text-background" : "text-muted-foreground")}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="h-32 px-1 sm:h-40">
            <LiveLine seed={11} points={48} tick={reduce ? 0 : 1400} />
          </div>
          <div className="mt-2 border-t border-border">
            <div className="flex items-center justify-between px-4 pb-1 pt-3">
              <span className="eyebrow">Holdings</span>
              <span className="text-[10px] text-muted-foreground">Live · simulated</span>
            </div>
            {holdings.map((h, i) => (
              <HoldingRow key={h.s} {...h} i={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
