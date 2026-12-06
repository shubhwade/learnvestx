"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import { accountItems, isActive, navGroups, type NavItem } from "./nav-config";

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isActive(pathname, item.href);
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] transition-colors",
        active ? "text-background" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {active && (
        <motion.span
          layoutId="sidebar-active"
          className="absolute inset-0 rounded-xl bg-foreground"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
        />
      )}
      <span
        className={cn(
          "absolute inset-0 rounded-xl bg-muted opacity-0 transition-opacity",
          !active && "group-hover:opacity-100"
        )}
      />
      <Icon className="relative h-[17px] w-[17px] shrink-0 transition-transform duration-300 group-hover:scale-110" />
      <span className="relative font-medium">{item.label}</span>
    </Link>
  );
}

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const initials = (user?.name || user?.email || "?")
    .split(/[\s@]/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("");

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col border-r border-border bg-background lg:flex",
        className
      )}
    >
      <div className="px-5 pb-4 pt-6">
        <Link href="/dashboard" aria-label="LearnVestX overview">
          <Logo animated />
        </Link>
      </div>

      <nav className="no-scrollbar flex-1 space-y-6 overflow-y-auto px-3 py-2" aria-label="Dashboard">
        {navGroups.map((g) => (
          <div key={g.title}>
            {g.title !== "Home" && <div className="eyebrow mb-2 px-3 text-[10px]">{g.title}</div>}
            <div className="space-y-0.5">
              {g.items.map((item) => (
                <NavLink key={item.href} item={item} pathname={pathname} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="space-y-0.5 border-t border-border px-3 py-3">
        {accountItems.map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
      </div>

      <div className="m-3 mt-0 flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-semibold text-background">
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium">{user?.name || "Investor"}</div>
          <div className="truncate font-mono text-[11px] text-muted-foreground">{user?.totalPoints ?? 0} pts</div>
        </div>
        <button
          onClick={logout}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Log out"
          title="Log out"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
