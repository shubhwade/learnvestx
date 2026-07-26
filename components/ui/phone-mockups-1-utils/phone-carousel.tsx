"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export interface ImageItem {
  src: string;
  alt: string;
}

interface PhoneCarouselProps {
  images: ImageItem[];
  autoRotateMs?: number;
  phoneCount?: number;
}

export function PhoneCarousel({
  images,
  autoRotateMs = 3500,
  phoneCount = 3,
}: PhoneCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const safeImages = useMemo(() => {
    return images.length > 0 ? images : [];
  }, [images]);

  useEffect(() => {
    if (safeImages.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % safeImages.length);
    }, autoRotateMs);

    return () => window.clearInterval(timer);
  }, [safeImages, autoRotateMs]);

  if (safeImages.length === 0) {
    return null;
  }

  const visiblePhones = Array.from({ length: Math.min(phoneCount, safeImages.length) }, (_, index) => {
    const imageIndex = (activeIndex + index) % safeImages.length;
    return safeImages[imageIndex];
  });

  return (
    <div className="relative flex w-full max-w-[720px] flex-col items-center justify-center gap-8 py-4">
      <div className="pointer-events-none absolute inset-x-10 top-6 h-32 rounded-full bg-blue-500/30 blur-3xl" />
      <div className="pointer-events-none absolute inset-y-5 left-1/2 hidden h-[500px] w-[500px] -translate-x-1/2 rounded-full border border-white/10 lg:block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-8 h-24 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

      <div className="relative flex w-full items-end justify-center gap-1 sm:gap-2 md:gap-3">
        {visiblePhones.map((image, index) => {
          const offset = index - Math.floor((phoneCount - 1) / 2);
          const translateX = offset * 78;
          const translateY = Math.abs(offset) * 18;
          const rotate = offset * -5;
          const scale = offset === 0 ? 1.05 : 1 - Math.min(Math.abs(offset), 2) * 0.08;
          const opacity = offset === 0 ? 1 : 1 - Math.min(Math.abs(offset), 2) * 0.18;
          const isCenter = offset === 0;

          return (
            <motion.div
              key={`${image.src}-${index}-${activeIndex}`}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{
                opacity,
                x: translateX,
                y: translateY,
                rotate,
                scale,
                zIndex: isCenter ? 20 : 10 - Math.abs(offset),
              }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className={`relative isolate rounded-[2.85rem] border border-white/10 bg-slate-950/95 p-1.5 backdrop-blur-xl ring-1 ring-white/5 ${
                isCenter
                  ? "shadow-[0_32px_130px_rgba(14,165,233,0.22),0_28px_110px_rgba(0,0,0,0.82)]"
                  : "shadow-[0_28px_110px_rgba(0,0,0,0.82)]"
              }`}
              style={{
                width: "clamp(164px, 23vw, 220px)",
              }}
            >
              <div className="absolute left-1/2 top-1.5 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/15" />
              <div className="absolute left-1/2 top-4 h-1.5 w-10 -translate-x-1/2 rounded-full bg-white/10" />
              <div className="absolute inset-1 rounded-[2.6rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.02)_40%,transparent)]" />
              <div className="overflow-hidden rounded-[2.3rem] border border-white/5 bg-gradient-to-b from-slate-950 via-zinc-950 to-black">
                <div className="relative h-[320px] w-full overflow-hidden sm:h-[340px] md:h-[380px]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.24),transparent_45%)]" />
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`${image.src}-${activeIndex}-${index}`}
                      src={image.src}
                      alt={image.alt}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() =>
            setActiveIndex((current) =>
              current === 0 ? safeImages.length - 1 : current - 1,
            )
          }
          className="rounded-full border-white/20 bg-black/70 text-white hover:bg-black hover:border-white/30"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-2">
          {safeImages.map((image, index) => (
            <button
              key={`${image.src}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === activeIndex ? "w-8 bg-white" : "w-2.5 bg-white/40"
              }`}
              aria-label={`Show slide ${index + 1}`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={() => setActiveIndex((current) => (current + 1) % safeImages.length)}
          className="rounded-full border-white/20 bg-black/70 text-white hover:bg-black hover:border-white/30"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
