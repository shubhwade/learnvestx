"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, BookOpen, Flame, Sparkles } from "lucide-react";
import { EASE, Magnetic, SplitText } from "@/components/motion/primitives";
import { ProductPreview } from "./product-preview";

function FloatChip({
  children,
  className,
  depth,
  mx,
  my,
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  depth: number;
  mx: ReturnType<typeof useSpring>;
  my: ReturnType<typeof useSpring>;
  delay: number;
}) {
  const x = useTransform(mx, (v: number) => v * depth);
  const y = useTransform(my, (v: number) => v * depth);
  return (
    <motion.div style={{ x, y }} className={`absolute z-20 hidden lg:block ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay, ease: EASE }}
        className="animate-float rounded-2xl border border-border bg-card/90 p-3.5 shadow-2xl backdrop-blur-md"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Scroll choreography: copy drifts up & fades, product tilts flat and grows.
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -160]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [reduce ? 0 : 28, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.88, 1]);
  const previewY = useTransform(scrollYProgress, [0, 0.5], [0, reduce ? 0 : -80]);

  // Mouse parallax for floating chips
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 20 });
  const my = useSpring(rawY, { stiffness: 60, damping: 20 });

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        if (reduce) return;
        rawX.set((e.clientX / window.innerWidth - 0.5) * 40);
        rawY.set((e.clientY / window.innerHeight - 0.5) * 40);
      }}
      className="relative overflow-hidden pt-36 sm:pt-44"
    >
      {/* backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
        <motion.div
          className="absolute left-1/2 top-[-10%] h-[700px] w-[1100px] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgb(var(--foreground) / 0.09), transparent)" }}
          animate={reduce ? undefined : { opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* sweeping growth line */}
        <svg className="absolute inset-x-0 top-[22%] h-[420px] w-full" viewBox="0 0 1440 420" preserveAspectRatio="none" fill="none">
          <motion.path
            d="M0 380 C 180 360, 260 300, 380 320 S 560 250, 680 270 S 860 160, 980 190 S 1180 80, 1300 100 L 1440 40"
            stroke="rgb(var(--foreground) / 0.12)"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.2, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
          />
        </svg>
      </div>

      <motion.div style={{ y: copyY, opacity: copyOpacity }} className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-auto mb-8 inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 py-1.5 pl-1.5 pr-4 text-xs text-muted-foreground backdrop-blur"
        >
          <span className="rounded-full bg-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-background">
            Free
          </span>
          ₹1,00,000 of virtual money, waiting for you
        </motion.div>

        <h1 className="display mx-auto max-w-5xl text-[clamp(3rem,9vw,7.5rem)]">
          <SplitText text="Learn the market." delay={0.15} />
          <br />
          <SplitText text="Risk nothing." delay={0.45} wordClassName="text-muted-foreground" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE }}
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Bite-sized lessons, quick quizzes and a realistic stock simulator. Build real money skills with fake money —
          so your first real investment isn&apos;t your first lesson.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Magnetic>
            <Link href="/signup" className="btn-primary group h-12 px-7 text-[15px]">
              Start learning free
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/docs" className="btn-secondary h-12 px-7 text-[15px]">
              How it works
            </Link>
          </Magnetic>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-5 text-xs text-muted-foreground/70"
        >
          No card. No real money. Takes 30 seconds.
        </motion.p>
      </motion.div>

      {/* product */}
      <div className="relative z-10 mx-auto mt-20 max-w-5xl px-4 [perspective:1600px] sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.8, ease: EASE }}
        >
          <motion.div style={{ rotateX, scale, y: previewY, transformOrigin: "50% 0%" }}>
            <ProductPreview />
          </motion.div>
        </motion.div>

        <FloatChip mx={mx} my={my} depth={1.2} delay={1.6} className="-left-16 top-[46%]">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-background">
              <BookOpen className="h-4 w-4" />
            </span>
            <div className="text-left">
              <div className="text-[11px] text-muted-foreground">Lesson 4 of 30</div>
              <div className="text-sm font-medium">Reading Stock Quotes</div>
              <div className="mt-1.5 h-1 w-36 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-foreground"
                  initial={{ width: 0 }}
                  animate={{ width: "68%" }}
                  transition={{ duration: 1.6, delay: 2, ease: EASE }}
                />
              </div>
            </div>
          </div>
        </FloatChip>

        <FloatChip mx={mx} my={my} depth={-1.4} delay={1.85} className="-right-8 top-40">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted">
              <Flame className="h-4 w-4" />
            </span>
            <div className="text-left">
              <div className="text-[11px] text-muted-foreground">Quiz streak</div>
              <div className="font-mono text-sm font-semibold">5 / 5 correct</div>
            </div>
          </div>
        </FloatChip>

        <FloatChip mx={mx} my={my} depth={0.8} delay={2.1} className="-right-12 bottom-20">
          <div className="flex items-center gap-2 text-left">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm">
              Challenge unlocked: <span className="font-semibold">First Trade</span>
            </span>
          </div>
        </FloatChip>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
