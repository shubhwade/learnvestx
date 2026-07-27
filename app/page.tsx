'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { NavBar } from '@/components/landing/nav-bar';
import { MarqueeRow } from '@/components/landing/marquee-row';
import { FeaturesTabs } from '@/components/landing/features-tabs';
import { LiveTicker } from '@/components/ui/live-ticker';
import { HeroTradingTerminal } from '@/components/landing/hero-trading-terminal';
import { FaqSection } from '@/components/landing/faq-section';
import { GlobalReachSection } from '@/components/landing/global-reach';
import { BentoFeatures } from '@/components/landing/bento-features';
import { ArrowRight, ArrowUpRight, Activity, TrendingUp, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { signIn } from 'next-auth/react';

export default function LandingPage() {
  const prefersReducedMotion = useReducedMotion();

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black">
      <NavBar />

      {/* Hero Section */}
      <section id="learnvest-hero" className="bg-background w-full relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 border-x border-border w-full">
          {/* Hero Content */}
          <div className="grid gap-10 lg:gap-16 pt-8 pb-4 lg:grid-cols-[1fr_auto] lg:pt-10 lg:pb-6 border-b border-border items-start">

            <motion.div
              className="flex flex-col items-start gap-5 lg:gap-6 max-w-2xl"
              variants={staggerContainer}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                <span className="relative flex h-2 w-2">
                  {!prefersReducedMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                  Market Simulator is Live
                </span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-foreground text-3xl tracking-tight sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold">
                Trade with <span className="font-sans">₹</span>1,00,000 in fake money, real prices.
              </motion.h1>
              <motion.p variants={fadeInUp} className="font-display text-muted-foreground text-base md:text-lg lg:text-xl">
                Practice stock trading, SIPs, and portfolio management in a zero-risk simulator. Real market data, zero financial risk.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col gap-4 w-full">
                {/* Single Consolidated Button Row */}
                <div className="flex flex-wrap items-center justify-start gap-3 w-full">
                  <Button render={<Link href="/signup" />} className="h-12 px-6 bg-foreground text-background font-semibold hover:bg-foreground/90 rounded transition-opacity">
                    Start Trading Free
                  </Button>
                  <Button render={<Link href="/dashboard/lessons" />} variant="outline" className="h-12 px-6 bg-background border border-border text-foreground font-semibold hover:bg-accent rounded transition-opacity animate-none">
                    Browse Lessons
                  </Button>
                  <button
                    onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
                    className="inline-flex items-center gap-2 h-9 px-4 rounded border border-border bg-background text-foreground text-xs font-semibold font-mono hover:bg-accent hover:brightness-110 transition-all duration-150"
                  >
                    {/* Google SVG */}
                    <svg width="15" height="15" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                      <path d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.332 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" fill="#FFC107"/>
                      <path d="M6.306 14.691l6.571 4.819C14.655 15.108 19.001 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" fill="#FF3D00"/>
                      <path d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" fill="#4CAF50"/>
                      <path d="M43.611 20.083H42V20H24v8h11.303a11.966 11.966 0 01-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" fill="#1976D2"/>
                    </svg>
                    Continue with Google
                  </button>
                  <button
                    onClick={() => signIn('github', { callbackUrl: '/dashboard' })}
                    className="inline-flex items-center gap-2 h-9 px-4 rounded border border-border bg-background text-foreground text-xs font-semibold font-mono hover:bg-accent hover:brightness-110 transition-all duration-150"
                  >
                    {/* GitHub SVG */}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                    </svg>
                    Continue with GitHub
                  </button>
                </div>

                {/* Trust badges */}
                <div className="flex flex-col items-start gap-1">
                  <div className="flex items-center gap-3 text-[11px] sm:text-xs font-mono text-muted-foreground mt-1">
                    <span><span className="font-sans">₹</span>1L Virtual Capital</span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span>Live NSE·BSE Data</span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span>100% Risk-Free</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground/40 font-mono mt-1">
                    * No credit card required · 100% simulated environment with virtual funds
                  </p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.5 }}
              className="w-full max-w-[480px] mx-auto lg:mx-0 lg:ml-auto self-start lg:mr-12 lg:-translate-y-4"
            >
              <HeroTradingTerminal />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Marquee Row */}
      <MarqueeRow />

      {/* Features Tabs Section */}
      <FeaturesTabs />

      {/* Center Dashboard Showcase (Replacing How It Works) */}
      <section id="learnvest-dashboard" className="bg-background w-full relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 border-x border-border w-full">
          <div className="border-b border-border grid grid-cols-1 gap-4 py-16 lg:grid-cols-2 lg:gap-12 lg:py-20">
            <h1 className="text-foreground text-3xl tracking-tight font-display font-semibold md:text-5xl">
              Master the Markets, Understand Every Trend, and Execute with Unmatched Precision
            </h1>
            <p className="font-display text-muted-foreground text-base md:text-lg">
              Experience the adrenaline of live trading without the financial risk. Track your portfolio, test your strategies, and learn with real-time stock data.
            </p>
          </div>
          
          <BentoFeatures />
          
          <div className="bg-background border-t border-b border-border flex flex-col items-stretch justify-start overflow-x-auto rounded-none p-0 lg:flex-row">
            
            <div className="text-foreground h-full w-full items-start justify-start rounded-none py-12 lg:pr-8 text-start lg:py-16 lg:border-r border-b lg:border-b-0 border-border lg:last:border-none relative group cursor-pointer hover:bg-card/30 transition-colors">
              <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <h3 className="text-base font-semibold mt-4">Real-Time Execution</h3>
              <p className="mt-2 text-sm text-muted-foreground">Execute virtual buy and sell orders with zero latency, matching live market conditions perfectly.</p>
            </div>
            
            <div className="text-foreground h-full w-full items-start justify-start rounded-none py-12 lg:px-8 text-start lg:py-16 lg:border-r border-b lg:border-b-0 border-border lg:last:border-none relative group cursor-pointer hover:bg-card/30 transition-colors">
              <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <h3 className="text-base font-semibold mt-4">Interactive Micro-Lessons</h3>
              <p className="mt-2 text-sm text-muted-foreground">Track your learning progress through bite-sized modules designed to teach you market fundamentals step-by-step.</p>
            </div>
            
            <div className="text-foreground h-full w-full items-start justify-start rounded-none py-12 lg:px-8 text-start lg:py-16 lg:border-r border-b lg:border-b-0 border-border lg:last:border-none relative group cursor-pointer hover:bg-card/30 transition-colors">
              <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <h3 className="text-base font-semibold mt-4">Global Leaderboard</h3>
              <p className="mt-2 text-sm text-muted-foreground">Compete against thousands of peers and climb the ranks by building the most profitable portfolio.</p>
            </div>
            
            <div className="text-foreground h-full w-full items-start justify-start rounded-none py-12 lg:pl-8 text-start lg:py-16 lg:border-r border-b lg:border-b-0 border-border lg:last:border-none relative group cursor-pointer hover:bg-card/30 transition-colors">
              <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              <h3 className="text-base font-semibold mt-4">Tick-by-Tick Accuracy</h3>
              <p className="mt-2 text-sm text-muted-foreground">Practice with precise, live NSE and BSE data to ensure your strategies work in the real world.</p>
            </div>
            
          </div>
        </div>
      </section>

      {/* Global Reach Section */}
      <GlobalReachSection />

      {/* FAQ Section */}
      <FaqSection />

      {/* CTA Section */}
      <section id="learnvest-cta" className="bg-background w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 border-x border-b border-border w-full">
          <div className="bg-card w-full overflow-hidden py-16 text-center md:py-20">
            <h2 className="text-foreground text-3xl tracking-tight md:text-5xl lg:text-6xl max-w-4xl mx-auto text-balance font-semibold font-display">
             Ready to master the markets?
           </h2>
           <p className="text-muted-foreground mt-6 text-base md:text-xl max-w-2xl mx-auto">
             Join thousands of investors building confidence with LearnVestX.
           </p>
           <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button render={<Link href="/signup" />} className="h-12 px-8 bg-foreground text-background font-semibold hover:bg-foreground/90 rounded transition-opacity w-full sm:w-auto">
                Start Trading Free
              </Button>
              <Button render={<Link href="#learnvest-dashboard" />} variant="outline" className="h-12 px-8 bg-background border border-border text-foreground font-semibold hover:bg-accent rounded transition-opacity w-full sm:w-auto">
                Explore Simulator
              </Button>
           </div>
        </div>
        </div>
      </section>


      {/* Premium Multi-column Footer */}
      <footer className="bg-background w-full mb-12">
        <div className="max-w-7xl mx-auto px-6 border-x border-b border-border w-full">
          <div className="grid grid-cols-1 lg:grid-cols-4 w-full">
            
            {/* Branding Column */}
            <div className="border-b border-border py-12 lg:pr-8 lg:border-r lg:border-b-0 lg:py-16 flex flex-col justify-between">
              <div>
                <div className="text-2xl font-display font-bold mb-4">
                  LearnVest<span className="text-primary">X</span>
                </div>
                <p className="text-muted-foreground text-sm max-w-xs mb-8">
                  Master the Indian stock market through realistic, zero-risk simulations.
                </p>
              </div>
            </div>
            
            {/* Product Links */}
            <div className="border-b border-border py-12 lg:px-8 lg:border-r lg:border-b-0 lg:py-16">
              <h4 className="text-foreground font-semibold mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    Simulator
                  </Link>
                </li>
                <li>
                  <Link href="#learnvest-dashboard" className="hover:text-foreground transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/lessons" className="hover:text-foreground transition-colors">
                    Micro-Lessons
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div className="border-b border-border py-12 lg:px-8 lg:border-r lg:border-b-0 lg:py-16">
              <h4 className="text-foreground font-semibold mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal Links */}
            <div className="border-b border-border py-12 lg:pl-8 lg:border-b-0 lg:py-16">
              <h4 className="text-foreground font-semibold mb-6">Legal</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

          </div>
          

          <div className="border-border border-t flex flex-col items-center justify-between gap-6 px-8 py-6 text-center md:flex-row md:text-left">
            <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} LearnVestX.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Systems Operational
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
