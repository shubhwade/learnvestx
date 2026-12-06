<p align="center">
  <img src="public/brand/mark-512.png" width="88" alt="LearnVestX logo" />
</p>

<h1 align="center">LearnVestX</h1>
<p align="center"><b>Learn the market. Risk nothing.</b><br/>A free financial-literacy platform: short lessons, quizzes and a stock-trading simulator with ₹1,00,000 of virtual money.</p>

---

## What you can do

| Feature | What it does | Where |
| --- | --- | --- |
| **Trading simulator** | Buy and sell 24 real NSE companies with virtual cash. Prices are realistic simulations, not live quotes. | `/dashboard/stocks` |
| **Portfolio** | Holdings, average price, P&L and full transaction history. | `/dashboard/portfolio` |
| **SIP simulator** | See how a monthly investment grows with compounding. Save and compare scenarios. | `/dashboard/sip`, `/dashboard/funds` |
| **Lessons** | 30 lessons in three levels (Beginner, Intermediate, Advanced). | `/dashboard/lessons` |
| **Quizzes** | Multiple-choice quizzes. Passing one earns 100 points and a certificate. | `/dashboard/quiz` |
| **Challenges** | 6 self-tracking missions (First Trade → Profit Maker) worth 50–300 points. | `/dashboard/challenges` |
| **Leaderboard** | Rank by portfolio value, points or challenges. | `/dashboard/leaderboard` |
| **AI Copilot** | Ask money questions in plain English; it can see your virtual portfolio. | `/dashboard/ai` |
| **Docs** | A plain-English user guide and glossary for everyone. | `/docs` |

> **New user?** Read the in-app guide at **`/docs`** — it walks you through your first session step by step.

## Quick start (developers)

**Requirements:** Node.js 18+ and a PostgreSQL database (local, [Neon](https://neon.tech), Supabase…).

```bash
git clone https://github.com/shubhwade/learnvestx.git
cd learnvestx
npm install --legacy-peer-deps
```

Create a `.env` file in the project root:

```env
# Required
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/learnvestx"
JWT_SECRET="any-long-random-string"
JWT_REFRESH_SECRET="another-long-random-string"
NEXTAUTH_SECRET="a-third-random-string"
NEXTAUTH_URL="http://localhost:3000"

# Optional — sign in with Google / GitHub
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""

# Optional — AI Copilot (Google Gemini)
GOOGLE_GENERATIVE_AI_API_KEY=""

# Optional — product analytics
NEXT_PUBLIC_POSTHOG_KEY=""
NEXT_PUBLIC_POSTHOG_HOST="https://us.i.posthog.com"

# Optional — canonical URL used for social previews
NEXT_PUBLIC_SITE_URL="https://your-domain.com"
```

Set up the database and start the app:

```bash
npx prisma generate
npx prisma db push
npm run prisma:seed
npm run dev
```

Open <http://localhost:3000>. Seeding creates 30 lessons, the quizzes and 6 challenges.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | Lint |
| `npm run prisma:seed` | (Re)seed lessons, quizzes and challenges |

## Project structure

```
app/
  page.tsx                 Landing page
  (auth)/login, signup     Authentication
  dashboard/               Signed-in app (layout = sidebar + top bar + ⌘K search)
  docs/                    Public user guide & glossary
  api/                     Route handlers (auth, stocks, lessons, quiz, sip, ai…)
  icon.svg, favicon.ico,   Favicons & social images (Next.js file conventions)
  apple-icon.png, opengraph-image.tsx
components/
  brand/logo.tsx           Logo mark + wordmark (animated draw-in)
  motion/                  Motion primitives (Reveal, SplitText, Magnetic, CountUp, Spotlight…) + smooth scroll
  landing/                 Landing page sections
  layout/                  Sidebar, Topbar, MobileNav, CommandPalette, nav config
  auth/                    Auth page shell
  charts/live-line.tsx     Lightweight animated SVG line chart
lib/                       Auth context, API client, prisma, stock data
prisma/                    Schema and seed data (lessons, quizzes)
docs/DESIGN.md             Design system: colours, type, motion rules
```

## Tech

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lenis · Prisma + PostgreSQL · NextAuth · Recharts · Vercel AI SDK

## Disclaimer

LearnVestX is an educational simulator. All money is virtual and nothing on the platform is investment advice.

## License

MIT
