"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { EASE, Reveal } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

export const faqs = [
  {
    q: "Is LearnVestX really free?",
    a: "Yes. Creating an account, every lesson, every quiz and the full simulator are free. There is nothing to pay and no card is ever asked for.",
  },
  {
    q: "Is the money real?",
    a: "No. You get ₹1,00,000 of virtual money. You can't deposit or withdraw real money, so you can never lose any — that's the whole point.",
  },
  {
    q: "Are the stock prices real?",
    a: "Prices are realistic simulations based on real NSE companies (Reliance, TCS, HDFC Bank and more). They move like a real market so you can practise, but they are not live exchange quotes.",
  },
  {
    q: "I know nothing about investing. Where do I start?",
    a: "Start with the Beginner lessons in order — each is a short, plain-English read. Take the quiz after, then make your first small trade in the simulator. Our docs have a step-by-step getting-started guide.",
  },
  {
    q: "Can I start over if my portfolio goes badly?",
    a: "There is no one-click reset yet, but trading is unlimited — you can sell everything at any time to return to cash and start a fresh strategy.",
  },
  {
    q: "Is this investment advice?",
    a: "No. LearnVestX is an educational simulator. Always do your own research or speak to a SEBI-registered adviser before investing real money.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto grid max-w-6xl scroll-mt-24 gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[1fr_1.4fr]">
      <Reveal>
        <p className="eyebrow mb-4">FAQ</p>
        <h2 className="display text-[clamp(2.5rem,6vw,4.5rem)]">Questions, answered.</h2>
        <p className="mt-5 max-w-sm text-muted-foreground">
          Can&apos;t find what you need? The <a href="/docs" className="text-foreground underline underline-offset-4">docs</a> cover
          every feature step by step.
        </p>
      </Reveal>
      <div className="divide-y divide-border border-y border-border">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 0.04}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className={cn("text-lg font-medium transition-colors", isOpen ? "text-foreground" : "text-foreground/80 group-hover:text-foreground")}>
                  {f.q}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isOpen ? "border-foreground bg-foreground text-background" : "border-border"
                  )}
                >
                  <Plus className="h-4 w-4" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-xl pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
