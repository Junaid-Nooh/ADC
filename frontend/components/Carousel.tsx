"use client";

import { useRef, type ReactNode } from "react";
import IconArrow from "./IconArrow";

interface CarouselProps {
  children: ReactNode;
  ariaLabel?: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  itemWidth?: number;
  className?: string;
}

export default function Carousel({
  children,
  ariaLabel,
  prevAriaLabel,
  nextAriaLabel,
  itemWidth = 280,
  className = "",
}: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "start" | "end") => {
    const el = scrollRef.current;
    if (!el) return;
    const isRtl = getComputedStyle(el).direction === "rtl";
    const physicalDirection =
      direction === "end" ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
    el.scrollBy({ left: physicalDirection * itemWidth, behavior: "smooth" });
  };

  return (
    <div
      className={className}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-2 carousel-bleed snap-x snap-mandatory scrollbar-none"
      >
        {children}
        <div className="carousel-trail" aria-hidden="true" />
      </div>

      <div className="flex justify-end gap-2 mb-4">
        <button
          type="button"
          onClick={() => scroll("start")}
          aria-label={prevAriaLabel}
          className="w-9 h-9 rounded-full border border-divider flex items-center justify-center text-foreground-subtle hover:border-foreground hover:text-foreground transition-colors"
        >
          <IconArrow direction="start" />
        </button>
        <button
          type="button"
          onClick={() => scroll("end")}
          aria-label={nextAriaLabel}
          className="w-9 h-9 rounded-full border border-divider flex items-center justify-center text-foreground-subtle hover:border-foreground hover:text-foreground transition-colors"
        >
          <IconArrow direction="end" />
        </button>
      </div>
    </div>
  );
}
