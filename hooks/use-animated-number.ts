"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/**
 * Smoothly animates a number from its previous value to `target` using an
 * ease-out-cubic curve over `duration` ms via requestAnimationFrame.
 *
 * Lifted from the landing-page hero terminal so the dashboard carries the same
 * "live data" feel. When `prefers-reduced-motion` is set, the value snaps
 * instantly with no animation.
 */
export function useAnimatedNumber(target: number, duration = 600): number {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(target);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const fromRef = useRef(target);

  useEffect(() => {
    const from = fromRef.current;
    if (reduce || from === target) {
      // Snap instantly — no motion.
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      fromRef.current = target;
      setDisplay(target);
      return;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    startRef.current = null;

    const step = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const prog = Math.min((ts - startRef.current) / duration, 1);
      // ease-out-cubic
      const ease = 1 - Math.pow(1 - prog, 3);
      setDisplay(from + (target - from) * ease);
      if (prog < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        fromRef.current = target;
        setDisplay(target);
      }
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, reduce]);

  return display;
}
