"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { AnimatedNumber } from "@/components/ui/animated-number";
import {
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Wallet,
  Trophy,
  BookOpen,
  Target,
  PieChart,
  BarChart3,
  Activity,
  Zap,
  Sparkles
} from "lucide-react";
// import { MarketNews } from "@/components/ai/MarketNews";
// import { PortfolioHealth } from "@/components/ai/PortfolioHealth";

type DashboardData = {
  user: {
    id: number;
    email: string;
    name: string | null;
    totalPoints: number;
    memberSince: string;
  };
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
  stats: {
    lessonsCompleted: number;
    challengesCompleted: number;
  };
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(value);
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-IN').format(value);
}

// Skeleton loader component
function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-card rounded ${className || ''}`} />
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem('accessToken');
    if (!token) return;

    fetch('/api/dashboard', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to load dashboard');
        return res.json();
      })
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  // Auth handled by layout - show spinner while user loads
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-border/40 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  // Loading state
  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-4 w-32 mb-2" />
            <Skeleton className="h-10 w-48" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="p-6 rounded-2xl border border-border/40 bg-card">
              <Skeleton className="h-4 w-24 mb-4" />
              <Skeleton className="h-8 w-32 mb-2" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <p className="text-red-400">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-card text-foreground rounded-lg hover:bg-accent transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { portfolio, holdings, recentTransactions, stats } = data;
  const isNewUser = holdings.length === 0 && recentTransactions.length === 0;

  return (
    <div className="space-y-6 md:space-y-10 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
        <div>
          <p className="text-xs md:text-sm text-muted-foreground font-mono">
            {portfolio.holdingsCount > 0
              ? `${portfolio.holdingsCount} ${portfolio.holdingsCount === 1 ? "holding" : "holdings"} · ${formatCurrency(portfolio.investedValue)} invested`
              : `${formatCurrency(portfolio.availableCash)} ready to invest`}
          </p>
          <h1 className="text-2xl md:text-4xl font-bold font-display mt-1 md:mt-2 tracking-tight">
            {data.user.name ? `${data.user.name}'s Portfolio` : "Your Portfolio"}
          </h1>
        </div>
        <div className="flex gap-2 md:gap-3">
          <Link href="/dashboard/stocks">
            <button className="px-4 md:px-6 py-2 md:py-3 text-sm md:text-base bg-foreground text-background font-semibold rounded hover:brightness-110 active:scale-95 focus-visible:ring-2 focus-visible:ring-foreground/50 transition-all flex items-center gap-2">
              Start Trading <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
            </button>
          </Link>
          <Link href="/dashboard/ai">
            <button className="px-4 md:px-6 py-2 md:py-3 text-sm md:text-base bg-card border border-border/40 text-foreground font-semibold rounded hover:bg-accent hover:brightness-110 active:scale-95 focus-visible:ring-2 focus-visible:ring-foreground/50 transition-all flex items-center gap-2">
              <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-primary" /> AI Copilot
            </button>
          </Link>
        </div>
      </div>

      {/* Stats Grid - 6 cards */}
      <div className="grid gap-3 md:gap-4 lg:gap-6 grid-cols-2 lg:grid-cols-3">
        {/* Total Portfolio Value */}
        <div className="p-4 md:p-6 rounded-2xl border border-border/40 bg-card bg-gradient-to-br from-primary/5 to-transparent">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className="text-xs md:text-sm text-muted-foreground">Total Portfolio</span>
            <PieChart className="w-4 h-4 md:w-5 md:h-5 text-primary" />
          </div>
          <p className="text-lg md:text-2xl font-bold text-foreground font-mono">
            <AnimatedNumber value={portfolio.totalValue} format={formatCurrency} />
          </p>
          <div className={`flex items-center gap-1 mt-1 md:mt-2 text-xs md:text-sm font-mono ${portfolio.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {portfolio.pnl >= 0 ? <TrendingUp className="w-3 h-3 md:w-4 md:h-4" /> : <TrendingDown className="w-3 h-3 md:w-4 md:h-4" />}
            <span>
              <AnimatedNumber value={portfolio.pnl} format={(n) => `${portfolio.pnl >= 0 ? '+' : ''}${formatCurrency(n)}`} />
              {' '}({portfolio.pnlPercent}%)
            </span>
          </div>
        </div>

        {/* Available Cash */}
        <div className="p-4 md:p-6 rounded-2xl border border-border/40 bg-card">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className="text-xs md:text-sm text-muted-foreground">Available Cash</span>
            <Wallet className="w-4 h-4 md:w-5 md:h-5 text-foreground" />
          </div>
          <p className="text-lg md:text-2xl font-bold text-foreground font-mono">
            <AnimatedNumber value={portfolio.availableCash} format={formatCurrency} />
          </p>
          <p className="text-xs md:text-sm text-muted-foreground mt-1 md:mt-2">Uninvested balance</p>
        </div>

        {/* Invested Value */}
        <div className="p-4 md:p-6 rounded-2xl border border-border/40 bg-card">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className="text-xs md:text-sm text-muted-foreground">Invested</span>
            <BarChart3 className="w-4 h-4 md:w-5 md:h-5 text-foreground" />
          </div>
          <p className="text-lg md:text-2xl font-bold text-foreground font-mono">
            <AnimatedNumber value={portfolio.investedValue} format={formatCurrency} />
          </p>
          <p className="text-xs md:text-sm text-muted-foreground mt-1 md:mt-2 font-mono">{portfolio.holdingsCount} {portfolio.holdingsCount === 1 ? "holding" : "holdings"}</p>
        </div>

        {/* Total Points */}
        <div className="p-4 md:p-6 rounded-2xl border border-border/40 bg-card">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className="text-xs md:text-sm text-muted-foreground">Points</span>
            <Trophy className="w-4 h-4 md:w-5 md:h-5 text-foreground" />
          </div>
          <p className="text-lg md:text-2xl font-bold text-foreground font-mono">
            <AnimatedNumber value={data.user.totalPoints} format={formatNumber} />
          </p>
          <p className="text-xs md:text-sm text-muted-foreground mt-1 md:mt-2">Earned from challenges & quizzes</p>
        </div>

        {/* Lessons Completed */}
        <div className="p-4 md:p-6 rounded-2xl border border-border/40 bg-card">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className="text-xs md:text-sm text-muted-foreground">Lessons</span>
            <BookOpen className="w-4 h-4 md:w-5 md:h-5 text-foreground" />
          </div>
          <p className="text-lg md:text-2xl font-bold text-foreground font-mono">
            <AnimatedNumber value={stats.lessonsCompleted} />
          </p>
          <p className="text-xs md:text-sm text-muted-foreground mt-1 md:mt-2">of 12 lessons done</p>
        </div>

        {/* Challenges Completed */}
        <div className="p-4 md:p-6 rounded-2xl border border-border/40 bg-card">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className="text-xs md:text-sm text-muted-foreground">Challenges</span>
            <Target className="w-4 h-4 md:w-5 md:h-5 text-foreground" />
          </div>
          <p className="text-lg md:text-2xl font-bold text-foreground font-mono">
            <AnimatedNumber value={stats.challengesCompleted} />
          </p>
          <p className="text-xs md:text-sm text-muted-foreground mt-1 md:mt-2">{stats.challengesCompleted === 1 ? 'challenge' : 'challenges'} completed</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold font-display mb-4 tracking-tight">Quick Actions</h2>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          <Link href="/dashboard/stocks" className="group">
            <div className="p-5 rounded-2xl border border-border/40 bg-card hover:border-border hover:brightness-110 transition-all">
              <TrendingUp className="w-6 h-6 text-foreground mb-3" />
              <h3 className="font-medium font-display">Trade Stocks</h3>
              <p className="text-sm text-muted-foreground mt-1">Place buy & sell orders</p>
            </div>
          </Link>
          <Link href="/dashboard/sip" className="group">
            <div className="p-5 rounded-2xl border border-border/40 bg-card hover:border-border hover:brightness-110 transition-all">
              <Activity className="w-6 h-6 text-foreground mb-3" />
              <h3 className="font-medium font-display">SIP Calculator</h3>
              <p className="text-sm text-muted-foreground mt-1">Project SIP returns</p>
            </div>
          </Link>
          <Link href="/dashboard/lessons" className="group">
            <div className="p-5 rounded-2xl border border-border/40 bg-card hover:border-border hover:brightness-110 transition-all">
              <BookOpen className="w-6 h-6 text-foreground mb-3" />
              <h3 className="font-medium font-display">Lessons</h3>
              <p className="text-sm text-muted-foreground mt-1">Learn investing concepts</p>
            </div>
          </Link>
          <Link href="/dashboard/challenges" className="group">
            <div className="p-5 rounded-2xl border border-border/40 bg-card hover:border-border hover:brightness-110 transition-all">
              <Zap className="w-6 h-6 text-foreground mb-3" />
              <h3 className="font-medium font-display">Challenges</h3>
              <p className="text-sm text-muted-foreground mt-1">Earn points & level up</p>
            </div>
          </Link>
        </div>
      </div>

      {/* New User Welcome / Holdings */}
      {isNewUser ? (
        <div className="p-8 rounded-2xl border border-border/40 bg-card bg-gradient-to-br from-primary/5 to-transparent text-center">
          <div className="w-16 h-16 mx-auto bg-background border border-border/40 rounded-full flex items-center justify-center mb-6">
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-2xl font-bold font-display mb-2 tracking-tight">Place your first trade</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Your account starts with <span className="font-mono text-foreground">{formatCurrency(portfolio.availableCash)}</span> in virtual cash.
            Pick a stock to buy, or build your foundation with the beginner lessons first.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard/stocks/search">
              <button className="px-6 py-3 bg-foreground text-background font-semibold rounded hover:brightness-110 active:scale-95 focus-visible:ring-2 focus-visible:ring-foreground/50 transition-all">
                Browse Stocks
              </button>
            </Link>
            <Link href="/dashboard/lessons">
              <button className="px-6 py-3 border border-border/40 text-foreground font-semibold rounded bg-card hover:bg-accent hover:brightness-110 active:scale-95 focus-visible:ring-2 focus-visible:ring-foreground/50 transition-all">
                Start with Lessons
              </button>
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Holdings Table */}
          {holdings.length > 0 && (
            <div className="rounded-2xl border border-border/40 bg-card overflow-hidden">
              <div className="p-6 border-b border-border/40">
                <h2 className="text-xl font-semibold font-display tracking-tight">Your Holdings</h2>
                <p className="text-sm text-muted-foreground mt-1 font-mono">{holdings.length} {holdings.length === 1 ? "position" : "positions"} · {formatCurrency(portfolio.investedValue)} invested</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-muted-foreground border-b border-border/40">
                      <th className="px-6 py-4 font-medium">Symbol</th>
                      <th className="px-6 py-4 font-medium text-right">Qty</th>
                      <th className="px-6 py-4 font-medium text-right">Avg Price</th>
                      <th className="px-6 py-4 font-medium text-right">Current</th>
                      <th className="px-6 py-4 font-medium text-right">Value</th>
                      <th className="px-6 py-4 font-medium text-right">P&L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {holdings.map((h) => (
                      <tr key={h.symbol} className="border-b border-border/40 hover:bg-background/40 transition-colors cursor-pointer">
                        <Link href={`/dashboard/stocks?symbol=${h.symbol}`} className="contents">
                          <td className="px-6 py-4 font-semibold text-foreground">{h.symbol}</td>
                          <td className="px-6 py-4 text-right text-muted-foreground font-mono">{h.quantity}</td>
                          <td className="px-6 py-4 text-right text-muted-foreground font-mono">{formatCurrency(h.avgPrice)}</td>
                          <td className="px-6 py-4 text-right font-mono">{formatCurrency(h.currentPrice)}</td>
                          <td className="px-6 py-4 text-right font-medium font-mono">{formatCurrency(h.value)}</td>
                          <td className={`px-6 py-4 text-right font-semibold font-mono ${h.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {h.pnl >= 0 ? '+' : ''}{formatCurrency(h.pnl)} ({h.pnlPercent.toFixed(2)}%)
                          </td>
                        </Link>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Recent Transactions */}
          {recentTransactions.length > 0 && (
            <div className="rounded-2xl border border-border/40 bg-card overflow-hidden">
              <div className="p-6 border-b border-border/40">
                <h2 className="text-xl font-semibold font-display tracking-tight">Recent Activity</h2>
                <p className="text-sm text-muted-foreground mt-1">Latest transactions</p>
              </div>
              <div className="divide-y divide-border/40">
                {recentTransactions.slice(0, 5).map((tx) => (
                  <div key={tx.id} className="px-6 py-4 flex items-center justify-between hover:bg-background/40 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'BUY' ? 'bg-green-500/20' : 'bg-red-500/20'
                        }`}>
                        {tx.type === 'BUY' ? (
                          <TrendingUp className={`w-5 h-5 text-green-400`} />
                        ) : (
                          <TrendingDown className={`w-5 h-5 text-red-400`} />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{tx.symbol}</p>
                        <p className="text-sm text-muted-foreground">
                          <span className={tx.type === 'BUY' ? 'text-green-400' : 'text-red-400'}>{tx.type}</span>
                          {' '}• <span className="font-mono">{tx.quantity}</span> shares
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground font-mono">{formatCurrency(tx.total)}</p>
                      <p className="text-sm text-muted-foreground font-mono">{new Date(tx.timestamp).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              {recentTransactions.length > 5 && (
                <Link href="/dashboard/portfolio" className="block p-4 text-center text-sm text-muted-foreground hover:text-foreground hover:bg-background/40 transition-colors border-t border-border/40 font-medium">
                  View all transactions
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
