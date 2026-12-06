"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HelpCircle, Search, Wallet } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { useAuth } from "@/lib/auth-context";
import { titleFor } from "./nav-config";
import { CommandPalette } from "./CommandPalette";

export function Topbar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [mac, setMac] = useState(true);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);
  const title = titleFor(pathname);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 lg:px-8">
          <Link href="/dashboard" className="lg:hidden" aria-label="Overview">
            <LogoMark size={30} />
          </Link>
          <div className="min-w-0 flex-1 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h2
                key={title}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="truncate text-[15px] font-semibold tracking-tight"
              >
                {title}
              </motion.h2>
            </AnimatePresence>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="group flex h-9 items-center gap-2 rounded-full border border-border bg-card pl-3 pr-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            aria-label="Search pages"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] sm:inline">
              {mac ? "⌘" : "Ctrl"} K
            </kbd>
          </button>

          {user && (
            <Link
              href="/dashboard/portfolio"
              className="hidden h-9 items-center gap-2 rounded-full border border-border bg-card px-3 font-mono text-xs tabular transition-colors hover:border-foreground/30 md:flex"
              title="Virtual cash available"
            >
              <Wallet className="h-3.5 w-3.5 text-muted-foreground" />₹
              {Math.round(user.virtualBalance).toLocaleString("en-IN")}
            </Link>
          )}

          <Link
            href="/docs"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Help and docs"
            title="Help & docs"
          >
            <HelpCircle className="h-4 w-4" />
          </Link>
        </div>
      </header>
      <CommandPalette open={open} onOpenChange={setOpen} />
    </>
  );
}
