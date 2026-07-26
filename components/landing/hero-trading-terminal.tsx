'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, ResponsiveContainer, Tooltip, YAxis } from 'recharts';
import { cn } from '@/lib/utils';

/* ─── Types ─────────────────────────────────────────────────────────────── */
type ChartPoint = { t: string; p: number };
type TradeRow = {
  uid: string;          // unique key (timestamp + random)
  side: 'BUY' | 'SELL';
  qty: number;
  symbol: string;
  price: number;
  isUser?: boolean;     // true = visitor-triggered
};

/* ─── Stock universe ─────────────────────────────────────────────────────── */
type StockId = 'RELIANCE' | 'TCS' | 'INFY' | 'HDFCBANK';

const STOCKS: Record<StockId, { base: number; label: string; ex: string }> = {
  RELIANCE: { base: 2847.5,  label: 'RELIANCE', ex: 'NSE · EQ' },
  TCS:      { base: 3912.1,  label: 'TCS',       ex: 'NSE · EQ' },
  INFY:     { base: 1650.25, label: 'INFY',      ex: 'NSE · EQ' },
  HDFCBANK: { base: 1724.8,  label: 'HDFCBANK',  ex: 'NSE · EQ' },
};
const STOCK_IDS = Object.keys(STOCKS) as StockId[];

/* ─── Ambient trade pool ─────────────────────────────────────────────────── */
const AMBIENT_POOL: Omit<TradeRow, 'uid'>[] = [
  { side: 'BUY',  qty: 20, symbol: 'RELIANCE',  price: 2847.5  },
  { side: 'SELL', qty: 10, symbol: 'TCS',       price: 3912.10 },
  { side: 'BUY',  qty: 50, symbol: 'HDFCBANK',  price: 1724.80 },
  { side: 'SELL', qty: 15, symbol: 'INFY',      price: 1650.25 },
  { side: 'BUY',  qty: 25, symbol: 'TATAMOTORS',price: 1024.3  },
  { side: 'BUY',  qty: 40, symbol: 'SBIN',      price: 820.50  },
  { side: 'SELL', qty: 8,  symbol: 'BAJFINANCE', price: 7150.00 },
  { side: 'BUY',  qty: 30, symbol: 'ICICIBANK', price: 1180.90 },
  { side: 'SELL', qty: 12, symbol: 'ITC',       price: 455.70  },
  { side: 'BUY',  qty: 18, symbol: 'KOTAKBANK', price: 1832.60 },
];

/* ─── Helpers ────────────────────────────────────────────────────────────── */
const TIMES = ['09:15','09:20','09:25','09:30','09:35','09:40','09:45','09:50','09:55','10:00','10:05','10:10'];

function makeChart(base: number): ChartPoint[] {
  let p = base;
  return TIMES.map((t, i) => {
    p += Math.sin(i / 1.8) * 3.5 + (Math.random() - 0.48) * 5;
    return { t, p: Math.round(p * 100) / 100 };
  });
}

function pad2(n: number) { return n.toString().padStart(2, '0'); }

function stepChart(prev: ChartPoint[], nextP: number): ChartPoint[] {
  const rest = prev.slice(1);
  const [h, m] = prev[prev.length - 1].t.split(':').map(Number);
  let tm = h * 60 + m + 5;
  if (tm > 930) tm = 555;
  const nh = Math.floor(tm / 60), nm = tm % 60;
  return rest.concat([{ t: `${pad2(nh)}:${pad2(nm)}`, p: Math.round(nextP * 100) / 100 }]);
}

function fmt(n: number, d = 2) {
  return new Intl.NumberFormat('en-IN', {
    style: 'decimal',
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  }).format(n);
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function INR() { return <span className="font-sans">₹</span>; }

/* ─── Animated counter ───────────────────────────────────────────────────── */
function useAnimatedNumber(target: number, duration = 600) {
  const [display, setDisplay] = useState(target);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const fromRef = useRef(target);

  useEffect(() => {
    const from = fromRef.current;
    if (from === target) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    startRef.current = null;

    const step = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const prog = Math.min((ts - startRef.current) / duration, 1);
      // ease-out-cubic
      const ease = 1 - Math.pow(1 - prog, 3);
      setDisplay(from + (target - from) * ease);
      if (prog < 1) rafRef.current = requestAnimationFrame(step);
      else { fromRef.current = target; setDisplay(target); }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, duration]);

  return display;
}

/* ─── Chart cross-fade wrapper ───────────────────────────────────────────── */
function ChartView({
  data,
  stroke,
  chartKey,
}: {
  data: ChartPoint[];
  stroke: string;
  chartKey: string;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={chartKey}
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <YAxis domain={['dataMin - 8', 'dataMax + 8']} hide />
            <Tooltip
              contentStyle={{
                backgroundColor: '#000000',
                border: '1px solid #2b2b2b',
                borderRadius: 8,
                fontSize: 11,
                fontFamily: 'monospace',
                boxShadow: '0 6px 24px rgba(0,0,0,0.5)',
              }}
              labelStyle={{ color: '#888' }}
              itemStyle={{ color: '#fff' }}
              formatter={(v: number) => [`₹${fmt(v)}`, 'Price']}
            />
            <defs>
              <linearGradient id={`heroStroke-${chartKey}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="55%" stopColor={stroke} />
              </linearGradient>
            </defs>
            <Line
              type="monotone"
              dataKey="p"
              stroke={`url(#heroStroke-${chartKey})`}
              strokeWidth={2.2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export function HeroTradingTerminal() {
  const [mounted, setMounted] = useState(false);
  const [activeStock, setActiveStock] = useState<StockId>('RELIANCE');
  const [prices, setPrices] = useState<Record<StockId, number>>({
    RELIANCE: STOCKS.RELIANCE.base,
    TCS:      STOCKS.TCS.base,
    INFY:     STOCKS.INFY.base,
    HDFCBANK: STOCKS.HDFCBANK.base,
  });
  const [charts, setCharts] = useState<Record<StockId, ChartPoint[]>>({
    RELIANCE: TIMES.map((t, i) => ({ t, p: STOCKS.RELIANCE.base + Math.sin(i / 2) * 8 })),
    TCS:      TIMES.map((t, i) => ({ t, p: STOCKS.TCS.base      + Math.sin(i / 2) * 8 })),
    INFY:     TIMES.map((t, i) => ({ t, p: STOCKS.INFY.base     + Math.sin(i / 2) * 8 })),
    HDFCBANK: TIMES.map((t, i) => ({ t, p: STOCKS.HDFCBANK.base + Math.sin(i / 2) * 8 })),
  });

  // Portfolio value state
  const [portfolioValue, setPortfolioValue] = useState(100000);
  const animatedPortfolio = useAnimatedNumber(portfolioValue);

  // Recent trades feed
  const [trades, setTrades] = useState<TradeRow[]>(() => [
    { uid: uid(), side: 'BUY',  qty: 20, symbol: 'RELIANCE',  price: 2847.5  },
    { uid: uid(), side: 'SELL', qty: 10, symbol: 'TCS',       price: 3912.10 },
    { uid: uid(), side: 'BUY',  qty: 50, symbol: 'HDFCBANK',  price: 1724.80 },
    { uid: uid(), side: 'SELL', qty: 15, symbol: 'INFY',      price: 1650.25 },
  ]);

  // Button press animation state
  const [pressing, setPressing] = useState<'BUY' | 'SELL' | null>(null);

  // Chart key for cross-fade (changes on stock switch)
  const [chartKey, setChartKey] = useState<string>('RELIANCE-0');

  const prevStockRef = useRef<StockId>('RELIANCE');

  // Mount: initialise with proper random charts
  useEffect(() => {
    setMounted(true);
    const initial: Record<StockId, ChartPoint[]> = {} as Record<StockId, ChartPoint[]>;
    STOCK_IDS.forEach(id => { initial[id] = makeChart(STOCKS[id].base); });
    setCharts(initial);
    setPrices({
      RELIANCE: STOCKS.RELIANCE.base,
      TCS:      STOCKS.TCS.base,
      INFY:     STOCKS.INFY.base,
      HDFCBANK: STOCKS.HDFCBANK.base,
    });
  }, []);

  // Price & chart ticks for all stocks
  useEffect(() => {
    if (!mounted) return;

    const tickPrice = setInterval(() => {
      setPrices(prev => {
        const next = { ...prev };
        STOCK_IDS.forEach(id => {
          const factor = 1 + (Math.random() - 0.48) * 0.003;
          const nextP = Math.round(prev[id] * factor * 100) / 100;
          next[id] = nextP;
          setCharts(pc => ({ ...pc, [id]: stepChart(pc[id], nextP) }));
        });
        return next;
      });
    }, 4500);

    // Ambient trades
    const rotateTrade = setInterval(() => {
      const pick = AMBIENT_POOL[Math.floor(Math.random() * AMBIENT_POOL.length)];
      const jittered: TradeRow = {
        uid: uid(),
        side: pick.side,
        qty: pick.qty,
        symbol: pick.symbol,
        price: Math.round(pick.price * (1 + (Math.random() - 0.5) * 0.004) * 100) / 100,
      };
      setTrades(q => [jittered, ...q].slice(0, 4));
    }, 3200);

    return () => {
      clearInterval(tickPrice);
      clearInterval(rotateTrade);
    };
  }, [mounted]);

  /* ── Stock switcher ── */
  const handleSwitchStock = useCallback((id: StockId) => {
    if (id === activeStock) return;
    prevStockRef.current = activeStock;
    setActiveStock(id);
    setChartKey(`${id}-${Date.now()}`);
  }, [activeStock]);

  /* ── BUY / SELL handler ── */
  const handleTrade = useCallback((side: 'BUY' | 'SELL') => {
    setPressing(side);
    setTimeout(() => setPressing(null), 300);

    const price = prices[activeStock];
    const qty = Math.floor(Math.random() * 20) + 5;
    const newTrade: TradeRow = {
      uid: uid(),
      side,
      qty,
      symbol: activeStock,
      price,
      isUser: true,
    };

    setTrades(q => [newTrade, ...q].slice(0, 4));

    // Portfolio flash
    const impact = side === 'BUY' ? -(qty * price * 0.00015) : (qty * price * 0.00015);
    const delta = Math.round((Math.random() * 1800 + 400) * (side === 'BUY' ? 1 : -1) * 0.6);
    setPortfolioValue(prev => Math.max(50000, prev + delta));
  }, [activeStock, prices]);

  /* ── Derived display values ── */
  const price = prices[activeStock];
  const base = STOCKS[activeStock].base;
  const change = price - base;
  const changePct = (change / base) * 100;
  const pos = change >= 0;
  const stroke = pos ? '#22C55E' : '#EF4444';

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* "Try it" label */}
      <div className="flex items-center justify-center gap-2 text-[11px] text-muted-foreground/60 font-mono select-none">
        <span className="w-8 h-px bg-border/60" />
        Try it — this is a live preview
        <span className="w-8 h-px bg-border/60" />
      </div>

      {/* Terminal card */}
      <div className="bg-card border border-border rounded-sm p-2 sm:p-3 md:p-4 lg:rounded-md w-full mx-auto overflow-hidden self-center shadow-2xl">
        <div className="relative size-full overflow-hidden rounded-sm lg:rounded-md bg-background flex flex-col">

          {/* Top bar — minimal, no chrome dots */}
          <div className="h-8 shrink-0 border-b border-border bg-gradient-to-b from-white/5 to-transparent flex items-center justify-center px-3">
            <div className="h-5 w-auto px-3 rounded bg-white/5 border border-border/60 text-[10px] font-mono text-muted-foreground flex items-center justify-center">
              app.learnvestx.com/dashboard/stocks
            </div>
          </div>

          {/* Content area — fixed layout, never grows */}
          <div className="flex flex-col p-3 sm:p-4 gap-3">

            {/* ── Stock switcher tabs ── */}
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
              {STOCK_IDS.map(id => (
                <button
                  key={id}
                  onClick={() => handleSwitchStock(id)}
                  className={cn(
                    'relative shrink-0 px-2.5 py-1 rounded text-[11px] font-mono font-semibold tracking-wide transition-all duration-200',
                    'hover:brightness-125 active:scale-95',
                    activeStock === id
                      ? 'bg-foreground/10 text-foreground'
                      : 'text-muted-foreground hover:text-foreground/80'
                  )}
                >
                  {id}
                  {activeStock === id && (
                    <motion.span
                      layoutId="tab-underline"
                      className="absolute bottom-0 inset-x-1 h-[2px] rounded-full bg-primary"
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* ── Stock header ── */}
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground font-mono font-semibold">
                    NSE · Real-time Feed
                  </div>
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <AnimatePresence mode="wait">
                    <motion.h3
                      key={`label-${activeStock}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="text-lg sm:text-xl font-bold text-foreground font-display leading-none"
                    >
                      {STOCKS[activeStock].label}
                    </motion.h3>
                  </AnimatePresence>
                  <span className="text-[11px] text-muted-foreground">{STOCKS[activeStock].ex}</span>
                </div>
              </div>
              <div className="text-right">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`price-${activeStock}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="font-mono tabular-nums font-bold text-foreground text-lg sm:text-xl leading-none"
                  >
                    <INR />{fmt(price)}
                  </motion.div>
                </AnimatePresence>
                <div className={cn(
                  'text-[11px] sm:text-xs font-mono tabular-nums font-medium mt-1',
                  pos ? 'text-green-400' : 'text-red-400'
                )}>
                  {pos ? '+' : ''}<INR />{fmt(Math.abs(change))} ({pos ? '+' : ''}{changePct.toFixed(2)}%)
                </div>
              </div>
            </div>

            {/* ── Chart — fixed height, never grows ── */}
            <div className="relative h-[128px] w-full shrink-0">
              <ChartView
                data={charts[activeStock]}
                stroke={stroke}
                chartKey={chartKey}
              />
            </div>

            {/* ── BUY / SELL buttons ── */}
            <div className="flex items-center gap-2">
              <motion.button
                onClick={() => handleTrade('BUY')}
                animate={pressing === 'BUY' ? { scale: 0.93 } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 600, damping: 30 }}
                className={cn(
                  'flex-1 h-8 sm:h-9 rounded text-[12px] sm:text-sm font-bold font-mono tracking-wide',
                  'bg-foreground text-background',
                  'hover:brightness-110 active:scale-95 transition-all duration-150',
                )}
              >
                BUY
              </motion.button>
              <motion.button
                onClick={() => handleTrade('SELL')}
                animate={pressing === 'SELL' ? { scale: 0.93 } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 600, damping: 30 }}
                className={cn(
                  'flex-1 h-8 sm:h-9 rounded text-[12px] sm:text-sm font-bold font-mono tracking-wide',
                  'border border-border bg-background text-foreground',
                  'hover:bg-accent hover:brightness-110 active:scale-95 transition-all duration-150',
                )}
              >
                SELL
              </motion.button>
            </div>

            {/* ── Portfolio value ── */}
            <div className="flex items-center justify-between px-0.5">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground/70 font-mono font-semibold">
                Portfolio Value
              </span>
              <span className="font-mono tabular-nums text-xs sm:text-sm font-bold text-foreground">
                <INR />{fmt(animatedPortfolio, 0)}
              </span>
            </div>

            {/* ── Recent trades feed — fixed height, no reflow ── */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground/70 font-mono font-semibold">
                  Recent Trades
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[10px] font-mono text-green-400/80">Streaming</span>
                </div>
              </div>
              {/* Fixed-height container: exactly 4 rows × ~38px + 3 gaps × 6px = 170px — overflow hidden kills any reflow */}
              <div className="h-[170px] overflow-hidden flex flex-col gap-1.5">
                <AnimatePresence initial={false}>
                  {trades.slice(0, 4).map(r => (
                    <motion.div
                      key={r.uid}
                      initial={{ opacity: 0, y: -10, filter: 'blur(3px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, filter: 'blur(4px)', transition: { duration: 0.2 } }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className={cn(
                        'relative flex items-center justify-between rounded-md px-2.5 py-1.5 border transition-all duration-200 shrink-0',
                        r.isUser
                          ? r.side === 'BUY'
                            ? 'border-green-500/30 bg-green-500/10 ring-1 ring-green-500/20'
                            : 'border-red-500/30 bg-red-500/10 ring-1 ring-red-500/20'
                          : r.side === 'BUY'
                            ? 'border-transparent bg-green-500/5'
                            : 'border-transparent bg-red-500/5',
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={cn(
                          'shrink-0 text-[10px] font-mono px-1.5 py-0.5 rounded font-bold tracking-wide',
                          r.side === 'BUY' ? 'text-green-400 bg-green-500/20' : 'text-red-400 bg-red-500/20'
                        )}>
                          {r.side}
                        </span>
                        <span className="font-bold text-xs sm:text-sm text-foreground truncate min-w-0">{r.symbol}</span>
                        <span className="text-[11px] text-muted-foreground font-mono">{r.qty}</span>
                        {r.isUser && (
                          <span className="text-[9px] font-mono text-primary/70 bg-primary/10 px-1 py-0.5 rounded">YOU</span>
                        )}
                      </div>
                      <div className="font-mono tabular-nums text-xs sm:text-sm text-foreground shrink-0 ml-2">
                        <INR />{fmt(r.price)}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* decorative overlays */}
          <div className="pointer-events-none absolute inset-x-0 top-9 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-30" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}
