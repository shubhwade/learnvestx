"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { Magnetic, SplitText } from "@/components/motion/primitives";

export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [80, 28]);

  return (
    <section ref={ref} className="relative px-3 py-16 sm:px-6">
      <motion.div
        style={{ scale, borderRadius: radius }}
        className="relative mx-auto max-w-7xl overflow-hidden bg-foreground px-6 py-24 text-center text-background sm:py-36"
      >
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(var(--background)) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--background)) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <motion.div
          aria-hidden
          className="absolute -right-24 -top-24 opacity-[0.07]"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <svg width="420" height="420" viewBox="0 0 32 32" fill="none">
            <g stroke="rgb(var(--background))" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 23 L23 9" strokeWidth="3.2" />
              <path d="M15.5 9 H23 V16.5" strokeWidth="3.2" />
            </g>
          </svg>
        </motion.div>

        <div className="relative">
          <div className="mx-auto mb-8 w-fit [&_rect]:fill-background [&_g]:stroke-foreground">
            <LogoMark size={48} />
          </div>
          <h2 className="display mx-auto max-w-4xl text-[clamp(2.75rem,8vw,6.5rem)]">
            <SplitText text="Your future self will thank you." inView />
          </h2>
          <p className="mx-auto mt-6 max-w-md text-background/60">
            Start with five minutes today. Lesson one is waiting, and so is your ₹1,00,000.
          </p>
          <div className="mt-10 flex justify-center">
            <Magnetic>
              <Link
                href="/signup"
                className="group inline-flex h-14 items-center gap-2 rounded-full bg-background px-8 text-[15px] font-semibold text-foreground transition-shadow duration-300 hover:shadow-[0_0_0_8px_rgb(var(--background)/0.12)]"
              >
                Create free account
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
