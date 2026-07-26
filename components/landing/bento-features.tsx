'use client';

import { LiveTicker } from '@/components/ui/live-ticker';
import { LineChart, Line, ResponsiveContainer, YAxis, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { useEffect, useState, useMemo } from 'react';
import { cn } from '@/lib/utils';

type ChartPoint = { time: string; price: number };
type StockRow = { name: string; label: string; price: number; changePercent: number };

const BASE_RELIANCE_OPEN = 2820;
const BASE_MARGIN = 8240000;

const TIMESLOTS = [
  '09:15', '09:30', '09:45', '10:00', '10:15',
  '10:30', '10:45', '11:00', '11:15', '11:30',
  '11:45', '12:00', '12:15', '12:30', '12:45',
];

const SSR_RELIANCE = 2847.5;
const SSR_GAINERS: StockRow[] = [
  { name: 'TATA MOTORS', label: 'NSE', price: 1024.3, changePercent: 4.2 },
  { name: 'INFY', label: 'NSE', price: 1650.75, changePercent: 2.83 },
];
const SSR_LOSERS: StockRow[] = [
  { name: 'WIPRO', label: 'NSE', price: 450.0, changePercent: -2.05 },
  { name: 'ONGC', label: 'NSE', price: 265.0, changePercent: -1.47 },
];
const SSR_ORDERBOOK = [
  { side: 'BUY' as const, qty: 50, price: SSR_RELIANCE },
  { side: 'SELL' as const, qty: 30, price: 2849.0 },
  { side: 'BUY' as const, qty: 100, price: 2847.0 },
];
const SSR_CHART: ChartPoint[] = [
  { time: '09:15', price: 2820 },
  { time: '09:30', price: 2815 },
  { time: '09:45', price: 2830 },
  { time: '10:00', price: 2825 },
  { time: '10:15', price: 2840 },
  { time: '10:30', price: 2835 },
  { time: '10:45', price: 2845 },
  { time: '11:00', price: 2847.5 },
  { time: '11:15', price: 2852 },
  { time: '11:30', price: 2848 },
  { time: '11:45', price: 2855 },
  { time: '12:00', price: 2850 },
  { time: '12:15', price: 2860 },
  { time: '12:30', price: 2858 },
  { time: '12:45', price: 2847.5 },
];

function tickChartForward(prev: ChartPoint[], nextPrice: number): ChartPoint[] {
  const next = prev.slice(1);
  const prevTime = prev[prev.length - 1].time;
  const [h, m] = prevTime.split(':').map(Number);
  let totalMins = h * 60 + m + 15;
  if (totalMins >= 14 * 60 + 30) totalMins = 9 * 60 + 15;
  const nh = Math.floor(totalMins / 60);
  const nm = totalMins % 60;
  const timeStr = `${nh.toString().padStart(2, '0')}:${nm.toString().padStart(2, '0')}`;
  return [...next, { time: timeStr, price: Math.round(nextPrice * 100) / 100 }];
}

function generateInitialChartData(basePrice: number): ChartPoint[] {
  let running = basePrice;
  return TIMESLOTS.map((time) => {
    running = running + (Math.random() - 0.48) * 8;
    return { time, price: Math.round(running * 100) / 100 };
  });
}

function formatINR(n: number, fractionDigits = 2): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'decimal',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(n);
}

export function BentoFeatures() {
  // NOTE: Data below is SIMULATED (client-side randomized tick) until a real
  // market-data API (e.g. NSE/BSE feed) is wired through the existing stocks
  // routes. All values — chart line, current price, % change, margin, and the
  // top-movers list — update from a single shared tick so they never drift
  // out of sync.
  const [mounted, setMounted] = useState(false);
  const [reliancePrice, setReliancePrice] = useState<number>(SSR_RELIANCE);
  const [chartData, setChartData] = useState<ChartPoint[]>(SSR_CHART);
  const [availableMargin, setAvailableMargin] = useState<number>(BASE_MARGIN);
  const [topGainers, setTopGainers] = useState<StockRow[]>(SSR_GAINERS);
  const [topLosers, setTopLosers] = useState<StockRow[]>(SSR_LOSERS);
  const [orderBook, setOrderBook] = useState(SSR_ORDERBOOK);

  useEffect(() => {
    setMounted(true);
    setReliancePrice(Math.round((BASE_RELIANCE_OPEN + (Math.random() - 0.4) * 30) * 100) / 100);
    setChartData(generateInitialChartData(BASE_RELIANCE_OPEN));
    setAvailableMargin(BASE_MARGIN);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const tick = () => {
      setReliancePrice((prevR) => {
        const deltaPct = (Math.random() - 0.48) * 0.004;
        const nextR = Math.round(prevR * (1 + deltaPct) * 100) / 100;

        setChartData((prevChart) => tickChartForward(prevChart, nextR));

        setOrderBook([
          { side: 'BUY', qty: 50, price: Math.round(nextR * 100) / 100 },
          { side: 'SELL', qty: 30, price: Math.round((nextR + 1.5) * 100) / 100 },
          { side: 'BUY', qty: 100, price: Math.round((nextR - 0.5) * 100) / 100 },
        ]);

        return nextR;
      });

      setAvailableMargin((prevM) => {
        const drift = (Math.random() - 0.45) * 0.0008;
        return Math.round(prevM * (1 + drift) * 100) / 100;
      });

      setTopGainers((prev) =>
        prev.map((g) => {
          const newPct = Math.max(0.5, g.changePercent + (Math.random() - 0.5) * 0.3);
          const newPrice = Math.round(g.price * (1 + (newPct - g.changePercent) / 100) * 100) / 100;
          return { ...g, changePercent: Math.round(newPct * 100) / 100, price: newPrice };
        })
      );

      setTopLosers((prev) =>
        prev.map((l) => {
          const newPct = Math.min(-0.3, l.changePercent + (Math.random() - 0.5) * 0.25);
          const newPrice = Math.round(l.price * (1 + (newPct - l.changePercent) / 100) * 100) / 100;
          return { ...l, changePercent: Math.round(newPct * 100) / 100, price: newPrice };
        })
      );
    };

    const id = setInterval(tick, 8000);
    return () => clearInterval(id);
  }, [mounted]);

  const relianceChange = useMemo(() => reliancePrice - BASE_RELIANCE_OPEN, [reliancePrice]);
  const relianceChangePct = useMemo(
    () => (relianceChange / BASE_RELIANCE_OPEN) * 100,
    [relianceChange]
  );
  const reliancePositive = relianceChange >= 0;
  const chartColor = reliancePositive ? '#22C55E' : '#EF4444';

  return (
    <div className="relative py-3 sm:py-4 lg:py-6 w-full">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />

      <motion.div
        className="grid grid-cols-2 gap-6 items-stretch w-full z-10 relative"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {/* RELIANCE Chart Card (Top-Left) */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="bg-card border border-border/40 rounded-2xl p-8 hover:border-border hover:shadow-xl transition-all flex flex-col group overflow-hidden"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-lg text-foreground mb-0.5">RELIANCE</h3>
              <p className="text-muted-foreground text-xs">Reliance Industries Ltd.</p>
            </div>
            <div className="text-right">
              <div className="text-xl font-mono tabular-nums text-foreground font-bold leading-tight">
                <span className="font-sans">₹</span>
                {formatINR(reliancePrice)}
              </div>
              <div
                className={cn(
                  'text-xs font-mono tabular-nums font-medium',
                  reliancePositive ? 'text-success' : 'text-error'
                )}
              >
                {reliancePositive ? '+' : ''}
                <span className="font-sans">₹</span>
                {formatINR(Math.abs(relianceChange))} ({reliancePositive ? '+' : ''}
                {relianceChangePct.toFixed(2)}%)
              </div>
            </div>
          </div>
          <div className="flex-1 w-full min-h-[140px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                <YAxis domain={['dataMin - 10', 'dataMax + 10']} hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111111',
                    border: '1px solid #222',
                    borderRadius: 8,
                    fontSize: 12,
                    fontFamily: 'monospace',
                  }}
                  labelStyle={{ color: '#999' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) => [[<span className="font-sans" key="rs">₹</span>, formatINR(value)], 'Price']}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke={chartColor}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Available Margin Card (Top-Right) */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="bg-card border border-border/40 rounded-2xl p-8 hover:border-border hover:shadow-xl transition-all flex flex-col justify-center group overflow-hidden"
        >
          <LiveTicker
            key={availableMargin}
            initialValue={availableMargin}
            label="Available Margin"
            size="sm"
          />
        </motion.div>

        {/* Order Book Card (Bottom-Left) */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="bg-card border border-border/40 rounded-2xl p-8 hover:border-border hover:shadow-xl transition-all flex flex-col group overflow-hidden"
        >
          <h3 className="font-bold text-sm text-muted-foreground tracking-widest uppercase mb-4">
            Order Book
          </h3>
          <div className="space-y-2 font-mono tabular-nums text-sm flex-1 flex flex-col justify-center">
            {orderBook.map((o, i) => (
              <div
                key={i}
                className={cn(
                  'flex justify-between items-center px-2 py-1.5 rounded',
                  o.side === 'BUY' ? 'text-success bg-success/10' : 'text-error bg-error/10'
                )}
              >
                <span>
                  {o.side} {o.qty}
                </span>
                <span>
                  <span className="font-sans">₹</span>
                  {formatINR(o.price)}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Movers Card (Bottom-Right): Top Gainers + Top Losers combined */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          className="bg-card border border-border/40 rounded-2xl p-8 hover:border-border hover:shadow-xl transition-all flex flex-col justify-between group overflow-hidden"
        >
          <h3 className="font-bold text-sm text-muted-foreground tracking-widest uppercase mb-4">
            Top Movers
          </h3>

          <div className="flex flex-col gap-3 flex-1 justify-center">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-success mb-1.5 font-semibold">
                Top Gainers
              </div>
              <div className="space-y-1.5">
                {topGainers.map((g) => (
                  <div
                    key={g.name}
                    className="flex justify-between items-center py-1"
                  >
                    <div>
                      <div className="font-bold text-sm text-foreground leading-tight">{g.name}</div>
                      <div className="text-[11px] text-muted-foreground leading-tight">{g.label}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono tabular-nums text-success font-bold text-sm leading-tight">
                        +{g.changePercent.toFixed(2)}%
                      </div>
                      <div className="font-mono tabular-nums text-[11px] text-muted-foreground leading-tight">
                        <span className="font-sans">₹</span>
                        {formatINR(g.price)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] uppercase tracking-widest text-error mb-1.5 font-semibold">
                Top Losers
              </div>
              <div className="space-y-1.5">
                {topLosers.map((l) => (
                  <div
                    key={l.name}
                    className="flex justify-between items-center py-1"
                  >
                    <div>
                      <div className="font-bold text-sm text-foreground leading-tight">{l.name}</div>
                      <div className="text-[11px] text-muted-foreground leading-tight">{l.label}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono tabular-nums text-error font-bold text-sm leading-tight">
                        {l.changePercent.toFixed(2)}%
                      </div>
                      <div className="font-mono tabular-nums text-[11px] text-muted-foreground leading-tight">
                        <span className="font-sans">₹</span>
                        {formatINR(l.price)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
