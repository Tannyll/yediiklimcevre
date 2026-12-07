"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide } from "@/data/hero-slides";
import { cn } from "@/lib/cn";

interface HeroVisualShowcaseProps {
  readonly slides: readonly HeroSlide[];
  readonly autoPlayIntervalMs?: number;
}

export function HeroVisualShowcase({
  slides,
  autoPlayIntervalMs = 7000,
}: HeroVisualShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = slides.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || total <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(goNext, autoPlayIntervalMs);
    return () => window.clearInterval(timer);
  }, [autoPlayIntervalMs, goNext, isPaused, total]);

  const activeSlide = slides[activeIndex] ?? slides[0];
  if (!activeSlide) return null;

  return (
    <div
      className="relative lg:col-span-8 min-h-[320px] sm:min-h-[400px] lg:min-h-[470px] bg-forest-950 overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Saha çalışmalarından seçkiler"
    >
      {/* Crossfade image stack */}
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            )}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 67vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-forest-950/75 via-forest-950/25 to-transparent"
              aria-hidden="true"
            />
          </div>
        );
      })}

      {/* Architectural bottom control bar */}
      <div className="absolute inset-x-4 bottom-4 z-20 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <Link
          href={activeSlide.href}
          className="group bg-paper/95 backdrop-blur-xs border border-hairline px-4 py-3 rounded-xs max-w-md transition-colors hover:bg-paper"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf-600">
            {activeSlide.label}
          </p>
          <p className="text-xs sm:text-[13px] text-forest-900 font-medium mt-0.5 leading-snug group-hover:text-leaf-600 transition-colors">
            {activeSlide.caption}
          </p>
        </Link>

        <div className="flex items-center gap-2 self-end bg-forest-950/90 backdrop-blur-xs border border-white/15 px-2.5 py-1.5 rounded-xs text-alabaster">
          <div className="flex items-center gap-1.5 px-1.5" role="tablist" aria-label="Görsel seçimi">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${slide.index}. görsel: ${slide.label}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "h-1.5 transition-all cursor-pointer rounded-xs",
                    isActive ? "w-5 bg-gold-400" : "w-1.5 bg-white/35 hover:bg-white/65"
                  )}
                />
              );
            })}
          </div>

          <span className="tabular-meta text-[11px] text-sage-200 px-1.5 border-l border-white/15">
            {activeSlide.index} / 0{total}
          </span>

          <div className="flex items-center gap-1 border-l border-white/15 pl-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Önceki görsel"
              className="flex h-7 w-7 items-center justify-center text-sage-100 hover:bg-white/10 hover:text-gold-300 transition-colors rounded-xs cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Sonraki görsel"
              className="flex h-7 w-7 items-center justify-center text-sage-100 hover:bg-white/10 hover:text-gold-300 transition-colors rounded-xs cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
