'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { NavBar } from '@/components/landing/nav-bar';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { LiveTicker } from '@/components/ui/live-ticker';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Login failed');
      }

      const data = await res.json();
      localStorage.setItem('accessToken', data.accessToken);

      window.location.href = '/dashboard';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black flex flex-col">
      <NavBar />

      <main className="flex-grow flex pt-[72px]">
        {/* Left: Form (50%) */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
          <div className="max-w-md w-full">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-display font-bold leading-none mb-4 tracking-tight">
                Welcome back.
              </h1>
              <p className="text-lg text-muted-foreground">
                Sign in to continue your investment journey.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2 relative">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 h-12 bg-background border-border/40 focus-visible:ring-primary"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="pl-10 pr-10 h-12 bg-background border-border/40 focus-visible:ring-primary"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-foreground text-background hover:bg-foreground/90 font-semibold text-base flex items-center justify-center gap-2 rounded-xl transition-colors"
              >
                {loading ? 'Signing in...' : 'Sign In'}
                <ArrowRight size={18} />
              </Button>
            </form>

            <p className="mt-8 text-center text-muted-foreground">
              Don't have an account?{' '}
              <Link href="/signup" className="text-foreground hover:text-primary transition-colors font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Right: Portfolio Card Visual (50%) */}
        <div className="hidden lg:flex w-1/2 bg-card border-l border-border/20 items-center justify-center p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          
          <div className="bg-background border border-border p-8 rounded-[1rem] relative overflow-hidden group shadow-2xl w-full max-w-lg z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <LiveTicker initialValue={100000.00} label="Virtual Portfolio Value" />
            
            <div className="mt-8 pt-8 border-t border-border/40 grid grid-cols-2 gap-6">
              <div>
                <div className="text-xs text-muted-foreground mb-2 uppercase tracking-widest font-semibold">Today's P&L</div>
                <div className="text-2xl font-mono text-error tabular-nums font-bold">-<span className="font-sans">₹</span>1,240.50</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-2 uppercase tracking-widest font-semibold">Available Margin</div>
                <div className="text-2xl font-mono text-foreground tabular-nums font-bold"><span className="font-sans">₹</span>82,400.00</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
