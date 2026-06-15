"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ReactNode,
} from "react";
import CarouselNav from "./primitives/CarouselNav";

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
  /** Hide the built-in nav buttons when you supply external controls via CarouselNav. */
  hideNav?: boolean;
  /**
   * Right-bleed pattern: items run past the parent's end padding to the true edge
   * (default `true`). Pass `false` to keep the rail inside its container so the last
   * card clips at the container's end edge — e.g. capped to the vertical line.
   */
  bleed?: boolean;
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
    bleed = true,
    className = "",
  },
  ref,
) {
  const scrollRef = useRef<HTMLDivElement>(null);
  // Nav is only meaningful when the rail actually overflows its container. When
  // every item fits, there's nothing to scroll — so the arrows are hidden (they
  // would be dead controls otherwise). Re-measured on resize and content change.
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const measure = () => setCanScroll(el.scrollWidth - el.clientWidth > 4);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [children]);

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
        className={`flex ${gap} overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none ${
          bleed ? "carousel-bleed" : ""
        }`}
      >
        {children}
        {bleed && <div className="carousel-trail" aria-hidden="true" />}
      </div>

      {!hideNav && canScroll && (
        <div className="mt-8">
          <CarouselNav
            onPrev={() => scroll("start")}
            onNext={() => scroll("end")}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
          />
        </div>
      )}
    </div>
  );
});

export default Carousel;
