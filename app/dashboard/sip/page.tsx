"use client";

import { useMemo, useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, History, Calculator, ArrowRight } from "lucide-react";

function simulateSIP(amount: number, months: number, expected: number) {
  const r = expected / 100;
  const fv = amount * (((1 + r / 12) ** months - 1) / (r / 12));
  const series = Array.from({ length: months }, (_, i) => {
    const m = i + 1;
    const value = amount * (((1 + r / 12) ** m - 1) / (r / 12));
    return { month: m, value };
  });
  return { fv, series };
}

export default function SIPPage() {
  const { user } = useAuth();
  const [amount, setAmount] = useState(5000);
  const [months, setMonths] = useState(60);
  const [expected, setExpected] = useState(12);
  const [fundName, setFundName] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedSimulations, setSavedSimulations] = useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  const { fv, series } = useMemo(() => simulateSIP(amount, months, expected), [
    amount,
    months,
    expected
  ]);
  const invested = amount * months;
  const profit = fv - invested;

  useEffect(() => {
    if (user) {
      loadHistory();
    }
  }, [user]);

  const loadHistory = async () => {
    try {
      const data = await api.sip.list();
      setSavedSimulations(data);
    } catch (err) {
      console.error("Failed to load history:", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleSave = async () => {
    if (!user || !fundName.trim()) return;

    setSaving(true);
    try {
      await api.sip.simulate(fundName, amount, months, expected);
      setFundName("");
      loadHistory(); // Refresh list
    } catch (err) {
      console.error("Failed to save:", err);
    } finally {
      setSaving(false);
    }
  };

  const loadSimulation = (sim: any) => {
    setFundName(sim.fundName);
    setAmount(sim.sipAmount);
    setMonths(sim.durationMonths);
    setExpected(sim.expectedReturn);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">SIP Calculator</h1>
          <p className="text-muted-foreground mt-2">Plan your wealth creation journey</p>
        </div>
        {!user && (
          <Link href="/login">
            <button className="btn-primary px-6 py-3">
              Login to Save
            </button>
          </Link>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        {/* Calculator */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-border/40 bg-card">
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5 text-foreground" />
              <h2 className="text-xl font-semibold">Configuration</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Fund Name (Optional)</label>
                <input
                  value={fundName}
                  onChange={(e) => setFundName(e.target.value)}
                  placeholder="e.g., Nifty 50 Index Fund"
                  className="w-full px-4 py-3 bg-card border border-border/40 rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-border focus:ring-1 focus:ring-border transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Monthly Investment (₹)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-card border border-border/40 rounded-lg text-foreground font-bold font-mono focus:outline-none focus:border-border focus:ring-1 focus:ring-border transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Duration (Months)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="12"
                    max="360"
                    step="12"
                    value={months}
                    onChange={(e) => setMonths(Number(e.target.value))}
                    className="flex-1 accent-foreground cursor-pointer"
                  />
                  <span className="w-16 text-right font-medium text-foreground">{months}m</span>
                </div>
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Expected Return (% p.a)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="0.5"
                    value={expected}
                    onChange={(e) => setExpected(Number(e.target.value))}
                    className="flex-1 accent-foreground cursor-pointer"
                  />
                  <span className="w-16 text-right font-medium text-foreground">{expected}%</span>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="mt-8 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={series}>
                  <XAxis
                    dataKey="month"
                    stroke="rgba(255,255,255,0.2)"
                    tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                    type="number"
                    domain={["dataMin", "dataMax"]}
                    ticks={Array.from({ length: Math.floor(months / 12) + 1 }, (_, i) => i * 12).filter((_, i, a) => a.length <= 11 || i % Math.ceil(a.length / 10) === 0)}
                    tickFormatter={(v) => `${Math.round(v / 12)}y`}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.2)"
                    tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                    tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#10100F', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    labelStyle={{ color: 'rgba(255,255,255,0.5)' }}
                    itemStyle={{ color: '#EDEAE3' }}
                    formatter={(v: number) => [`₹${v.toFixed(0)}`, 'Value']}
                    labelFormatter={(v) => `Month ${v}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#EDEAE3"
                    strokeWidth={3}
                    dot={false}
                    activeDot={{ r: 6, fill: '#EDEAE3', stroke: '#080808', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Helper Text */}
          <div className="p-5 rounded-2xl bg-card border border-border/40 text-muted-foreground text-sm flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-foreground shrink-0 mt-0.5" />
            <p>
              Investing <strong className="text-foreground font-mono">₹{amount.toLocaleString()}</strong> monthly for <strong className="text-foreground font-mono">{(months / 12).toFixed(0)} years</strong> at <strong className="text-foreground font-mono">{expected}%</strong> return could grow your wealth significantly due to the power of compounding.
            </p>
          </div>
        </div>

        {/* Results & History */}
        <div className="space-y-6">
          {/* Results Card */}
          <div className="p-6 rounded-xl border border-border/40 bg-gradient-to-br from-success/10 to-transparent">
            <h2 className="text-xl font-semibold mb-6">Projection</h2>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Investment</p>
                <p className="text-2xl font-bold text-foreground font-mono">₹{invested.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Estimated Returns</p>
                <p className="text-2xl font-bold text-success font-mono">₹{profit.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
              </div>
              <div className="pt-4 border-t border-border/40">
                <p className="text-sm text-muted-foreground mb-1">Maturity Value</p>
                <p className="text-4xl font-bold text-foreground font-mono">₹{fv.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</p>
              </div>
            </div>

            {user && (
              <button
                onClick={handleSave}
                disabled={saving || !fundName.trim()}
                className="btn-primary w-full mt-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? "Saving..." : "Save Projection"}
              </button>
            )}
          </div>

          {/* History List */}
          {user && (
            <div className="rounded-xl border border-border/40 overflow-hidden">
              <div className="p-4 border-b border-border/40 flex items-center gap-2 bg-card">
                <History className="w-4 h-4 text-muted-foreground" />
                <h3 className="font-medium">Saved Simulations</h3>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {savedSimulations.length > 0 ? (
                  savedSimulations.map((sim, i) => (
                    <div
                      key={sim.id || i}
                      onClick={() => loadSimulation(sim)}
                      className="p-4 border-b border-border/40 hover:bg-background/40 cursor-pointer transition-colors group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-foreground">{sim.fundName}</p>
                        <ArrowRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
                      </div>
                      <p className="text-xs text-muted-foreground font-mono">
                        ₹{sim.sipAmount}/m • {sim.durationMonths}m • {sim.expectedReturn}%
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-muted-foreground/70 text-sm">
                    No saved simulations yet
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
