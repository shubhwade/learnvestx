# LearnVestX design system

The interface is **monochrome on purpose**: ink black and warm off-white, so the content (money, progress) carries the colour. Green and red appear **only** for gains and losses.

## Colour tokens

Defined as RGB channels in `app/globals.css` and exposed through Tailwind (`tailwind.config.ts`), so opacity modifiers work (`bg-card/60`).

| Token | Hex | Use |
| --- | --- | --- |
| `background` | `#080808` | Page background (ink) |
| `foreground` | `#EDEAE3` | Text, primary buttons, active states (paper) |
| `card` | `#10100F` | Raised surfaces |
| `muted` | `#1B1B19` | Hover fills, tracks, secondary surfaces |
| `muted-foreground` | `#8E8C85` | Secondary text |
| `border` | `#262623` | Hairlines |
| `success` | `#7DD697` | Gains only |
| `error` | `#F08074` | Losses and errors only |

**Rule:** never introduce blue, purple, yellow etc. If something needs emphasis, invert it (`bg-foreground text-background`).

## Typography

- **Inter** for everything; **JetBrains Mono** for numbers, prices and small labels.
- Big headings use the `.display` class (tight tracking, ~0.95 line-height).
- Small uppercase labels use `.eyebrow`.
- Money is always `font-mono` + `tabular` so digits don't jump.

## Components (CSS classes)

`btn-primary`, `btn-secondary`, `btn-ghost`, `surface`, `surface-hover`, `field`, `eyebrow`, `display`, `skeleton`, `bg-grid`, `bg-dots`, `mask-radial`, `mask-fade-x`, `grain`.

## Motion

Primitives live in `components/motion/primitives.tsx`:

| Primitive | Effect |
| --- | --- |
| `Reveal` | Fade + rise + un-blur on scroll into view |
| `SplitText` | Word-by-word masked rise for headlines |
| `ScrollRevealText` | Words light up as you scroll |
| `Magnetic` | Element drifts toward the cursor |
| `CountUp` | Number counts up when visible |
| `SpotlightCard` | Cursor-following light + lit border |
| `Parallax` | Scroll-linked vertical drift |
| `useTicker` | Simulated live price |

Guidelines:

- Easing: `EASE = [0.16, 1, 0.3, 1]` (expo-out). Durations 0.4–1s; UI feedback ≤ 0.3s.
- Every primitive respects `prefers-reduced-motion`.
- Never put `filter` or `will-change: transform` on wrappers that contain `position: fixed` children (it breaks modals).
- Smooth scrolling (Lenis) is used on public pages only, not inside the dashboard.

## Logo

`components/brand/logo.tsx`. The **X** is two strokes: a bold **rising arrow** (growth) laid over a faint **falling line** (risk) — *learn the downside, ride the upside*. Assets: `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/brand/`.
