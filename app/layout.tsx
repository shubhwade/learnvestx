import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { PHProvider } from "./providers/PostHogProvider";
import PostHogPageView from "./providers/PostHogPageView";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://learnvestx.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#080808",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LearnVestX — Learn investing by doing",
    template: "%s · LearnVestX",
  },
  description:
    "Learn investing with ₹1,00,000 of virtual money. Bite-sized lessons, quizzes, a stock trading simulator, SIP calculator and challenges — zero risk.",
  keywords: [
    "stock trading simulator",
    "learn investing",
    "virtual trading",
    "SIP calculator",
    "finance education",
    "stock market learning",
    "paper trading India",
    "financial literacy",
  ],
  authors: [{ name: "LearnVestX" }],
  creator: "LearnVestX",
  publisher: "LearnVestX",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "LearnVestX",
    title: "LearnVestX — Learn investing by doing",
    description: "Practice with ₹1,00,000 of virtual money. Learn the market, risk nothing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LearnVestX — Learn investing by doing",
    description: "Practice with ₹1,00,000 of virtual money. Learn the market, risk nothing.",
  },
  manifest: "/manifest.json",
  category: "education",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn(inter.variable, jetbrainsMono.variable, "dark relative")}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <PHProvider>
          <PostHogPageView />
          <AuthProvider>{children}</AuthProvider>
        </PHProvider>
      </body>
    </html>
  );
}
