"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { signIn } from "next-auth/react";
import { Logo, LogoMark } from "@/components/brand/logo";
import { LiveLine } from "@/components/charts/live-line";
import { EASE, SplitText, useTicker } from "@/components/motion/primitives";

const tips = [
  { k: "Compounding", v: "₹5,000 a month for 20 years at 12% grows to about ₹50 lakh. You put in only ₹12 lakh." },
  { k: "Diversification", v: "Don't put all your eggs in one basket. Spreading money across sectors lowers the risk of a big loss." },
  { k: "Time in market", v: "Staying invested usually beats trying to time the market. Missing a few of the best days hurts returns a lot." },
  { k: "Emergency fund", v: "Keep 3–6 months of expenses in a safe place before you invest in stocks." },
  { k: "P/E ratio", v: "Price ÷ earnings per share. It tells you how much investors pay for every ₹1 a company earns." },
];

function TipRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % tips.length), 5200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative min-h-[120px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="eyebrow mb-3">Money tip · {tips[i].k}</div>
          <p className="text-xl leading-snug tracking-tight text-foreground/90">{tips[i].v}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-6 flex gap-1.5">
        {tips.map((_, k) => (
          <button
            key={k}
            onClick={() => setI(k)}
            aria-label={`Show tip ${k + 1}`}
            className="h-1.5 overflow-hidden rounded-full bg-muted transition-all"
            style={{ width: k === i ? 28 : 8 }}
          >
            {k === i && (
              <motion.span
                className="block h-full bg-foreground"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 5.2, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function VisualPanel() {
  const value = useTicker(100000, 0.0015, 1300);
  const diff = value - 100000;
  return (
    <div className="relative hidden h-full flex-col justify-between overflow-hidden rounded-[28px] border border-border bg-card p-10 lg:flex">
      <div aria-hidden className="bg-grid mask-radial absolute inset-0 opacity-60" />
      <motion.div
        aria-hidden
        className="absolute -right-20 -top-20 text-foreground/[0.04]"
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      >
        <LogoMark size={420} tile={false} />
      </motion.div>

      <div className="relative">
        <h2 className="display max-w-md text-5xl">
          <SplitText text="Every expert was once a beginner." delay={0.3} />
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
        className="relative rounded-2xl border border-border bg-background/80 p-6 backdrop-blur"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="eyebrow">Your starting balance</div>
            <div className="mt-2 font-mono text-4xl font-semibold tracking-tight tabular">
              ₹{value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className={`mt-1 font-mono text-xs tabular ${diff >= 0 ? "text-success" : "text-error"}`}>
              {diff >= 0 ? "▲ +" : "▼ "}₹{Math.abs(diff).toFixed(2)} today · virtual
            </div>
          </div>
          <span className="rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground">Simulated</span>
        </div>
        <div className="mt-6 h-28">
          <LiveLine seed={5} tick={1300} />
        </div>
      </motion.div>

      <div className="relative">
        <TipRotator />
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M21.35 11.1H12v2.98h5.35c-.23 1.4-1.66 4.1-5.35 4.1-3.22 0-5.85-2.67-5.85-5.96S8.78 6.26 12 6.26c1.83 0 3.06.78 3.76 1.45l2.56-2.47C16.68 3.7 14.55 2.75 12 2.75 6.9 2.75 2.75 6.9 2.75 12S6.9 21.25 12 21.25c5.34 0 8.88-3.75 8.88-9.04 0-.6-.06-1.06-.13-1.51z" />
    </svg>
  );
}
function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function SocialButtons() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button type="button" onClick={() => signIn("google", { callbackUrl: "/dashboard" })} className="btn-secondary h-12 rounded-xl">
        <GoogleIcon /> Google
      </button>
      <button type="button" onClick={() => signIn("github", { callbackUrl: "/dashboard" })} className="btn-secondary h-12 rounded-xl">
        <GithubIcon /> GitHub
      </button>
    </div>
  );
}

export function Divider({ label = "or with email" }: { label?: string }) {
  return (
    <div className="relative my-7 flex items-center gap-4 text-xs text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      {label}
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: React.ReactNode;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="grain grid min-h-screen gap-4 p-3 sm:p-4 lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-3 py-4 sm:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="LearnVestX home">
            <Logo animated />
          </Link>
          <Link href="/" className="btn-ghost -mr-2">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
            <h1 className="display text-[2.75rem] sm:text-5xl">
              <SplitText text={title} />
            </h1>
            <p className="mt-4 text-muted-foreground">{subtitle}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            className="mt-9"
          >
            {children}
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 text-center text-sm text-muted-foreground">
            {footer}
          </motion.div>
        </div>

        <p className="text-center text-xs text-muted-foreground/70">Educational simulator · virtual money only</p>
      </div>
      <VisualPanel />
    </div>
  );
}

/** Labelled input with icon, used by login & signup. */
export function Field({
  id,
  label,
  icon: Icon,
  hint,
  right,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  hint?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="group relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-foreground" />
        <input id={id} className="field pl-11 pr-11" {...props} />
        {right && <div className="absolute right-2 top-1/2 -translate-y-1/2">{right}</div>}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
