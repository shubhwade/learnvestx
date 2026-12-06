"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LogoMark } from "@/components/brand/logo";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/dashboard/stocks", label: "Trading simulator" },
      { href: "/dashboard/sip", label: "SIP calculator" },
      { href: "/dashboard/lessons", label: "Lessons" },
      { href: "/dashboard/quiz", label: "Quizzes" },
      { href: "/dashboard/challenges", label: "Challenges" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/docs#getting-started", label: "Getting started" },
      { href: "/docs#glossary", label: "Glossary" },
      { href: "/docs#faq", label: "FAQ" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function SiteFooter() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-border">
      <div className="mx-auto max-w-6xl px-6 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="space-y-4">
            <LogoMark size={36} />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A free practice ground for your money skills. Learn the market with virtual cash, then invest for real
              with confidence.
            </p>
            <p className="text-xs text-muted-foreground/70">
              Educational simulator only. Nothing here is investment advice.
            </p>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="eyebrow mb-5">{c.title}</h3>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span className="mr-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} LearnVestX. Built in India.</span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-success" />
            All systems normal
          </span>
        </div>
      </div>

      <motion.div
        style={{ y, opacity }}
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap text-center font-semibold leading-[0.78] tracking-[-0.07em] text-foreground/[0.06] text-[23vw]"
      >
        LearnVestX
      </motion.div>
    </footer>
  );
}
