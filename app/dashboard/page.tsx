"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Calculator,
  LineChart,
  RefreshCw,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { LiveLine } from "@/components/charts/live-line";
import { EASE } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

type DashboardData = {
  user: { id: number; email: string; name: string | null; totalPoints: number; memberSince: string };
  portfolio: {
    startingBalance: number;
    totalValue: number;
    availableCash: number;
    investedValue: number;
    currentValue: number;
    pnl: number;
    pnlPercent: number;
    holdingsCount: number;
  };
  holdings: {
    symbol: string;
    quantity: number;
    avgPrice: number;
    currentPrice: number;
    value: number;
    investedValue: number;
    pnl: number;
    pnlPercent: number;
  }[];
  recentTransactions: {
    id: number;
    symbol: string;
    type: string;
    quantity: number;
    price: number;
    total: number;
    timestamp: string;
  }[];
  stats: { lessonsCompleted: number; challengesCompleted: number };
};

const TOTAL_LESSONS = 30;
const TOTAL_CHALLENGES = 6;

const inr = (v: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(v);

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

function Ring({ value, max, label, icon: Icon }: { value: number; max: number; label: string; icon: typeof BookOpen }) {
  const pct = Math.min(1, value / max);
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-16 w-16 shrink-0">
        <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
          <circle cx="32" cy="32" r={r} fill="none" stroke="rgb(var(--muted))" strokeWidth="5" />
          <motion.circle
            cx="32"
            cy="32"
            r={r}
            fill="none"
            stroke="rgb(var(--foreground))"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c * (1 - pct) }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
          />
        </svg>
        <Icon className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div>
        <div className="font-mono text-xl font-semibold tabular">
          {value}
          <span className="text-sm text-muted-foreground">/{max}</span>
        </div>
        <div className="text-sm text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} />;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!user) return;
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    setLoading(true);
    setError(null);
    fetch("/api/dashboard", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        if (!res.ok) throw new Error("We couldn't load your dashboard.");
        return res.json();
      })
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user, reloadKey]);

  // A gentle illustrative curve that trends with the user's real P&L direction.
  const drift = useMemo(() => (data && data.portfolio.pnl < 0 ? 0.45 : 0.56), [data]);

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-72" />
        <div className="grid gap-4 lg:grid-cols-3">
          <Skeleton className="h-72 lg:col-span-2" />
          <Skeleton className="h-72" />
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="surface flex min-h-[360px] flex-col items-center justify-center gap-4 p-10 text-center">
        <p className="text-lg font-medium">{error || "Something went wrong."}</p>
        <p className="max-w-sm text-sm text-muted-foreground">Check your connection and try again. Your portfolio is safe.</p>
        <button onClick={() => setReloadKey((k) => k + 1)} className="btn-primary">
          <RefreshCw className="h-4 w-4" /> Try again
        </button>
      </div>
    );
  }

  const { portfolio, holdings, recentTransactions, stats } = data;
  const isNew = holdings.length === 0 && recentTransactions.length === 0;
  const up = portfolio.pnl >= 0;
  const firstName = data.user.name?.split(" ")[0];

  // Suggested next step — tells a beginner exactly what to do next.
  const next =
    stats.lessonsCompleted === 0
      ? { href: "/dashboard/lessons", label: "Start lesson 1", body: "Begin with “What is the Stock Market?” — a short, friendly read.", icon: BookOpen }
      : isNew
        ? { href: "/dashboard/stocks", label: "Make your first trade", body: "Buy a small amount of a company you know. It's all virtual.", icon: LineChart }
        : stats.lessonsCompleted < TOTAL_LESSONS
          ? { href: "/dashboard/lessons", label: "Continue learning", body: `You've finished ${stats.lessonsCompleted} lessons. Keep the streak going.`, icon: BookOpen }
          : { href: "/dashboard/challenges", label: "Take on a challenge", body: "You've finished every lesson. Time to prove it.", icon: Trophy };
  const NextIcon = next.icon;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Greeting */}
      <motion.div variants={item} className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm text-muted-foreground">{greeting()}{firstName ? `, ${firstName}` : ""} 👋</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">Here&apos;s your money gym.</h1>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/stocks" className="btn-primary">
            Trade <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/dashboard/ai" className="btn-secondary">
            <Sparkles className="h-4 w-4" /> Ask AI
          </Link>
        </div>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Portfolio hero card */}
        <motion.div variants={item} className="surface relative overflow-hidden lg:col-span-2">
          <div aria-hidden className="bg-dots mask-fade-b absolute inset-0 opacity-50" />
          <div className="relative p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="eyebrow">Total portfolio value</div>
                <div className="mt-2 font-mono text-4xl font-semibold tracking-tight md:text-5xl">
                  <AnimatedNumber value={portfolio.totalValue} format={inr} duration={1200} />
                </div>
                <div className={cn("mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-xs", up ? "bg-success/10 text-success" : "bg-error/10 text-error")}>
                  {up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                  {up ? "+" : ""}
                  {inr(portfolio.pnl)} ({portfolio.pnlPercent}%) all time
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 text-right">
                <div>
                  <div className="text-xs text-muted-foreground">Cash</div>
                  <div className="mt-1 font-mono text-sm font-semibold">
                    <AnimatedNumber value={portfolio.availableCash} format={inr} />
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Invested</div>
                  <div className="mt-1 font-mono text-sm font-semibold">
                    <AnimatedNumber value={portfolio.investedValue} format={inr} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-40 md:h-48">
            <LiveLine seed={data.user.id + 3} drift={drift} tick={0} points={36} tone="auto" />
          </div>
          <div className="absolute bottom-3 right-4 text-[10px] text-muted-foreground/60">Illustrative trend</div>
        </motion.div>

        {/* Next step */}
        <motion.div variants={item} className="surface relative flex flex-col justify-between overflow-hidden bg-foreground p-6 text-background md:p-8">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-60">Your next step</div>
            <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-foreground">
              <NextIcon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight">{next.label}</h3>
            <p className="mt-2 text-sm opacity-70">{next.body}</p>
          </div>
          <Link
            href={next.href}
            className="group mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-background px-5 text-sm font-semibold text-foreground transition-transform active:scale-[0.97]"
          >
            Let&apos;s go <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Progress */}
      <motion.div variants={item} className="surface grid gap-6 p-6 sm:grid-cols-3 md:p-8">
        <Ring value={stats.lessonsCompleted} max={TOTAL_LESSONS} label="Lessons done" icon={BookOpen} />
        <Ring value={stats.challengesCompleted} max={TOTAL_CHALLENGES} label="Challenges won" icon={Target} />
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <div className="font-mono text-xl font-semibold">
              <AnimatedNumber value={data.user.totalPoints} />
            </div>
            <div className="text-sm text-muted-foreground">Points earned</div>
          </div>
        </div>
      </motion.div>

      {/* Quick actions */}
      <motion.div variants={item} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { href: "/dashboard/stocks", icon: LineChart, t: "Trade stocks", d: "Buy & sell virtually" },
          { href: "/dashboard/sip", icon: Calculator, t: "SIP simulator", d: "Project your wealth" },
          { href: "/dashboard/lessons", icon: BookOpen, t: "Lessons", d: "Short, clear concepts" },
          { href: "/dashboard/ai", icon: Bot, t: "AI Copilot", d: "Ask anything" },
        ].map((a) => (
          <Link key={a.href} href={a.href} className="surface surface-hover group relative p-5">
            <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-muted transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
              <a.icon className="h-[18px] w-[18px]" />
            </span>
            <div className="font-medium">{a.t}</div>
            <div className="text-sm text-muted-foreground">{a.d}</div>
          </Link>
        ))}
      </motion.div>

      {isNew ? (
        <motion.div variants={item} className="surface relative overflow-hidden p-8 text-center md:p-12">
          <div aria-hidden className="bg-grid mask-radial absolute inset-0" />
          <div className="relative">
            <h3 className="text-2xl font-semibold tracking-tight">Your portfolio is empty — and that&apos;s fine.</h3>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">
              You have <span className="font-mono text-foreground">{inr(portfolio.availableCash)}</span> of virtual cash. Try buying
              a few shares of a company you know, like Reliance or TCS.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/dashboard/stocks/search" className="btn-primary">Browse stocks</Link>
              <Link href="/docs#trading" className="btn-secondary">How trading works</Link>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-5">
          {holdings.length > 0 && (
            <motion.div variants={item} className="surface overflow-hidden lg:col-span-3">
              <div className="flex items-center justify-between border-b border-border p-5">
                <div>
                  <h2 className="font-semibold">Holdings</h2>
                  <p className="text-xs text-muted-foreground">{holdings.length} {holdings.length === 1 ? "position" : "positions"}</p>
                </div>
                <Link href="/dashboard/portfolio" className="btn-ghost text-xs">View all</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-muted-foreground">
                      <th className="px-5 py-3 font-medium">Stock</th>
                      <th className="px-5 py-3 text-right font-medium">Qty</th>
                      <th className="px-5 py-3 text-right font-medium">Price</th>
                      <th className="px-5 py-3 text-right font-medium">Value</th>
                      <th className="px-5 py-3 text-right font-medium">P&amp;L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {holdings.map((h, i) => (
                      <motion.tr
                        key={h.symbol}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        onClick={() => router.push(`/dashboard/stocks?symbol=${h.symbol}`)}
                        className="cursor-pointer border-t border-border transition-colors hover:bg-muted/50"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted font-mono text-[10px] font-semibold">{h.symbol.slice(0, 2)}</span>
                            <span className="font-medium">{h.symbol}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono text-muted-foreground">{h.quantity}</td>
                        <td className="px-5 py-3.5 text-right font-mono">{inr(h.currentPrice)}</td>
                        <td className="px-5 py-3.5 text-right font-mono">{inr(h.value)}</td>
                        <td className={cn("px-5 py-3.5 text-right font-mono", h.pnl >= 0 ? "text-success" : "text-error")}>
                          {h.pnl >= 0 ? "+" : ""}
                          {h.pnlPercent.toFixed(2)}%
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {recentTransactions.length > 0 && (
            <motion.div variants={item} className={cn("surface overflow-hidden", holdings.length > 0 ? "lg:col-span-2" : "lg:col-span-5")}>
              <div className="border-b border-border p-5">
                <h2 className="font-semibold">Recent activity</h2>
                <p className="text-xs text-muted-foreground">Your latest trades</p>
              </div>
              <ul>
                {recentTransactions.slice(0, 6).map((tx) => {
                  const buy = tx.type === "BUY";
                  return (
                    <li key={tx.id} className="flex items-center justify-between border-t border-border px-5 py-3.5 first:border-t-0">
                      <div className="flex items-center gap-3">
                        <span className={cn("flex h-8 w-8 items-center justify-center rounded-full", buy ? "bg-success/10 text-success" : "bg-error/10 text-error")}>
                          {buy ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                        </span>
                        <div>
                          <div className="text-sm font-medium">{tx.symbol}</div>
                          <div className="text-xs text-muted-foreground">
                            {buy ? "Bought" : "Sold"} {tx.quantity} · {new Date(tx.timestamp).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-sm">{inr(tx.total)}</span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </div>
      )}
    </motion.div>
  );
}
