"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Bot, Calculator, LineChart, Medal } from "lucide-react";
import { CountUp, EASE, Reveal, SpotlightCard } from "@/components/motion/primitives";
import { LiveLine } from "@/components/charts/live-line";
import { cn } from "@/lib/utils";

function CardHead({ icon: Icon, title, body }: { icon: typeof BookOpen; title: string; body: string }) {
  return (
    <div className="p-7">
      <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110">
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}

const leaders = [
  { n: "Aarav", v: "+18.4%" },
  { n: "Diya", v: "+15.1%" },
  { n: "You", v: "+12.7%" },
  { n: "Kabir", v: "+9.3%" },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 sm:py-32">
      <Reveal className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow mb-4">Everything in one place</p>
          <h2 className="display text-[clamp(2.5rem,6vw,4.5rem)]">A complete money gym.</h2>
        </div>
        <p className="max-w-sm text-muted-foreground">
          Every tool you need to go from curious to capable — designed to be calm, clear and genuinely fun.
        </p>
      </Reveal>

      <div className="grid auto-rows-[minmax(0,auto)] gap-4 md:grid-cols-6">
        {/* Simulator — big */}
        <Reveal className="md:col-span-4" delay={0}>
          <SpotlightCard className="h-full">
            <CardHead
              icon={LineChart}
              title="Stock trading simulator"
              body="Trade 24 real NSE stocks with ₹1,00,000 of virtual cash. Live-simulated prices, holdings, P&L and full history."
            />
            <div className="relative h-52 border-t border-border">
              <div className="absolute inset-x-0 bottom-0 top-6">
                <LiveLine seed={21} points={60} tick={1100} />
              </div>
              <div className="absolute left-7 top-5 flex gap-6 font-mono text-xs">
                <span>
                  <span className="text-muted-foreground">NIFTY-ish </span>
                  <span className="text-success">▲ 0.84%</span>
                </span>
                <span className="text-muted-foreground">Simulated feed</span>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Lessons */}
        <Reveal className="md:col-span-2" delay={0.08}>
          <SpotlightCard className="h-full">
            <CardHead icon={BookOpen} title="30 micro-lessons" body="Beginner → Intermediate → Advanced. Short, plain-English reads." />
            <div className="space-y-3 px-7 pb-7">
              {[
                ["Beginner", 100],
                ["Intermediate", 60],
                ["Advanced", 25],
              ].map(([l, w], i) => (
                <div key={l as string}>
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span>{l}</span>
                    <span className="font-mono text-muted-foreground">10 lessons</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="h-full rounded-full bg-foreground"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${w}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, delay: 0.3 + i * 0.15, ease: EASE }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* SIP */}
        <Reveal className="md:col-span-2" delay={0}>
          <SpotlightCard className="h-full">
            <CardHead icon={Calculator} title="SIP simulator" body="See how small monthly investments snowball with compounding." />
            <div className="flex h-28 items-end gap-1.5 px-7 pb-7">
              {Array.from({ length: 14 }).map((_, i) => (
                <motion.span
                  key={i}
                  className={cn("flex-1 rounded-t-[3px]", i === 13 ? "bg-foreground" : "bg-foreground/25")}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${Math.pow(1.22, i) * 6}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.05, ease: EASE }}
                />
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* AI Copilot */}
        <Reveal className="md:col-span-2" delay={0.08}>
          <SpotlightCard className="h-full">
            <CardHead icon={Bot} title="AI study buddy" body="Stuck on a concept? Ask in plain English and get a clear answer." />
            <div className="space-y-2 px-7 pb-7 text-[13px]">
              <div className="ml-auto w-fit rounded-2xl rounded-br-md bg-foreground px-3.5 py-2 text-background">What is an index fund?</div>
              <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-md border border-border bg-background px-3.5 py-2 text-muted-foreground">
                A basket that copies a market index like the Nifty 50 — instant diversification, low cost.
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Leaderboard */}
        <Reveal className="md:col-span-2" delay={0.16}>
          <SpotlightCard className="h-full">
            <CardHead icon={Medal} title="Leaderboard" body="Friendly competition keeps you coming back." />
            <ol className="space-y-1.5 px-7 pb-7">
              {leaders.map((l, i) => (
                <motion.li
                  key={l.n}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.6, ease: EASE }}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-2 text-sm",
                    l.n === "You" ? "bg-foreground text-background" : "bg-background"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs opacity-60">{i + 1}</span>
                    {l.n}
                  </span>
                  <span className="font-mono text-xs">{l.v}</span>
                </motion.li>
              ))}
            </ol>
          </SpotlightCard>
        </Reveal>

        {/* Stats strip */}
        <Reveal className="md:col-span-6" delay={0}>
          <SpotlightCard>
            <div className="grid grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
              {[
                { v: 100000, f: (n: number) => "₹" + Math.round(n).toLocaleString("en-IN"), l: "Virtual starting cash" },
                { v: 30, l: "Bite-sized lessons" },
                { v: 24, l: "Real NSE stocks" },
                { v: 0, l: "Rupees at risk", f: () => "₹0" },
              ].map((s) => (
                <div key={s.l} className="p-7">
                  <div className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    <CountUp to={s.v} format={s.f} />
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Certificates */}
        <Reveal className="md:col-span-6" delay={0}>
          <SpotlightCard>
            <div className="flex flex-col items-start justify-between gap-6 p-7 md:flex-row md:items-center">
              <div className="flex items-center gap-5">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-foreground text-background">
                  <Award className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">Earn shareable certificates</h3>
                  <p className="text-sm text-muted-foreground">Finish a level, pass the quizzes, and get a certificate to prove it.</p>
                </div>
              </div>
              <div className="flex gap-2">
                {["Beginner", "Intermediate", "Advanced"].map((l) => (
                  <span key={l} className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
