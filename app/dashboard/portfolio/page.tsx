"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import Link from "next/link";
import { TrendingUp, TrendingDown, PieChart, Search } from "lucide-react";

export default function PortfolioPage() {
  const { user } = useAuth();
  const [holdings, setHoldings] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      Promise.all([api.stocks.holdings(), api.stocks.transactions(20)])
        .then(([h, t]) => {
          setHoldings(h);
          setTransactions(t);
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-border/40 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans">
      <div>
        <p className="text-sm text-muted-foreground font-mono">{holdings.length} {holdings.length === 1 ? 'position' : 'positions'} · {transactions.length} {transactions.length === 1 ? 'transaction' : 'transactions'}</p>
        <h1 className="mt-2 text-4xl font-bold font-display tracking-tight text-foreground">Portfolio</h1>
      </div>

      {/* Holdings */}
      <div className="overflow-hidden rounded-2xl border border-border/40 bg-card">
        <div className="p-6 border-b border-border/40">
          <h2 className="text-xl font-semibold font-display tracking-tight text-foreground">Holdings</h2>
          <p className="mt-1 text-sm text-muted-foreground font-mono">{holdings.length} stocks</p>
        </div>
        {holdings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-card">
                <tr className="text-left text-muted-foreground">
                  <th className="px-6 py-4 font-medium">Symbol</th>
                  <th className="px-6 py-4 font-medium text-right">Qty</th>
                  <th className="px-6 py-4 font-medium text-right">Avg Price</th>
                  <th className="px-6 py-4 font-medium text-right">Current</th>
                  <th className="px-6 py-4 font-medium text-right">Value</th>
                  <th className="px-6 py-4 font-medium text-right">P&L</th>
                </tr>
              </thead>
              <tbody>
                {holdings.map((h) => {
                  const avgPrice = Number(h.avgPrice);
                  const currentPrice = avgPrice; // Same as avg for now
                  const value = currentPrice * h.quantity;
                  const pnl = (currentPrice - avgPrice) * h.quantity;
                  const pct = avgPrice > 0 ? ((currentPrice - avgPrice) / avgPrice) * 100 : 0;
                  return (
                    <tr key={h.stockSymbol} className="border-t border-border/40 hover:bg-background/40 transition-colors">
                      <td className="px-6 py-4 font-semibold text-foreground">{h.stockSymbol}</td>
                      <td className="px-6 py-4 text-right text-muted-foreground font-mono">{h.quantity}</td>
                      <td className="px-6 py-4 text-right text-muted-foreground font-mono">₹{avgPrice.toFixed(2)}</td>
                      <td className="px-6 py-4 text-right text-foreground font-mono">₹{currentPrice.toFixed(2)}</td>
                      <td className="px-6 py-4 text-right font-medium text-foreground font-mono">₹{value.toFixed(2)}</td>
                      <td className={`px-6 py-4 text-right font-semibold font-mono ${pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {pnl >= 0 ? '+' : ''}₹{pnl.toFixed(2)} ({pct.toFixed(2)}%)
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <PieChart className="w-12 h-12 mx-auto text-muted-foreground/20 mb-4" />
            <h3 className="text-lg font-semibold font-display mb-2 text-foreground">No positions yet</h3>
            <p className="text-muted-foreground mb-6">Buy your first stock to see your holdings here</p>
            <Link href="/dashboard/stocks/search">
              <button className="px-6 py-3 bg-foreground text-background font-semibold rounded hover:brightness-110 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-foreground/50 transition-all">
                Browse Stocks to Buy Your First
              </button>
            </Link>
          </div>
        )}
      </div>

      {/* Transactions */}
      <div className="overflow-hidden rounded-2xl border border-border/40 bg-card">
        <div className="p-6 border-b border-border/40">
          <h2 className="text-xl font-semibold font-display tracking-tight text-foreground">Transaction History</h2>
          <p className="mt-1 text-sm text-muted-foreground font-mono">{transactions.length} transactions</p>
        </div>
        {transactions.length > 0 ? (
          <div className="divide-y divide-border/40">
            {transactions.map((tx) => (
              <div key={tx.id} className="px-6 py-4 flex items-center justify-between hover:bg-background/40 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'BUY' ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}>
                    {tx.type === 'BUY' ? (
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{tx.stockSymbol}</p>
                    <p className="text-sm text-muted-foreground">
                      <span className={tx.type === 'BUY' ? 'text-green-400' : 'text-red-400'}>{tx.type}</span>
                      {' '}• <span className="font-mono">{tx.quantity}</span> shares
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground font-mono">₹{(Number(tx.price) * tx.quantity).toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground font-mono">{new Date(tx.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <Search className="w-12 h-12 mx-auto text-muted-foreground/20 mb-4" />
            <h3 className="text-lg font-semibold font-display mb-2 text-foreground">No transactions yet</h3>
            <p className="text-muted-foreground">Place your first trade to see transaction history here</p>
          </div>
        )}
      </div>
    </div>
  );
}
