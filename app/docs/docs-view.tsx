"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Info, Lightbulb, Search, TriangleAlert } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Reveal, SplitText } from "@/components/motion/primitives";
import { faqs } from "@/components/landing/faq";
import { sipFutureValue } from "@/components/landing/sip-playground";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ data */

const toc = [
  { id: "getting-started", label: "Getting started" },
  { id: "dashboard", label: "Your dashboard" },
  { id: "trading", label: "Trading stocks" },
  { id: "portfolio", label: "Portfolio & P&L" },
  { id: "sip", label: "SIP simulator" },
  { id: "lessons", label: "Lessons" },
  { id: "quizzes", label: "Quizzes & certificates" },
  { id: "challenges", label: "Challenges & points" },
  { id: "ai", label: "AI Copilot" },
  { id: "shortcuts", label: "Shortcuts & tips" },
  { id: "glossary", label: "Glossary" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "faq", label: "FAQ" },
];

const glossary: [string, string][] = [
  ["Share / Stock", "A tiny piece of ownership in a company. Own one share of TCS and you own a very small part of TCS."],
  ["Stock market", "The place where people buy and sell shares. In India the two big ones are the NSE and the BSE."],
  ["NSE / BSE", "National Stock Exchange and Bombay Stock Exchange — India's two main stock exchanges."],
  ["Nifty 50 / Sensex", "Indexes that track the biggest companies. Nifty 50 follows 50 companies on the NSE; Sensex follows 30 on the BSE."],
  ["Portfolio", "Everything you own — all your shares plus your cash."],
  ["Holding", "A stock you currently own, and how many shares of it."],
  ["Average price", "The average price you paid per share, across all your buys of that stock."],
  ["P&L (Profit & Loss)", "How much you've made or lost. (Current value − what you paid). Green means profit, red means loss."],
  ["Unrealised P&L", "Profit or loss on shares you still hold. It only becomes real (realised) when you sell."],
  ["Diversification", "Spreading money across different companies and sectors so one bad stock can't sink you."],
  ["Volatility", "How much a price jumps around. More volatile = bigger swings both up and down."],
  ["Bull / Bear market", "A bull market is rising prices and optimism. A bear market is falling prices (usually 20%+ down) and pessimism."],
  ["Dividend", "A share of a company's profit paid out to shareholders, usually in cash."],
  ["P/E ratio", "Price ÷ earnings per share. Shows how much investors pay for each ₹1 the company earns."],
  ["Market cap", "Share price × total number of shares. A quick measure of a company's size."],
  ["Mutual fund", "A pot of money from many investors, managed by professionals who invest it for you."],
  ["Index fund / ETF", "A fund that simply copies an index like the Nifty 50. Low cost and instantly diversified."],
  ["SIP", "Systematic Investment Plan — investing a fixed amount every month, usually into a mutual fund."],
  ["Compounding", "Earning returns on your returns. Over long periods it makes money grow faster and faster."],
  ["CAGR", "Compound Annual Growth Rate — the steady yearly growth rate that would turn your start value into your end value."],
  ["Expected return", "An assumed yearly growth rate used for planning. It is a guess, not a promise."],
  ["Liquidity", "How quickly something can be turned into cash without losing value."],
  ["Emergency fund", "3–6 months of expenses kept somewhere safe and easy to reach, before you invest."],
  ["Risk tolerance", "How much ups and downs you can handle — emotionally and financially — without panicking."],
];

const challenges = [
  ["First Trade", "Easy", "Complete your first stock purchase", 50],
  ["Knowledge Seeker", "Easy", "Complete 5 lessons", 100],
  ["Portfolio Builder", "Medium", "Hold at least 5 different stocks", 100],
  ["Consistent Investor", "Medium", "Complete 10 trades", 150],
  ["Quiz Master", "Medium", "Pass all beginner quizzes", 200],
  ["Profit Maker", "Hard", "Grow your portfolio by 10%", 300],
] as const;

/* ------------------------------------------------------------ components */

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} data-doc-section className="scroll-mt-28 border-t border-border py-16 first:border-t-0 first:pt-0">
      <Reveal>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      </Reveal>
      <div className="prose-doc mt-8 space-y-5 text-[15.5px] leading-[1.75] text-muted-foreground">{children}</div>
    </section>
  );
}

function Steps({ items }: { items: { t: string; d: React.ReactNode; href?: string }[] }) {
  return (
    <ol className="relative space-y-3">
      {items.map((s, i) => (
        <Reveal key={s.t} delay={i * 0.04} as="li">
          <div className="surface flex gap-4 p-5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-medium text-foreground">{s.t}</div>
              <div className="mt-1 text-sm">{s.d}</div>
            </div>
            {s.href && (
              <Link href={s.href} className="btn-ghost hidden h-9 self-center sm:inline-flex" aria-label={`Open: ${s.t}`}>
                Open <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

function Callout({ tone = "tip", children }: { tone?: "tip" | "info" | "warn"; children: React.ReactNode }) {
  const Icon = tone === "tip" ? Lightbulb : tone === "warn" ? TriangleAlert : Info;
  return (
    <div className={cn("flex gap-3 rounded-2xl border p-4 text-sm", tone === "warn" ? "border-error/30 bg-error/5" : "border-border bg-card")}>
      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", tone === "warn" ? "text-error" : "text-foreground")} />
      <div className="text-foreground/85">{children}</div>
    </div>
  );
}

function B({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>;
}

function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="rounded-md border border-border bg-card px-1.5 py-0.5 font-mono text-[12px] text-foreground">{children}</kbd>;
}

function PnlExample() {
  const [qty, setQty] = useState(10);
  const [buy, setBuy] = useState(1500);
  const [now, setNow] = useState(1650);
  const pnl = (now - buy) * qty;
  const pct = buy ? ((now - buy) / buy) * 100 : 0;
  const field = (label: string, v: number, set: (n: number) => void) => (
    <label className="block">
      <span className="text-xs">{label}</span>
      <input type="number" min={0} value={v} onChange={(e) => set(Math.max(0, Number(e.target.value) || 0))} className="field mt-1 h-11 font-mono" />
    </label>
  );
  return (
    <div className="surface p-5">
      <div className="mb-4 text-sm font-medium text-foreground">Try it: work out your P&amp;L</div>
      <div className="grid gap-3 sm:grid-cols-3">
        {field("Shares", qty, setQty)}
        {field("Bought at (₹)", buy, setBuy)}
        {field("Price now (₹)", now, setNow)}
      </div>
      <div className="mt-4 rounded-xl bg-background p-4 font-mono text-sm">
        ({now.toLocaleString("en-IN")} − {buy.toLocaleString("en-IN")}) × {qty} ={" "}
        <span className={pnl >= 0 ? "text-success" : "text-error"}>
          {pnl >= 0 ? "+" : "−"}₹{Math.abs(pnl).toLocaleString("en-IN")} ({pct >= 0 ? "+" : ""}
          {pct.toFixed(2)}%)
        </span>
      </div>
    </div>
  );
}

function Glossary() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? glossary.filter(([t, d]) => (t + d).toLowerCase().includes(s)) : glossary;
  }, [q]);
  return (
    <div>
      <div className="relative mb-5">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search terms… e.g. SIP, P/E, dividend" className="field pl-11" aria-label="Search glossary" />
      </div>
      <dl className="grid gap-3 sm:grid-cols-2">
        {list.map(([t, d]) => (
          <motion.div layout key={t} className="surface p-5">
            <dt className="font-medium text-foreground">{t}</dt>
            <dd className="mt-1.5 text-sm leading-relaxed">{d}</dd>
          </motion.div>
        ))}
        {list.length === 0 && <p className="text-sm">No term matches “{q}”. Try the AI Copilot in your dashboard.</p>}
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ page */

export function DocsView() {
  const [active, setActive] = useState(toc[0].id);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-doc-section]"));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const sipExample = Math.round(sipFutureValue(5000, 12, 10));

  return (
    <div className="grain relative min-h-screen overflow-x-clip">
      <SmoothScroll />
      <SiteHeader />

      <header className="relative overflow-hidden pb-16 pt-40">
        <div aria-hidden className="bg-grid mask-radial absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl px-6">
          <p className="eyebrow mb-5">Documentation</p>
          <h1 className="display max-w-3xl text-[clamp(2.75rem,7vw,5.5rem)]">
            <SplitText text="Everything, explained simply." />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            New to investing? Start at the top and follow the steps. Already comfortable? Jump to any section on the left.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#getting-started" className="btn-primary">Start here <ArrowRight className="h-4 w-4" /></a>
            <a href="#glossary" className="btn-secondary">Glossary</a>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 lg:grid-cols-[220px_1fr]">
        {/* TOC */}
        <aside className="hidden lg:block">
          <nav className="sticky top-28 space-y-0.5" aria-label="On this page">
            <p className="eyebrow mb-3 px-3">On this page</p>
            {toc.map((t) => (
              <a
                key={t.id}
                href={`#${t.id}`}
                className={cn("relative block rounded-lg px-3 py-1.5 text-sm transition-colors", active === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                {active === t.id && <motion.span layoutId="toc-active" className="absolute inset-y-1 left-0 w-0.5 rounded-full bg-foreground" />}
                {t.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* mobile TOC */}
        <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 lg:hidden">
          {toc.map((t) => (
            <a key={t.id} href={`#${t.id}`} className="shrink-0 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
              {t.label}
            </a>
          ))}
        </div>

        <article className="min-w-0 max-w-3xl">
          <Section id="getting-started" eyebrow="Start here" title="Getting started">
            <p>
              LearnVestX is a free practice ground for investing. You get <B>₹1,00,000 of virtual money</B> — it isn&apos;t real, so you
              can&apos;t lose anything. Follow these six steps in your first session:
            </p>
            <Steps
              items={[
                { t: "Create your free account", d: "Sign up with Google, GitHub, or a Gmail address and password. No card needed.", href: "/signup" },
                { t: "Read your first lesson", d: "Open Lessons → Beginner → “What is the Stock Market?”. Short, plain English.", href: "/dashboard/lessons" },
                { t: "Take the matching quiz", d: "Quizzes lock in what you read. Pass to earn 100 points and a certificate.", href: "/dashboard/quiz" },
                { t: "Make your first trade", d: "Go to Trade stocks → Search & Trade, pick a company you know, buy a few shares.", href: "/dashboard/stocks/search" },
                { t: "Watch your portfolio", d: "Come back later and check your P&L. Green is profit, red is loss — both teach you something.", href: "/dashboard/portfolio" },
                { t: "Plan long-term with a SIP", d: "Use the SIP simulator to see how investing a little every month can grow.", href: "/dashboard/sip" },
              ]}
            />
            <Callout>Your dashboard always shows a <B>“Your next step”</B> card. If you&apos;re ever unsure what to do, just follow it.</Callout>
          </Section>

          <Section id="dashboard" eyebrow="Find your way" title="Your dashboard">
            <p>After you log in you land on <B>Overview</B>. Here&apos;s what each part does:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li><B>Total portfolio value</B> — your cash plus the current value of every share you own.</li>
              <li><B>Your next step</B> — a suggestion based on your progress.</li>
              <li><B>Progress rings</B> — lessons done (out of 30), challenges won (out of 6) and points earned.</li>
              <li><B>Holdings & recent activity</B> — what you own and your latest trades. Tap a holding to trade it.</li>
            </ul>
            <p>
              The <B>sidebar</B> (or the bottom bar on phones) is grouped into <B>Invest</B>, <B>Learn</B> and <B>Progress</B>. On a phone,
              tap <B>More</B> to see every page.
            </p>
          </Section>

          <Section id="trading" eyebrow="Invest" title="Trading stocks">
            <p>
              The simulator has <B>24 real NSE companies</B> such as Reliance, TCS, HDFC Bank and Infosys. Prices are realistic
              simulations that move every second — they behave like a market but are <B>not live exchange quotes</B>.
            </p>
            <Steps
              items={[
                { t: "Open Trade stocks", d: "See live-simulated prices and your holdings at a glance.", href: "/dashboard/stocks" },
                { t: "Click Search & Trade", d: "Type a name or symbol (e.g. “TCS”), then select the stock." },
                { t: "Choose Buy or Sell and a quantity", d: "The order shows the total cost before you confirm. You can only buy what your cash allows and sell what you own." },
                { t: "Confirm", d: "Your cash, holdings and transaction history update instantly." },
              ]}
            />
            <Callout tone="tip">
              Start small. Buying 2–5 shares of a few different companies teaches you more than putting everything into one.
            </Callout>
          </Section>

          <Section id="portfolio" eyebrow="Invest" title="Portfolio & P&L">
            <p>
              <B>Portfolio</B> lists every holding with its quantity, average buy price, current price, value and P&amp;L, plus your
              full transaction history.
            </p>
            <p>
              <B>P&amp;L = (current price − average buy price) × shares.</B> It&apos;s “unrealised” until you sell — the number moves as the price moves.
            </p>
            <PnlExample />
          </Section>

          <Section id="sip" eyebrow="Invest" title="SIP simulator">
            <p>
              A <B>SIP</B> (Systematic Investment Plan) means investing a fixed amount every month. The simulator shows how that
              grows with compounding. Set three things:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li><B>Monthly investment</B> — how much you put in each month.</li>
              <li><B>Duration</B> — how many months you keep investing.</li>
              <li><B>Expected return</B> — an assumed yearly growth rate. It is a planning guess, not a promise.</li>
            </ul>
            <p>
              Example: ₹5,000 a month for 10 years at 12% a year means you invest <B>₹6,00,000</B> and could end up with about{" "}
              <B>₹{sipExample.toLocaleString("en-IN")}</B>.
            </p>
            <p>
              Click <B>Save projection</B> to keep a scenario, and use <B>Compare funds</B> to put several SIPs side by side.
            </p>
            <Callout tone="info">Formula: FV = P × [((1 + i)ⁿ − 1) ÷ i] × (1 + i), where P is the monthly amount, i is the monthly rate and n is the number of months.</Callout>
          </Section>

          <Section id="lessons" eyebrow="Learn" title="Lessons">
            <p>
              There are <B>30 lessons</B> in three levels — <B>Beginner</B>, <B>Intermediate</B> and <B>Advanced</B> — with 10 in each. Go in
              order: each builds on the last.
            </p>
            <p>Open a lesson, read it, then press <B>Mark Complete</B> at the bottom. Completed lessons count towards your progress ring and the Knowledge Seeker challenge.</p>
          </Section>

          <Section id="quizzes" eyebrow="Learn" title="Quizzes & certificates">
            <p>
              Each quiz is a short set of multiple-choice questions. Each card shows how many correct answers you need to pass.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Pass a quiz to earn <B>100 points</B> and a <B>certificate</B>.</li>
              <li>You can retake a quiz as many times as you like.</li>
              <li>The <B>Certificates</B> page also lists trusted free and paid finance courses from outside LearnVestX if you want to go deeper.</li>
            </ul>
          </Section>

          <Section id="challenges" eyebrow="Progress" title="Challenges & points">
            <p>Challenges are missions that track themselves. Join one from the Challenges page and it updates as you learn and trade.</p>
            <div className="surface overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-xs">
                    <th className="px-5 py-3 font-medium">Challenge</th>
                    <th className="px-5 py-3 font-medium">Level</th>
                    <th className="px-5 py-3 font-medium">Goal</th>
                    <th className="px-5 py-3 text-right font-medium">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {challenges.map(([t, l, g, p]) => (
                    <tr key={t} className="border-t border-border">
                      <td className="px-5 py-3 font-medium text-foreground">{t}</td>
                      <td className="px-5 py-3">{l}</td>
                      <td className="px-5 py-3">{g}</td>
                      <td className="px-5 py-3 text-right font-mono text-foreground">+{p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>Points from quizzes and challenges add up on the <B>Leaderboard</B>, where you can rank by portfolio value, points or challenges.</p>
          </Section>

          <Section id="ai" eyebrow="Learn" title="AI Copilot">
            <p>
              The AI Copilot (“Dr. Finance”) can see your virtual portfolio and answer questions in plain English, like
              <em> “Am I too concentrated in IT stocks?”</em> or <em>“Explain P/E like I&apos;m 15.”</em> It also shows simple news-style
              notes on your holdings and a portfolio health score.
            </p>
            <Callout tone="warn">AI answers can be wrong. Use them to learn, not as investment advice.</Callout>
          </Section>

          <Section id="shortcuts" eyebrow="Faster" title="Shortcuts & tips">
            <ul className="space-y-3">
              <li className="flex items-center gap-3"><Kbd>⌘ K</Kbd> / <Kbd>Ctrl K</Kbd> Open search and jump to any page.</li>
              <li className="flex items-center gap-3"><Kbd>↑</Kbd> <Kbd>↓</Kbd> <Kbd>Enter</Kbd> Move through search results and open one.</li>
              <li className="flex items-center gap-3"><Kbd>Esc</Kbd> Close search or any pop-up.</li>
            </ul>
            <p>Install it like an app: in Chrome or Safari use “Add to Home Screen” / “Install app” for a full-screen experience.</p>
          </Section>

          <Section id="glossary" eyebrow="Words" title="Glossary">
            <p>Finance jargon in plain English. Search for any word.</p>
            <Glossary />
          </Section>

          <Section id="troubleshooting" eyebrow="Help" title="Troubleshooting">
            <dl className="space-y-5">
              {[
                ["“Only @gmail.com addresses are allowed”", "Email sign-up currently accepts Gmail addresses. Use a Gmail address, or sign up with Google or GitHub instead."],
                ["“User already exists”", "You already have an account with that email. Go to Log in instead."],
                ["I got sent back to the login page", "Your session ended. Log in again — your portfolio and progress are saved."],
                ["My trade didn't go through", "Check you have enough cash for a buy, or enough shares for a sell, then try again."],
                ["A page won't load", "Refresh the page. If it still fails, log out and back in. Your data is stored safely on the server."],
              ].map(([q, a]) => (
                <div key={q} className="surface p-5">
                  <dt className="font-medium text-foreground">{q}</dt>
                  <dd className="mt-1.5 text-sm">{a}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="faq" eyebrow="Questions" title="FAQ">
            <dl className="space-y-5">
              {faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-medium text-foreground">{f.q}</dt>
                  <dd className="mt-1.5">{f.a.replace("Our docs have a step-by-step getting-started guide.", "See Getting started above.")}</dd>
                </div>
              ))}
            </dl>
            <Callout tone="info">
              Still stuck? <Link href="/contact" className="underline underline-offset-4">Contact us</Link> — we read every message.
            </Callout>
          </Section>
        </article>
      </div>

      <SiteFooter />
    </div>
  );
}
