import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <div className="grain relative flex min-h-screen items-center justify-center overflow-hidden p-6">
      <div aria-hidden className="bg-grid mask-radial absolute inset-0 opacity-70" />
      <div aria-hidden className="pointer-events-none absolute select-none text-[38vw] font-semibold leading-none tracking-[-0.08em] text-foreground/[0.04]">
        404
      </div>
      <div className="relative max-w-md text-center">
        <div className="mx-auto mb-8 w-fit animate-float">
          <LogoMark size={56} />
        </div>
        <h1 className="display text-5xl">This page took a dip.</h1>
        <p className="mt-4 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Unlike the market, this one won&apos;t recover on its own.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary h-11">
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
          <Link href="/docs" className="btn-secondary h-11">
            <BookOpen className="h-4 w-4" /> Read the docs
          </Link>
        </div>
      </div>
    </div>
  );
}
