"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type CelebrationProps = {
  /** When this value changes (and is truthy), the celebration plays once. */
  trigger: unknown;
  children?: React.ReactNode;
  /** Optional message shown beside the check. Defaults to "Done". */
  message?: string;
};

/**
 * A tasteful, one-shot micro-celebration tied to a real achievement. Plays a
 * brief scale + opacity pulse on a checkmark (no confetti, no flashing) when
 * `trigger` becomes truthy, then settles back. Designed to feel earned, not
 * manufactured.
 *
 * Wrap it around a button/element that records the achievement, e.g.:
 *   <MicroCelebration trigger={completed}>Mark Complete</MicroCelebration>
 */
export function MicroCelebration({
  trigger,
  children,
  message = "Done",
}: CelebrationProps) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (trigger) {
      setShow(true);
      const t = setTimeout(() => setShow(false), reduce ? 400 : 1600);
      return () => clearTimeout(t);
    }
  }, [trigger, reduce]);

  return (
    <span className="relative inline-flex">
      {children}
      <AnimatePresence>
        {show && (
          <motion.span
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
            transition={{
              duration: reduce ? 0.15 : 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ willChange: "transform, opacity" }}
            className="pointer-events-none absolute -right-1 -top-1 flex items-center gap-1 rounded-full bg-background px-1.5 py-0.5 text-[10px] font-mono font-semibold text-green-400 ring-1 ring-green-500/30 shadow-lg"
            aria-live="polite"
          >
            <CheckCircle2 className="h-3 w-3" />
            {message}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
