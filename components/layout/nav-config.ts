import {
  Award,
  BookOpen,
  Bot,
  Briefcase,
  Calculator,
  HelpCircle,
  Home,
  LayoutGrid,
  LineChart,
  Medal,
  PieChart,
  Search,
  Trophy,
  User,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** One-line explanation shown in the command palette. */
  hint: string;
};

export const navGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Home",
    items: [{ href: "/dashboard", label: "Overview", icon: Home, hint: "Your balance, progress and next steps" }],
  },
  {
    title: "Invest",
    items: [
      { href: "/dashboard/stocks", label: "Trade stocks", icon: LineChart, hint: "Buy and sell with virtual money" },
      { href: "/dashboard/portfolio", label: "Portfolio", icon: Briefcase, hint: "Holdings, P&L and history" },
      { href: "/dashboard/sip", label: "SIP simulator", icon: Calculator, hint: "See how monthly investing grows" },
      { href: "/dashboard/funds", label: "Compare funds", icon: PieChart, hint: "Compare mutual fund categories" },
    ],
  },
  {
    title: "Learn",
    items: [
      { href: "/dashboard/lessons", label: "Lessons", icon: BookOpen, hint: "30 short lessons" },
      { href: "/dashboard/quiz", label: "Quizzes", icon: HelpCircle, hint: "Test what you learned" },
      { href: "/dashboard/ai", label: "AI Copilot", icon: Bot, hint: "Ask any money question" },
    ],
  },
  {
    title: "Progress",
    items: [
      { href: "/dashboard/challenges", label: "Challenges", icon: Trophy, hint: "Missions that earn points" },
      { href: "/dashboard/leaderboard", label: "Leaderboard", icon: Medal, hint: "See how you rank" },
      { href: "/dashboard/certificates", label: "Certificates", icon: Award, hint: "Proof of what you mastered" },
    ],
  },
];

export const accountItems: NavItem[] = [
  { href: "/dashboard/profile", label: "Profile", icon: User, hint: "Your account and stats" },
  { href: "/docs", label: "Help & docs", icon: LayoutGrid, hint: "Guides for every feature" },
];

export const extraCommands: NavItem[] = [
  { href: "/dashboard/stocks/search", label: "Search stocks", icon: Search, hint: "Find a company to trade" },
  { href: "/docs#getting-started", label: "Getting started guide", icon: LayoutGrid, hint: "A step-by-step path for beginners" },
  { href: "/docs#glossary", label: "Glossary", icon: BookOpen, hint: "Finance words explained simply" },
];

export const allNavItems = [...navGroups.flatMap((g) => g.items), ...accountItems];

export function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(href + "/");
}

export function titleFor(pathname: string) {
  const match = [...allNavItems, ...extraCommands]
    .filter((i) => isActive(pathname, i.href))
    .sort((a, b) => b.href.length - a.href.length)[0];
  return match?.label ?? "Overview";
}
