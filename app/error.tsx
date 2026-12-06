"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="relative flex min-h-[70vh] items-center justify-center p-6">
      <div className="relative max-w-md text-center">
        <div className="mx-auto mb-8 w-fit">
          <LogoMark size={48} />
        </div>
        <h2 className="display text-4xl">Something went wrong.</h2>
        <p className="mt-4 text-muted-foreground">
          An unexpected error occurred. Your portfolio and progress are safe — try again, or head home.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button onClick={reset} className="btn-primary h-11">
            <RotateCcw className="h-4 w-4" /> Try again
          </button>
          <Link href="/" className="btn-secondary h-11">Go home</Link>
        </div>
      </div>
    </div>
  );
}
