"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/90 text-foreground backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="LearnVestX"
              width={160}
              height={40}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm text-muted-foreground transition hover:text-foreground">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm text-muted-foreground transition hover:text-foreground">
              How it Works
            </Link>
            <Link href="#" className="text-sm text-muted-foreground transition hover:text-foreground">
              Pricing
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden items-center gap-4 md:flex">
            <Link href="/login" className="text-sm font-semibold text-foreground transition hover:text-muted-foreground">
              Login
            </Link>
            <Link href="/signup" className="rounded-lg bg-foreground px-6 py-3 font-semibold text-background transition-all duration-300 hover:bg-foreground/90">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="rounded-lg p-2 text-foreground transition hover:bg-card md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-border/40 pb-4 md:hidden">
            <div className="flex flex-col gap-2 py-4">
              <Link href="#features" className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground">
                Features
              </Link>
              <Link href="#how-it-works" className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground">
                How it Works
              </Link>
              <Link href="#" className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground">
                Pricing
              </Link>
              <div className="space-y-2 border-t border-border/40 px-4 pt-4">
                <Link href="/login" className="block rounded-lg border border-border/40 px-6 py-3 text-center font-semibold text-foreground transition-all hover:bg-card">
                  Login
                </Link>
                <Link href="/signup" className="block rounded-lg bg-foreground px-6 py-3 text-center font-semibold text-background transition-all hover:bg-foreground/90">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
