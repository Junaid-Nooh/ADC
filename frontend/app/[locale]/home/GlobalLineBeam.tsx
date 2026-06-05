"use client";

import { useEffect, useRef } from "react";
import MotionBeam from "@/components/primitives/MotionBeam";
import { CROSSHAIR_TRACK_INSET } from "@/lib/crosshair";

// Fixed animated beam that sweeps through the viewport continuously.
// Applies a scroll-aware mask that cuts transparent gaps at every
// [data-global-line-star] element so the beam doesn't flash through stars.
export default function GlobalLineBeam() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const applyMask = () => {
      const vh = window.innerHeight;
      const stars = Array.from(
        document.querySelectorAll<HTMLElement>("[data-global-line-star]"),
      );

      if (stars.length === 0) {
        container.style.maskImage = "";
        (container.style as CSSStyleDeclaration & { webkitMaskImage: string }).webkitMaskImage = "";
        return;
      }

      // Viewport-relative gaps — fixed element, so rect is already in viewport coords.
      const gaps = stars
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { top: (r.top / vh) * 100, bottom: (r.bottom / vh) * 100 };
        })
        .sort((a, b) => a.top - b.top);

      const stops: string[] = [];
      let prev = 0;
      for (const gap of gaps) {
        if (gap.top > prev) stops.push(`black ${prev}%`, `black ${gap.top}%`);
        stops.push(`transparent ${gap.top}%`, `transparent ${gap.bottom}%`);
        prev = gap.bottom;
      }
      stops.push(`black ${prev}%`, `black 100%`);

      const mask = `linear-gradient(to bottom, ${stops.join(", ")})`;
      container.style.maskImage = mask;
      (container.style as CSSStyleDeclaration & { webkitMaskImage: string }).webkitMaskImage = mask;
    };

    applyMask();

    // Scroll updates viewport positions of stars → re-mask.
    window.addEventListener("scroll", applyMask, { passive: true });
    window.addEventListener("resize", applyMask);

    // Tab / conditional star changes.
    const mo = new MutationObserver(applyMask);
    mo.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-global-line-star"],
    });

    return () => {
      window.removeEventListener("scroll", applyMask);
      window.removeEventListener("resize", applyMask);
      mo.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed top-0 h-screen w-0.5 overflow-hidden pointer-events-none z-[15]"
      style={{ insetInlineEnd: CROSSHAIR_TRACK_INSET }}
    >
      <MotionBeam
        axis="y"
        from={-200}
        to="calc(100vh + 200px)"
        duration={1.5}
        className="start-0 w-full h-15"
        style={{
          background:
            "linear-gradient(to bottom, transparent, white 50%, transparent)",
        }}
      />
    </div>
  );
}
