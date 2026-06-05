"use client";

import { forwardRef, useImperativeHandle, useRef, type ReactNode } from "react";
import IconArrow from "./IconArrow";
import NavIconButton from "./primitives/NavIconButton";

export interface CarouselHandle {
  scrollPrev: () => void;
  scrollNext: () => void;
}

interface CarouselProps {
  children: ReactNode;
  ariaLabel?: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  itemWidth?: number;
  /** Tailwind gap class for the scroll container. Default: "gap-6". */
  gap?: string;
  /** Hide the built-in nav buttons when you supply external controls (e.g. in a CrosshairSplitLayout gutter). */
  hideNav?: boolean;
  className?: string;
}

const Carousel = forwardRef<CarouselHandle, CarouselProps>(function Carousel(
  {
    children,
    ariaLabel,
    prevAriaLabel,
    nextAriaLabel,
    itemWidth = 280,
    gap = "gap-6",
    hideNav = false,
    className = "",
  },
  ref,
) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "start" | "end") => {
    const el = scrollRef.current;
    if (!el) return;
    const isRtl = getComputedStyle(el).direction === "rtl";
    const physicalDirection =
      direction === "end" ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
    el.scrollBy({ left: physicalDirection * itemWidth, behavior: "smooth" });
  };

  useImperativeHandle(ref, () => ({
    scrollPrev: () => scroll("start"),
    scrollNext: () => scroll("end"),
  }));

  return (
    <div
      className={className}
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div
        ref={scrollRef}
        className={`flex ${gap} overflow-x-auto pb-2 carousel-bleed snap-x snap-mandatory scrollbar-none`}
      >
        {children}
        <div className="carousel-trail" aria-hidden="true" />
      </div>

      {!hideNav && (
        <div className="flex justify-end gap-2 mb-4">
          <NavIconButton onClick={() => scroll("start")} ariaLabel={prevAriaLabel}>
            <IconArrow direction="start" />
          </NavIconButton>
          <NavIconButton onClick={() => scroll("end")} ariaLabel={nextAriaLabel}>
            <IconArrow direction="end" />
          </NavIconButton>
        </div>
      )}
    </div>
  );
});

export default Carousel;
