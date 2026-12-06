"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { getAllStockPrices, getStockInfo, formatCurrency } from "@/lib/stocks";
import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  Search,
  Wallet,
  PieChart,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { BrokerComparisonBanner } from "@/components/monetization/AffiliateBanner";

type Holding = {
  stockSymbol: string;
  quantity: number;
  avgPrice: string | number;
};

type Transaction = {
  id: number;
  stockSymbol: string;
  type: "BUY" | "SELL";
  quantity: number;
  price: string | number;
  timestamp: string;
};

type StockPrice = {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
};

export default function StockSimulatorPage() {
  const { user } = useAuth();
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stockPrices, setStockPrices] = useState<StockPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Fetch stock prices (runs every second)
  const updatePrices = useCallback(() => {
    const prices = getAllStockPrices();
    setStockPrices(prices);
    setLastUpdate(new Date());
  }, []);

  useEffect(() => {
    // Initial fetch
    updatePrices();

    // Set up interval for real-time updates
    const interval = setInterval(updatePrices, 1000);

    // Cleanup
    return () => clearInterval(interval);
  }, [updatePrices]);

  useEffect(() => {
    if (user) {
      Promise.all([api.stocks.holdings(), api.stocks.transactions(10)])
        .then(([h, t]) => {
          setHoldings(h);
          setTransactions(t);
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-border/40 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  // Value holdings at the live simulated price (fall back to cost basis).
  const portfolioValue = holdings.reduce((sum, h) => {
    const live = stockPrices.find((p) => p.symbol === h.stockSymbol)?.price;
    return sum + (live ?? Number(h.avgPrice)) * h.quantity;
  }, 0);
  const virtualBalance = Number(user.virtualBalance ?? 100000);
  const totalValue = portfolioValue + virtualBalance;
  const pnl = totalValue - 100000;
  const pnlPercent = (pnl / 100000) * 100;

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-display tracking-tight">Stock Simulator</h1>
          <p className="text-muted-foreground mt-2">Live market quotes · virtual trading</p>
        </div>
        <Link href="/dashboard/stocks/search">
          <button className="px-6 py-3 bg-foreground text-background font-semibold rounded hover:brightness-110 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-foreground/50 transition-all flex items-center gap-2">
            <Search className="w-4 h-4" />
            Search & Trade
          </button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:gap-6 grid-cols-2 lg:grid-cols-4">
        {/* Total Value */}
        <div className="col-span-2 p-6 rounded-2xl border border-border/40 bg-card bg-gradient-to-br from-primary/5 to-transparent">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Total Value</span>
            <PieChart className="w-5 h-5 text-primary" />
          </div>
          <p className="text-2xl font-bold text-foreground font-mono">₹{Math.round(totalValue).toLocaleString("en-IN")}</p>
          <div className={`flex items-center gap-1 mt-2 text-sm font-mono ${pnl >= 0 ? 'text-success' : 'text-error'}`}>
            {pnl >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{pnl >= 0 ? '+' : '−'}₹{Math.abs(pnl).toLocaleString("en-IN", { maximumFractionDigits: 2 })} ({pnlPercent.toFixed(2)}%)</span>
          </div>
        </div>

        {/* Available Cash */}
        <div className="p-6 rounded-2xl border border-border/40 bg-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Available Cash</span>
            <Wallet className="w-5 h-5 text-foreground" />
          </div>
          <p className="text-2xl font-bold text-foreground font-mono">₹{virtualBalance.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-2">Ready to invest</p>
        </div>

        {/* Portfolio */}
        <div className="p-6 rounded-2xl border border-border/40 bg-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">Portfolio</span>
            <TrendingUp className="w-5 h-5 text-foreground" />
          </div>
          <p className="text-2xl font-bold text-foreground font-mono">₹{Math.round(portfolioValue).toLocaleString("en-IN")}</p>
          <p className="text-sm text-muted-foreground mt-2 font-mono">{holdings.length} stocks</p>
        </div>
      </div>

      {/* Popular Stocks - Real-time */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold font-display tracking-tight">Live Market</h2>
            <span className="flex items-center gap-1 text-xs text-success bg-success/20 px-2 py-1 rounded-full font-mono">
              <RefreshCw className="w-3 h-3 animate-spin" />
              Live
            </span>
          </div>
          <Link href="/dashboard/stocks/search" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 font-medium">
            Trade <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {stockPrices.slice(0, 10).map((stock) => {
            const isUp = stock.changePercent >= 0;
            const stockInfo = getStockInfo(stock.symbol);

            return (
              <Link key={stock.symbol} href={`/dashboard/stocks/search?symbol=${stock.symbol}`}>
                <div className="p-4 rounded-2xl border border-border/40 bg-card hover:border-border transition-all cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold text-foreground text-sm font-sans">{stock.symbol}</p>
                    {isUp ? (
                      <TrendingUp className="w-4 h-4 text-success" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-error" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 truncate font-sans">{stockInfo?.name}</p>
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground text-sm font-mono">₹{stock.price.toLocaleString()}</p>
                    <span className={`text-xs font-medium font-mono ${isUp ? 'text-success' : 'text-error'}`}>
                      {isUp ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Holdings */}
      {holdings.length > 0 ? (
        <div className="rounded-2xl border border-border/40 bg-card overflow-hidden">
          <div className="p-6 border-b border-border/40 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold font-display tracking-tight">Your Holdings</h2>
              <p className="text-sm text-muted-foreground mt-1 font-mono">{holdings.length} stocks in portfolio</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-success/20 text-success text-xs font-mono">Live</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b border-border/40">
                  <th className="px-6 py-4 font-medium">Symbol</th>
                  <th className="px-6 py-4 font-medium text-right">Qty</th>
                  <th className="px-6 py-4 font-medium text-right">Avg Price</th>
                  <th className="px-6 py-4 font-medium text-right">Value</th>
                  <th className="px-6 py-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {holdings.map((h) => {
                  const avgPrice = Number(h.avgPrice);
                  const value = avgPrice * h.quantity;
                  return (
                    <tr key={h.stockSymbol} className="border-b border-border/40 hover:bg-background/40 transition-colors">
                      <td className="px-6 py-4 font-semibold text-foreground">{h.stockSymbol}</td>
                      <td className="px-6 py-4 text-right text-muted-foreground font-mono">{h.quantity}</td>
                      <td className="px-6 py-4 text-right text-muted-foreground font-mono">₹{avgPrice.toFixed(2)}</td>
                      <td className="px-6 py-4 text-right font-medium text-foreground font-mono">₹{value.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right">
                        <Link href={`/dashboard/stocks/search?symbol=${h.stockSymbol}`}>
                          <button className="px-3 py-1 text-xs bg-foreground text-background font-semibold rounded hover:brightness-110 active:scale-[0.97] transition-all">
                            Trade
                          </button>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : !loading && (
        <div className="p-12 rounded-2xl border border-border/40 bg-card text-center">
          <TrendingUp className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
          <h3 className="text-lg font-semibold font-display mb-2">You haven't bought any stocks yet</h3>
          <p className="text-muted-foreground mb-6">You have <span className="font-mono">₹{virtualBalance.toLocaleString()}</span> in virtual cash ready to invest</p>
          <Link href="/dashboard/stocks/search">
            <button className="px-6 py-3 bg-foreground text-background font-semibold rounded hover:brightness-110 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-foreground/50 transition-all">
              Browse Stocks & Place First Order
            </button>
          </Link>
        </div>
      )}

      {/* Transactions */}
      {transactions.length > 0 && (
        <div className="rounded-2xl border border-border/40 bg-card overflow-hidden">
          <div className="p-6 border-b border-border/40">
            <h2 className="text-xl font-semibold font-display tracking-tight">Recent Transactions</h2>
            <p className="text-sm text-muted-foreground mt-1 font-mono">{transactions.length} trades</p>
          </div>
          <div className="divide-y divide-border/40">
            {transactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="px-6 py-4 flex items-center justify-between hover:bg-background/40 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'BUY' ? 'bg-success/20' : 'bg-error/20'
                    }`}>
                    {tx.type === 'BUY' ? (
                      <TrendingUp className="w-5 h-5 text-success" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-error" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{tx.stockSymbol}</p>
                    <p className="text-sm text-muted-foreground">
                      <span className={tx.type === 'BUY' ? 'text-success' : 'text-error'}>{tx.type}</span>
                      {' '}• <span className="font-mono">{tx.quantity}</span> shares
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground font-mono">₹{(Number(tx.price) * tx.quantity).toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground font-mono">{new Date(tx.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Affiliate Banner - Monetization */}
      <BrokerComparisonBanner />
    </div>
  );
}
