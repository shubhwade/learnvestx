'use client';

import { useState } from 'react';
import { Activity, TrendingUp, ShieldCheck, Landmark } from 'lucide-react';
import { LiveTicker } from '@/components/ui/live-ticker';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const tabs = [
  {
    id: 'balance',
    title: 'Track Every Trade',
    desc: 'See all your virtual holdings and execution history in one unified place.',
    icon: Activity,
    iconAnimation: 'group-hover:animate-pulse',
    contentHeading: 'Track Every Trade, Down to the Rupee',
    content: 'Monitor your portfolio performance with real-time accuracy. Our live dashboard ensures you always know your P&L, margins, and open positions.',
    buttonText: 'View Dashboard'
  },
  {
    id: 'spending',
    title: 'Live P&L Tracking',
    desc: 'Watch your gains and losses update in real time as the market moves.',
    icon: TrendingUp,
    iconAnimation: 'group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform',
    contentHeading: 'Intelligent Spending Insights',
    content: 'Categorize and analyze your transactions effortlessly. Our AI-driven insights help you optimize your cash flow like never before.',
    buttonText: 'Start tracking'
  },
  {
    id: 'global',
    title: 'Full NSE & BSE Access',
    desc: 'Trade the same stocks listed on India\'s major exchanges, with real pricing.',
    icon: Landmark,
    iconAnimation: 'group-hover:scale-110 transition-transform',
    contentHeading: 'Borderless Transactions',
    content: 'Send and receive money globally without the exorbitant fees. Our network spans over 150 countries with instant settlement.',
    buttonText: 'Explore reach'
  },
  {
    id: 'secure',
    title: 'Zero Real Risk',
    desc: 'Practice with confidence — every trade uses virtual capital, never real money.',
    icon: ShieldCheck,
    iconAnimation: 'group-hover:scale-110 transition-transform',
    contentHeading: 'Bank-Level Security',
    content: 'Your data and funds are protected by state-of-the-art encryption, biometric auth, and continuous fraud monitoring.',
    buttonText: 'Read about security'
  }
];

export function FeaturesTabs() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <motion.section 
      id="features" 
      className="bg-background w-full"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
      }}
    >
      <div className="max-w-7xl mx-auto px-6 border-x border-b border-border w-full">
        
        {/* Desktop Layout */}
        <div className="hidden lg:flex lg:flex-col">
          <div className="text-muted-foreground h-auto bg-background border-b border-border flex items-stretch justify-start overflow-x-auto rounded-none p-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "group flex-1 flex flex-col justify-start items-start text-left p-6 border-r border-border last:border-none min-h-[120px] transition-colors relative",
                  activeTab === tab.id ? "bg-card text-foreground" : "bg-background hover:bg-card/50"
                )}
              >
                {activeTab === tab.id && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-foreground" />
                )}
                <div className="flex w-full justify-between items-start mb-4">
                  <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">{tab.title}</h3>
                  <tab.icon className={cn("w-4 h-4", activeTab === tab.id ? "text-foreground" : "text-muted-foreground", tab.iconAnimation)} />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{tab.desc}</p>
              </button>
            ))}
          </div>

          <div className="bg-card grid grid-cols-2 overflow-hidden min-h-[500px]">
            {tabs.map((tab) => (
              activeTab === tab.id && (
                <div key={tab.id} className="contents">
                  <div className="border-r border-border flex flex-col justify-center gap-6 p-12">
                    <h4 className="text-foreground text-3xl font-display font-semibold lg:text-4xl">{tab.contentHeading}</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed max-w-md">{tab.content}</p>
                    <div className="pt-4">
                      <Button render={<Link href="/signup" />} className="bg-foreground text-background hover:bg-foreground/90 rounded h-10 px-6 font-semibold">
                        {tab.buttonText}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="relative flex items-center justify-center p-12 bg-background/50">
                    <div className="w-full h-full bg-card border border-border rounded-lg flex flex-col items-center justify-center shadow-xl p-8 relative overflow-hidden">
                       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                       
                       <div className="z-10 flex flex-col items-center justify-center w-full">
                         <TabVisual tabId={tab.id} />
                       </div>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>

        {/* Mobile Layout (Accordion style fallback) */}
        <div className="block lg:hidden">
          {tabs.map((tab) => (
            <div key={tab.id} className="bg-background border-b border-border last:border-none">
              <div className="flex flex-col justify-center gap-4 px-6 py-12">
                <h4 className="text-foreground text-2xl font-semibold font-display">{tab.title}</h4>
                <p className="text-muted-foreground">{tab.content}</p>
                <div>
                  <Button render={<Link href="/signup" />} variant="outline" className="mt-4 bg-background border-border hover:bg-accent rounded-sm h-10 px-6">
                    Start Learning
                  </Button>
                </div>
              </div>
              <div className="relative flex h-auto items-center justify-center border-t border-border p-6 bg-card/20">
                <div className="w-full bg-card border border-border rounded-lg p-6 shadow-xl flex items-center justify-center min-h-[250px] relative overflow-hidden">
                   <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                   <div className="z-10 flex flex-col items-center justify-center w-full">
                     <TabVisual tabId={tab.id} />
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}

function TabVisual({ tabId }: { tabId: string }) {
  if (tabId === 'balance') {
    return (
      <div className="w-full flex flex-col items-start text-left z-10">
        <div className="w-full flex justify-between items-end border-b border-border pb-4 mb-4">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">Total P&L</div>
            <div className="text-3xl font-mono tabular-nums text-success font-bold">+<span className="font-sans">₹</span>12,450.00</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">Today</div>
            <div className="text-xl font-mono tabular-nums text-error font-bold">-<span className="font-sans">₹</span>840.00</div>
          </div>
        </div>
        <div className="w-full flex flex-col gap-3">
          <div className="flex justify-between items-center bg-background/50 p-3 rounded border border-border">
            <div className="font-mono text-sm">RELIANCE</div>
            <div className="font-mono tabular-nums text-sm text-success">+4.2%</div>
          </div>
          <div className="flex justify-between items-center bg-background/50 p-3 rounded border border-border">
            <div className="font-mono text-sm">TCS</div>
            <div className="font-mono tabular-nums text-sm text-error">-1.1%</div>
          </div>
          <div className="flex justify-between items-center bg-background/50 p-3 rounded border border-border">
            <div className="font-mono text-sm">HDFCBANK</div>
            <div className="font-mono tabular-nums text-sm text-success">+0.8%</div>
          </div>
        </div>
      </div>
    );
  }

  if (tabId === 'spending') {
    return (
      <div className="z-10">
        <LiveTicker initialValue={54582000.00} currency={true} label="Live P&L Tracking" />
      </div>
    );
  }

  if (tabId === 'global') {
    return (
      <div className="w-full flex flex-col gap-3 z-10 h-[250px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'none' }}>
        {[
          { ticker: 'RELIANCE', price: '2,845.60', change: '+1.2%', up: true },
          { ticker: 'TCS', price: '3,920.15', change: '-0.4%', up: false },
          { ticker: 'HDFCBANK', price: '1,440.00', change: '+0.8%', up: true },
          { ticker: 'INFY', price: '1,650.75', change: '+2.1%', up: true },
          { ticker: 'ICICIBANK', price: '1,080.30', change: '-1.1%', up: false },
          { ticker: 'SBIN', price: '750.45', change: '+0.3%', up: true },
        ].map((stock) => (
          <div key={stock.ticker} className="flex justify-between items-center bg-background/50 p-3 rounded border border-border hover:bg-card/50 transition-colors">
            <div className="font-mono text-sm">{stock.ticker}</div>
            <div className="flex gap-4 items-center justify-end text-right">
              <div className="font-mono tabular-nums text-sm"><span className="font-sans">₹</span>{stock.price}</div>
              <div className={cn("font-mono tabular-nums text-sm w-16 text-right", stock.up ? "text-success" : "text-error")}>{stock.change}</div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tabId === 'secure') {
    return (
      <div className="w-full flex flex-col items-center justify-center gap-6 z-10">
        <ShieldCheck className="w-16 h-16 text-success opacity-80" />
        <div className="w-full flex flex-col gap-3">
          <div className="flex justify-between items-center bg-error/10 p-4 rounded border border-error/20">
            <div className="font-sans text-sm text-error font-medium">Real Money at Risk</div>
            <div className="font-mono tabular-nums text-lg text-error font-bold"><span className="font-sans">₹</span>0</div>
          </div>
          <div className="flex justify-between items-center bg-success/10 p-4 rounded border border-success/20">
            <div className="font-sans text-sm text-success font-medium">Virtual Capital Provided</div>
            <div className="font-mono tabular-nums text-lg text-success font-bold"><span className="font-sans">₹</span>1,00,000</div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
