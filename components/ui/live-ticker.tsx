'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useSpring, useTransform, animate } from 'framer-motion';
import { cn } from '@/lib/utils';

interface LiveTickerProps {
  initialValue?: number;
  label?: string;
  currency?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function LiveTicker({ initialValue = 100000.00, label = "Portfolio Value", currency = true, size = 'lg' }: LiveTickerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState("0.00");
  const count = useSpring(0, { duration: 2000, bounce: 0 });

  useEffect(() => {
    const controls = animate(count, initialValue, {
      duration: 2,
      ease: "easeOut",
    });

    return controls.stop;
  }, [initialValue, count]);

  useEffect(() => {
    return count.on("change", (latest) => {
      setDisplayValue(
        new Intl.NumberFormat('en-IN', {
          style: 'decimal',
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(latest)
      );
    });
  }, [count, currency]);

  const sizeClasses = {
    sm: 'text-xl sm:text-2xl lg:text-3xl',
    md: 'text-2xl sm:text-3xl lg:text-4xl',
    lg: 'text-4xl sm:text-5xl lg:text-6xl',
  };

  return (
    <div className="flex flex-col w-full">
      {label && <div className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mb-2">{label}</div>}
      <div
        className={cn(
          "font-mono tabular-nums font-bold tracking-tight text-foreground whitespace-nowrap min-w-0 w-full",
          sizeClasses[size]
        )}
      >
        {currency ? <span className="font-sans">₹</span> : null}{displayValue}
      </div>
      <div className="flex items-center gap-2 mt-4 font-mono text-sm">
        <span className="text-muted-foreground">Live Market Data</span>
        <span className="relative flex h-2 w-2">
          {!prefersReducedMotion && (
             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          )}
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
      </div>
    </div>
  );
}
