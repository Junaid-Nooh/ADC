"use client";

import { useRef, type ReactNode } from "react";
import CarouselNav from "./CarouselNav";

interface MobileScrollStripProps {
  children: ReactNode;
  prevAriaLabel: string;
  nextAriaLabel: string;
  ariaLabel?: string;
  /** Optional — called after scroll to sync parent activeIndex state */
  onPrev?: () => void;
  onNext?: () => void;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  /** Variant for CarouselNav — use "ghost-dark" on dark backgrounds */
  navVariant?: "bordered" | "ghost-dark" | "ghost";
  /** Card width in px — used to calculate scroll step (default 256 = w-64) */
  itemWidth?: number;
}

/**
 * Shared mobile snap-scroll card strip for all homepage carousel sections.
 * Handles the scroll container, RTL-aware prev/next scrollBy, and the
 * CarouselNav below. Pass cards as children with `shrink-0 snap-start` applied.
 */
export default function MobileScrollStrip({
  children,
  prevAriaLabel,
  nextAriaLabel,
  ariaLabel,
  onPrev,
  onNext,
  prevDisabled,
  nextDisabled,
  navVariant = "ghost",
  itemWidth = 256,
}: MobileScrollStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const step = itemWidth + 16; // card width + gap-4 (16px)

  const handlePrev = () => {
    const el = scrollRef.current;
    if (el) {
      const rtl = getComputedStyle(el).direction === "rtl";
      el.scrollBy({ left: rtl ? step : -step, behavior: "smooth" });
    }
    onPrev?.();
  };

  const handleNext = () => {
    const el = scrollRef.current;
    if (el) {
      const rtl = getComputedStyle(el).direction === "rtl";
      el.scrollBy({ left: rtl ? -step : step, behavior: "smooth" });
    }
    onNext?.();
  };

  return (
    <>
      <div
        ref={scrollRef}
        className="overflow-x-auto snap-x snap-mandatory ps-[var(--spacing-page-x)] [scroll-padding-inline-start:var(--spacing-page-x)] pb-4 scrollbar-none"
        role="region"
        aria-label={ariaLabel}
      >
        <div className="flex gap-4 pe-4">
          {children}
        </div>
      </div>

      <div className="page-x mt-6">
        <CarouselNav
          onPrev={handlePrev}
          onNext={handleNext}
          prevAriaLabel={prevAriaLabel}
          nextAriaLabel={nextAriaLabel}
          variant={navVariant}
          prevDisabled={prevDisabled}
          nextDisabled={nextDisabled}
        />
      </div>
    </>
  );
}
