"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { BookOpen, CheckCircle2, LineChart, Trophy } from "lucide-react";
import { EASE, Reveal } from "@/components/motion/primitives";
import { LiveLine } from "@/components/charts/live-line";
import { cn } from "@/lib/utils";

const steps = [
  {
    n: "01",
    icon: BookOpen,
    title: "Learn in short, clear lessons",
    body: "30 lessons from “What is the stock market?” all the way to advanced topics. Plain language, real Indian examples, no jargon walls.",
  },
  {
    n: "02",
    icon: CheckCircle2,
    title: "Lock it in with a quiz",
    body: "Short quizzes right after each topic. Instant feedback explains why an answer is right — so it actually sticks.",
  },
  {
    n: "03",
    icon: LineChart,
    title: "Practise with ₹1,00,000",
    body: "Buy and sell 24 real NSE stocks with virtual cash. Watch P&L move, feel the emotions, keep your savings safe.",
  },
  {
    n: "04",
    icon: Trophy,
    title: "Level up & get certified",
    body: "Complete challenges, earn points, climb the leaderboard and collect certificates as you master each level.",
  },
];

function Visual({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="space-y-3">
        {["What is the Stock Market?", "Understanding Stocks & Shares", "How to Buy & Sell Stocks", "Reading Stock Quotes"].map((t, k) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: k * 0.08, duration: 0.6, ease: EASE }}
            className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3"
          >
            <span className="text-sm">{t}</span>
            <span className={cn("font-mono text-[11px]", k < 3 ? "text-foreground" : "text-muted-foreground")}>
              {k < 3 ? "✓ done" : "up next"}
            </span>
          </motion.div>
        ))}
      </div>
    );
  if (i === 1)
    return (
      <div>
        <p className="mb-4 text-sm text-muted-foreground">Q3 · If a company&apos;s profit doubles and its price stays the same, its P/E ratio…</p>
        {["Doubles", "Halves", "Stays the same"].map((o, k) => (
          <motion.div
            key={o}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: k * 0.08, duration: 0.5, ease: EASE }}
            className={cn(
              "mb-2 flex items-center justify-between rounded-xl border px-4 py-3 text-sm",
              k === 1 ? "border-foreground bg-foreground text-background" : "border-border bg-background"
            )}
          >
            {o}
            {k === 1 && <CheckCircle2 className="h-4 w-4" />}
          </motion.div>
        ))}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-3 text-xs text-muted-foreground">
          Correct — P/E = price ÷ earnings. More earnings, same price → lower ratio.
        </motion.p>
      </div>
    );
  if (i === 2)
    return (
      <div>
        <div className="mb-1 flex items-baseline justify-between">
          <span className="font-semibold">INFY</span>
          <span className="font-mono text-sm text-success">+2.07%</span>
        </div>
        <div className="font-mono text-3xl font-semibold tabular">₹1,650.25</div>
        <div className="my-4 h-32">
          <LiveLine seed={3} tick={1200} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <span className="btn-primary h-11 rounded-xl">Buy</span>
          <span className="btn-secondary h-11 rounded-xl">Sell</span>
        </div>
      </div>
    );
  return (
    <div className="space-y-2">
      {[
        ["First Trade", 50],
        ["Knowledge Seeker", 100],
        ["Quiz Master", 200],
        ["Profit Maker", 300],
      ].map(([t, p], k) => (
        <motion.div
          key={t}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: k * 0.08, duration: 0.5, ease: EASE }}
          className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3"
        >
          <span className="flex items-center gap-3 text-sm">
            <Trophy className={cn("h-4 w-4", k < 2 ? "text-foreground" : "text-muted-foreground")} />
            {t}
          </span>
          <span className="font-mono text-xs text-muted-foreground">+{p} pts</span>
        </motion.div>
      ))}
    </div>
  );
}

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))));
  });

  return (
    <section id="how" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal className="mb-20 max-w-2xl">
        <p className="eyebrow mb-4">How it works</p>
        <h2 className="display text-[clamp(2.5rem,6vw,4.5rem)]">Four steps from zero to confident.</h2>
      </Reveal>

      <div ref={ref} className="relative grid gap-12 lg:grid-cols-2 lg:gap-20">
        {/* step list */}
        <div className="relative">
          <div className="absolute left-[19px] top-2 h-[calc(100%-1rem)] w-px bg-border" />
          <motion.div
            className="absolute left-[19px] top-2 w-px origin-top bg-foreground"
            style={{ height: "calc(100% - 1rem)", scaleY: scrollYProgress }}
          />
          {steps.map((s, i) => (
            <div key={s.n} className="relative flex gap-6 pb-14 last:pb-0 lg:min-h-[52vh] lg:last:min-h-0">
              <motion.span
                animate={{
                  backgroundColor: i <= active ? "#EDEAE3" : "#10100F",
                  color: i <= active ? "#080808" : "#8E8C85",
                  scale: i === active ? 1.1 : 1,
                }}
                transition={{ duration: 0.4 }}
                className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border font-mono text-xs"
              >
                {s.n}
              </motion.span>
              <motion.div animate={{ opacity: i === active ? 1 : 0.35 }} transition={{ duration: 0.4 }} className="pt-1.5">
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">{s.body}</p>
                {/* mobile visual */}
                <div className="surface mt-6 p-5 lg:hidden">
                  <Visual i={i} />
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* sticky visual */}
        <div className="hidden lg:block">
          <div className="sticky top-[20vh]">
            <div className="surface relative overflow-hidden p-6">
              <div className="mb-6 flex items-center justify-between">
                <span className="eyebrow">Step {steps[active].n}</span>
                <div className="flex gap-1.5">
                  {steps.map((_, i) => (
                    <motion.span
                      key={i}
                      animate={{ width: i === active ? 24 : 6, opacity: i === active ? 1 : 0.3 }}
                      className="h-1.5 rounded-full bg-foreground"
                    />
                  ))}
                </div>
              </div>
              <div className="min-h-[300px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <Visual i={active} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
