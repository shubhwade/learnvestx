"use client";

import { Reveal, ScrollRevealText } from "@/components/motion/primitives";

export function Manifesto() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 py-32 sm:py-44">
      <Reveal>
        <p className="eyebrow mb-10">Why LearnVestX</p>
      </Reveal>
      <ScrollRevealText
        className="text-[clamp(1.75rem,4.2vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.035em]"
        text="Most people learn investing the expensive way — by losing real money. We built a place where mistakes are free, lessons are five minutes long, and every rupee is pretend until you are ready."
      />
    </section>
  );
}
