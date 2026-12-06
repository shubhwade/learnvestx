"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Reveal } from "@/components/motion/primitives";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/** Future value of a monthly SIP (payments at the start of each month). */
export function sipFutureValue(monthly: number, annualRatePct: number, years: number) {
  const i = annualRatePct / 100 / 12;
  const n = years * 12;
  if (i === 0) return monthly * n;
  return monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="font-mono text-lg font-semibold tabular">{display}</span>
      </div>
      <div className="relative h-6">
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-muted" />
        <div className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-foreground" style={{ width: `${pct}%` }} />
        <div
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-background bg-foreground shadow-[0_0_0_1px_rgb(var(--foreground))]"
          style={{ left: `${pct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          aria-label={label}
        />
      </div>
    </label>
  );
}

export function SipPlayground() {
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(12);

  const { invested, value, bars } = useMemo(() => {
    const invested = monthly * years * 12;
    const value = sipFutureValue(monthly, rate, years);
    const bars = Array.from({ length: years }, (_, k) => ({
      inv: monthly * (k + 1) * 12,
      val: sipFutureValue(monthly, rate, k + 1),
    }));
    return { invested, value, bars };
  }, [monthly, years, rate]);

  const gains = value - invested;
  const maxV = bars[bars.length - 1]?.val || 1;

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <Reveal className="mb-14 max-w-2xl">
        <p className="eyebrow mb-4">Try it right now</p>
        <h2 className="display text-[clamp(2.5rem,6vw,4.5rem)]">Watch compounding do its thing.</h2>
        <p className="mt-5 text-muted-foreground">
          Drag the sliders. This is the same maths our SIP simulator uses — no sign-up needed.
        </p>
      </Reveal>

      <Reveal>
        <div className="surface grid overflow-hidden lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-9 border-b border-border p-7 sm:p-10 lg:border-b-0 lg:border-r">
            <Slider label="Monthly investment" value={monthly} min={500} max={50000} step={500} onChange={setMonthly} display={inr(monthly)} />
            <Slider label="Time period" value={years} min={1} max={30} step={1} onChange={setYears} display={`${years} yrs`} />
            <Slider label="Expected return (p.a.)" value={rate} min={4} max={18} step={0.5} onChange={setRate} display={`${rate}%`} />
            <p className="text-xs leading-relaxed text-muted-foreground/80">
              Returns are an assumption, not a promise. Equity markets go up and down; long-run Indian index returns have
              historically been in the 10–13% range.
            </p>
          </div>

          <div className="flex flex-col p-7 sm:p-10">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-muted-foreground">You invest</div>
                <AnimatedNumber value={invested} format={inr} className="mt-1 block font-mono text-lg font-semibold sm:text-xl" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Growth</div>
                <AnimatedNumber value={gains} format={inr} className="mt-1 block font-mono text-lg font-semibold text-success sm:text-xl" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">You&apos;ll have</div>
                <AnimatedNumber value={value} format={inr} className="mt-1 block font-mono text-lg font-semibold sm:text-xl" />
              </div>
            </div>

            <div className="mt-8 flex h-56 flex-1 items-end gap-[3px]" aria-hidden>
              {bars.map((b, k) => (
                <div key={k} className="relative flex h-full flex-1 items-end">
                  <motion.div
                    className="absolute bottom-0 w-full rounded-t-[3px] bg-foreground"
                    animate={{ height: `${(b.val / maxV) * 100}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  />
                  <motion.div
                    className="absolute bottom-0 w-full rounded-t-[3px] bg-muted-foreground/40"
                    animate={{ height: `${(b.inv / maxV) * 100}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-muted-foreground/40" /> Invested
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-foreground" /> Value
                </span>
              </div>
              <Link href="/dashboard/sip" className="group inline-flex items-center gap-1 text-foreground">
                Open full simulator <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
