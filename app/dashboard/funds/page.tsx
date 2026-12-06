"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LineChart, Line, ResponsiveContainer, XAxis, Tooltip } from "recharts";

type Fund = { id: string; name: string; amount: number; months: number; expected: number };

function simulate(amount: number, months: number, expected: number) {
  const r = expected / 100;
  return amount * (((1 + r / 12) ** months - 1) / (r / 12));
}

export default function FundComparisonPage() {
  const [funds, setFunds] = useState<Fund[]>([
    { id: "a", name: "Alpha Growth", amount: 5000, months: 24, expected: 12 },
    { id: "b", name: "Steady Wealth", amount: 5000, months: 24, expected: 10 }
  ]);

  const chartData = useMemo(() => {
    const maxMonths = Math.max(...funds.map((f) => f.months));
    return Array.from({ length: maxMonths }, (_, idx) => {
      const month = idx + 1;
      const point: Record<string, number> = { month };
      funds.forEach((f) => {
        point[f.id] = simulate(f.amount, month, f.expected);
      });
      return point;
    });
  }, [funds]);

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground font-display tracking-tight">Fund Comparison</h1>
          <p className="text-sm text-muted-foreground mt-2">Compare multiple funds side-by-side</p>
        </div>
      </div>

      {/* Funds Card */}
      <div className="rounded-2xl border border-border/40 bg-card overflow-hidden">
        <div className="p-6 border-b border-border/40">
          <h2 className="text-xl font-semibold font-display tracking-tight text-foreground">Funds</h2>
        </div>
        <div className="p-6 space-y-4">
          {funds.map((fund, idx) => (
            <div
              key={fund.id}
              className="grid gap-3 rounded-xl border border-border/40 p-4 bg-background md:grid-cols-4"
            >
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground font-sans">Fund Name</label>
                <input
                  value={fund.name}
                  onChange={(e) =>
                    setFunds((prev) =>
                      prev.map((f) => (f.id === fund.id ? { ...f, name: e.target.value } : f))
                    )
                  }
                  className="w-full px-3 py-2 bg-card border border-border/40 rounded text-foreground text-sm font-sans focus:outline-none focus:border-border focus:ring-1 focus:ring-border transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground font-sans">SIP Amount (₹)</label>
                <input
                  type="number"
                  value={fund.amount}
                  onChange={(e) =>
                    setFunds((prev) =>
                      prev.map((f) => (f.id === fund.id ? { ...f, amount: Number(e.target.value) } : f))
                    )
                  }
                  placeholder="SIP amount"
                  className="w-full px-3 py-2 bg-card border border-border/40 rounded text-foreground text-sm font-mono focus:outline-none focus:border-border focus:ring-1 focus:ring-border transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground font-sans">Duration (Months)</label>
                <input
                  type="number"
                  value={fund.months}
                  onChange={(e) =>
                    setFunds((prev) =>
                      prev.map((f) => (f.id === fund.id ? { ...f, months: Number(e.target.value) } : f))
                    )
                  }
                  placeholder="Months"
                  className="w-full px-3 py-2 bg-card border border-border/40 rounded text-foreground text-sm font-mono focus:outline-none focus:border-border focus:ring-1 focus:ring-border transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground font-sans">Return (% p.a.)</label>
                <input
                  type="number"
                  value={fund.expected}
                  onChange={(e) =>
                    setFunds((prev) =>
                      prev.map((f) => (f.id === fund.id ? { ...f, expected: Number(e.target.value) } : f))
                    )
                  }
                  placeholder="Return %"
                  className="w-full px-3 py-2 bg-card border border-border/40 rounded text-foreground text-sm font-mono focus:outline-none focus:border-border focus:ring-1 focus:ring-border transition-all"
                />
              </div>

              {idx === funds.length - 1 && (
                <button
                  onClick={() =>
                    setFunds((prev) => [
                      ...prev,
                      {
                        id: `fund-${Date.now()}`,
                        name: "New Fund",
                        amount: 5000,
                        months: 24,
                        expected: 10
                      }
                    ])
                  }
                  className="btn-secondary md:col-span-4 w-full py-2.5 text-sm"
                >
                  + Add Fund
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Chart */}
      <div className="rounded-2xl border border-border/40 bg-card overflow-hidden">
        <div className="p-6 border-b border-border/40">
          <h2 className="text-xl font-semibold font-display tracking-tight text-foreground">Comparison Chart</h2>
        </div>
        <div className="p-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis 
                dataKey="month" 
                stroke="rgba(255,255,255,0.2)"
                tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                tickFormatter={(v) => `m ${v}`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#10100F', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                labelStyle={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace' }}
                itemStyle={{ color: '#EDEAE3', fontFamily: 'monospace' }}
              />
              {funds.map((fund, idx) => (
                <Line
                  key={fund.id}
                  type="monotone"
                  dataKey={fund.id}
                  name={fund.name}
                  stroke={idx % 2 === 0 ? "#EDEAE3" : "#8E8C85"}
                  strokeWidth={3}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
