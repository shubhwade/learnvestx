"use client";

import { Button } from "@/components/ui/button";
import { Bell, LogOut, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function DashboardHeader() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    // TODO: Implement logout
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <header className="border-b border-border/40 bg-card px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground font-display tracking-tight">Dashboard</h1>
        <div className="flex items-center gap-4">
          {/* Notification Bell */}
          <button className="relative rounded-lg border border-transparent p-2 text-muted-foreground transition hover:border-border/40 hover:bg-background hover:text-foreground">
            <Bell size={20} />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-foreground"></span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-3 rounded-lg border border-transparent px-3 py-2 transition hover:border-border/40 hover:bg-background"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border/40 bg-background text-sm font-bold text-foreground">
                U
              </div>
              <span className="hidden text-sm font-semibold text-foreground sm:inline">User</span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl border border-border/40 bg-card shadow-lg shadow-black/20">
                <Link
                  href="/dashboard/profile"
                  className="flex items-center gap-3 border-b border-border/40 px-4 py-3 text-sm text-muted-foreground transition hover:bg-background hover:text-foreground"
                >
                  <User size={16} /> Profile Settings
                </Link>
                <button
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm text-muted-foreground transition hover:bg-background hover:text-foreground"
                  onClick={handleLogout}
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
