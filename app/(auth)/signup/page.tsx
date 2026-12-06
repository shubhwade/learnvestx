"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, Check, Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import { AuthShell, Divider, Field, SocialButtons } from "@/components/auth/auth-shell";
import { cn } from "@/lib/utils";

function strength(pw: string) {
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw) || /[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}
const labels = ["Too short", "Weak", "Okay", "Good", "Strong"];

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const score = useMemo(() => strength(password), [password]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const cleanEmail = email.trim().toLowerCase();

    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (!cleanEmail.endsWith("@gmail.com"))
      return setError("Please use a @gmail.com address — or continue with Google above.");

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: cleanEmail, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data.error === "User already exists" ? "An account with this email already exists. Try signing in." : data.error;
        throw new Error(msg || "Could not create your account. Please try again.");
      }
      localStorage.setItem("accessToken", data.accessToken);
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create your account. Please try again.");
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Start your journey."
      subtitle={<>Free forever. You&apos;ll get ₹1,00,000 in virtual money to practise with.</>}
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <SocialButtons />
      <Divider />
      <form onSubmit={handleSignup} className="space-y-5">
        <Field
          id="name"
          label="Your name"
          icon={User}
          placeholder="Priya Sharma"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          autoComplete="name"
          autoFocus
        />
        <Field
          id="email"
          label="Email"
          icon={Mail}
          type="email"
          placeholder="you@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          hint="Email sign-up currently accepts Gmail addresses."
        />
        <div className="space-y-2">
          <Field
            id="password"
            label="Password"
            icon={Lock}
            type={show ? "text" : "password"}
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete="new-password"
            right={
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
          {password && (
            <div className="flex items-center gap-3" aria-live="polite">
              <div className="grid flex-1 grid-cols-4 gap-1">
                {[0, 1, 2, 3].map((k) => (
                  <motion.span
                    key={k}
                    className="h-1 rounded-full bg-muted"
                    animate={{ backgroundColor: k < score ? "#EDEAE3" : "#1B1B19" }}
                  />
                ))}
              </div>
              <span className="w-16 text-right text-xs text-muted-foreground">{labels[score]}</span>
            </div>
          )}
        </div>

        <ul className="grid gap-2 rounded-xl border border-border bg-card/50 p-4 text-sm">
          {["₹1,00,000 virtual cash", "30 lessons + quizzes", "Challenges & certificates"].map((b) => (
            <li key={b} className="flex items-center gap-2.5 text-muted-foreground">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-background">
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
              {b}
            </li>
          ))}
        </ul>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto", x: [0, -6, 6, -4, 4, 0] }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-error/30 bg-error/10 px-4 py-3 text-sm text-error"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <button type="submit" disabled={loading} className={cn("btn-primary group h-12 w-full rounded-xl text-[15px]")}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Creating your account…
            </>
          ) : (
            <>
              Create free account <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
        <p className="text-center text-xs text-muted-foreground">
          By continuing you agree to our{" "}
          <Link href="/terms" className="underline underline-offset-4 hover:text-foreground">Terms</Link> and{" "}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">Privacy Policy</Link>.
        </p>
      </form>
    </AuthShell>
  );
}
