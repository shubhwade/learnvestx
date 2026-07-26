'use client';

import { Marquee } from "@/components/ui/marquee";

const stocks = [
  { name: "RELIANCE", ticker: "RELIANCE.NS", color: "#1D4ED8" }, // Blue
  { name: "TCS", ticker: "TCS.NS", color: "#DC2626" }, // Red
  { name: "HDFC BANK", ticker: "HDFCBANK.NS", color: "#DC2626" }, // Red
  { name: "INFY", ticker: "INFY.NS", color: "#2563EB" }, // Blue
  { name: "ICICI BANK", ticker: "ICICIBANK.NS", color: "#EA580C" }, // Orange
  { name: "SBI", ticker: "SBIN.NS", color: "#1E3A8A" }, // Dark Blue
  { name: "ITC", ticker: "ITC.NS", color: "#1E3A8A" }, // Dark Blue
  { name: "BHARTI AIRTEL", ticker: "BHARTIARTL.NS", color: "#DC2626" }, // Red
];

export function MarqueeRow() {
  return (
    <section className="bg-background w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 border-x border-b border-border bg-card overflow-hidden py-12 text-center md:py-20 w-full">
        <h2 className="text-muted-foreground text-sm uppercase tracking-widest font-semibold mb-8">
          TRADE 500+ REAL NSE & BSE STOCKS
        </h2>
        <div className="relative mt-4 w-full flex items-center h-20">
          {/* Fade masks against bg-card */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-card to-transparent"></div>
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-card to-transparent"></div>

          <Marquee pauseOnHover className="[--duration:40s]">
            {stocks.map((stock, idx) => (
              <div 
                key={idx}
                className="flex-shrink-0 flex flex-col items-center justify-center min-w-fit px-16 cursor-default group relative h-full py-2"
              >
                <div 
                  className="font-display font-bold text-2xl text-muted-foreground opacity-70 group-hover:opacity-100 transition-all duration-300 relative z-10"
                  style={{ "--hover-color": stock.color } as React.CSSProperties}
                  onMouseEnter={(e) => (e.currentTarget.style.color = stock.color)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '')}
                >
                  {stock.name}
                </div>
                <div className="font-mono text-xs text-muted-foreground tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute -bottom-2">
                  {stock.ticker}
                </div>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
