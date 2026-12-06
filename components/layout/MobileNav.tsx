"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Home, LayoutGrid, LineChart, LogOut, Trophy, X } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import { accountItems, isActive, navGroups } from "./nav-config";
import { EASE } from "@/components/motion/primitives";

const primary = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard/stocks", label: "Trade", icon: LineChart },
  { href: "/dashboard/lessons", label: "Learn", icon: BookOpen },
  { href: "/dashboard/challenges", label: "Compete", icon: Trophy },
];

export function MobileNav() {
  const pathname = usePathname();
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const primaryActive = primary.some((p) => isActive(pathname, p.href));

  return (
    <>
      <nav
        aria-label="Dashboard"
        className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-2xl border border-border bg-background/80 p-1.5 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.9)] backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
      >
        {primary.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-medium transition-colors",
                active ? "text-background" : "text-muted-foreground"
              )}
            >
              {active && (
                <motion.span layoutId="mobile-active" className="absolute inset-0 rounded-xl bg-foreground" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
              )}
              <Icon className="relative h-[18px] w-[18px]" />
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
        <button
          onClick={() => setOpen(true)}
          className={cn(
            "relative flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-medium",
            !primaryActive ? "text-background" : "text-muted-foreground"
          )}
          aria-label="More pages"
        >
          {!primaryActive && <motion.span layoutId="mobile-active" className="absolute inset-0 rounded-xl bg-foreground" />}
          <LayoutGrid className="relative h-[18px] w-[18px]" />
          <span className="relative">More</span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              role="dialog"
              aria-label="All pages"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => info.offset.y > 100 && setOpen(false)}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-[28px] border-t border-border bg-card px-5 pb-10 pt-3 lg:hidden"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
              <div className="mb-4 flex items-center justify-between">
                <span className="text-lg font-semibold">All pages</span>
                <button onClick={() => setOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full bg-muted" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>
              {[...navGroups.slice(1), { title: "Account", items: accountItems }].map((g) => (
                <div key={g.title} className="mb-5">
                  <div className="eyebrow mb-2">{g.title}</div>
                  <div className="grid grid-cols-3 gap-2">
                    {g.items.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(pathname, item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={cn(
                            "flex flex-col items-center gap-2 rounded-2xl border p-3 text-center text-[11px] font-medium",
                            active ? "border-foreground bg-foreground text-background" : "border-border bg-background"
                          )}
                        >
                          <Icon className="h-5 w-5" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
              <button onClick={logout} className="btn-secondary h-12 w-full rounded-xl">
                <LogOut className="h-4 w-4" /> Log out
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
