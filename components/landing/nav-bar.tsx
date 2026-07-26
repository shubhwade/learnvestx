'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "relative z-50 h-20 bg-background w-full transition-all",
      isScrolled ? "border-b border-border" : "border-b border-transparent"
    )}>
      <div className={cn(
        "max-w-7xl mx-auto flex h-20 w-full items-center px-6 transition-all",
        isScrolled ? "border-x border-border" : "border-x border-transparent"
      )}>
        <div className="flex w-full items-center justify-between">
          <Link href="/" className="flex items-center gap-1 text-2xl font-bold font-display tracking-tight hover:opacity-80 transition-opacity">
            <span>LearnVestX</span>
          </Link>

          {/* Desktop Nav */}
          <div className="flex items-center justify-center">
            <nav className="hidden lg:flex items-center gap-8 relative z-10 max-w-max flex-1 justify-center mr-8">
              <Link href="#learnvest-dashboard" className="text-sm flex items-center text-foreground hover:text-muted-foreground transition-colors p-2 font-medium">
                Product
              </Link>
              <Link href="/about" className="text-sm flex items-center text-foreground hover:text-muted-foreground transition-colors p-2 font-medium">
                About us
              </Link>
              <Link href="/blog" className="text-sm flex items-center text-foreground hover:text-muted-foreground transition-colors p-2 font-medium">
                Blog
              </Link>
            </nav>
            
            <div className="hidden lg:flex items-center gap-3">
              <Button render={<Link href="/login" />} variant="outline" className="h-9 px-4 text-sm font-semibold bg-background border-border text-foreground hover:bg-accent rounded transition-opacity">
                Login
              </Button>
              <Button render={<Link href="/signup" />} className="h-9 px-4 text-sm font-semibold bg-foreground text-background hover:bg-foreground/90 rounded transition-opacity">
                Start Trading
              </Button>
            </div>
            
            {/* Mobile Nav Trigger */}
            <div className="lg:hidden flex items-center">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger render={<Button variant="ghost" size="icon" className="hover:bg-accent text-muted-foreground" />}>
                  <Menu className="w-5 h-5" />
                  <span className="sr-only">Toggle menu</span>
                </SheetTrigger>
                <SheetContent side="right" className="bg-background border-l border-border pointer-events-auto">
                  <SheetHeader>
                    <SheetTitle className="text-left font-display">Menu</SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-6 mt-8">
                    <Link href="#learnvest-dashboard" onClick={() => setIsOpen(false)} className="text-lg tracking-[-0.36px] text-foreground hover:text-muted-foreground">
                      Product
                    </Link>
                    <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg tracking-[-0.36px] text-foreground hover:text-muted-foreground">
                      About us
                    </Link>
                    <Link href="/blog" onClick={() => setIsOpen(false)} className="text-lg tracking-[-0.36px] text-foreground hover:text-muted-foreground">
                      Blog
                    </Link>
                    <hr className="border-border" />
                    <Link href="/login" onClick={() => setIsOpen(false)} className="text-lg tracking-[-0.36px] text-foreground hover:text-muted-foreground">
                      Login
                    </Link>
                    <Link href="/signup" onClick={() => setIsOpen(false)} className="text-lg tracking-[-0.36px] text-foreground hover:text-muted-foreground">
                      Start Trading
                    </Link>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
