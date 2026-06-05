"use client";

import { useEffect, useRef, useState } from "react";
import { CROSSHAIR_TRACK_CLASS, CROSSHAIR_TRACK_INSET } from "@/lib/crosshair";

// Absolute vertical track spanning the full document height.
// Measures every [data-global-line-star] element's page-Y bounding box after
// mount and on resize, then builds a CSS mask-image that cuts a transparent gap
// at each star so the line appears to "feed into" the star rather than cross it.
export default function GlobalLineTrack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [mask, setMask] = useState<string | undefined>(undefined);

  useEffect(() => {
    const wrapper = trackRef.current?.parentElement;

    const update = () => {
      if (!wrapper) return;

      const totalHeight = wrapper.scrollHeight;
      if (!totalHeight) return;

      const stars = Array.from(
        document.querySelectorAll<HTMLElement>("[data-global-line-star]"),
      );

      if (stars.length === 0) {
        setMask(undefined);
        return;
      }

      // Compute gap positions as % of total document height, sorted top → bottom.
      const gaps = stars
        .map((el) => {
          const rect = el.getBoundingClientRect();
          const absTop = rect.top + window.scrollY;
          const absBottom = rect.bottom + window.scrollY;
          return {
            top: (absTop / totalHeight) * 100,
            bottom: (absBottom / totalHeight) * 100,
          };
        })
        .sort((a, b) => a.top - b.top);

      // Build: black (visible) except at each gap's range (transparent = hidden).
      const stops: string[] = [];
      let prev = 0;

      for (const gap of gaps) {
        if (gap.top > prev) {
          stops.push(`black ${prev}%`, `black ${gap.top}%`);
        }
        stops.push(
          `transparent ${gap.top}%`,
          `transparent ${gap.bottom}%`,
        );
        prev = gap.bottom;
      }

      stops.push(`black ${prev}%`, `black 100%`);
      setMask(`linear-gradient(to bottom, ${stops.join(", ")})`);
    };

    // Re-attach style observers whenever stars enter/leave the DOM.
    // Framer Motion layout animations mutate the `style` attribute (transform),
    // so observing style changes on each star keeps the gap in sync mid-animation.
    const styleObserver = new MutationObserver(update);

    const observeStarStyles = () => {
      styleObserver.disconnect();
      document
        .querySelectorAll<HTMLElement>("[data-global-line-star]")
        .forEach((el) => {
          styleObserver.observe(el, {
            attributes: true,
            attributeFilter: ["style"],
          });
        });
    };

    // Watch for stars being added/removed OR gaining/losing the attribute
    // (e.g. the tab section moves the attribute between sibling elements).
    const domObserver = new MutationObserver(() => {
      observeStarStyles();
      update();
    });
    if (wrapper) {
      domObserver.observe(wrapper, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["data-global-line-star"],
      });
    }

    update();
    observeStarStyles();

    window.addEventListener("resize", update);

    const ro = new ResizeObserver(update);
    if (wrapper) ro.observe(wrapper);

    return () => {
      window.removeEventListener("resize", update);
      ro.disconnect();
      styleObserver.disconnect();
      domObserver.disconnect();
    };
  }, []);

  const trackStyle: React.CSSProperties = {
    insetInlineEnd: CROSSHAIR_TRACK_INSET,
    maskImage: mask,
    WebkitMaskImage: mask,
  };

  return (
    <>
      {/* Primary layer — matches CrosshairMotif horizontal tracks on dark sections */}
      <div
        ref={trackRef}
        aria-hidden="true"
        className={`absolute top-0 bottom-0 w-0.5 pointer-events-none z-[15] ${CROSSHAIR_TRACK_CLASS}`}
        style={trackStyle}
      />
      {/* Light-section layer — pure black at 12% with multiply blend.
          On dark: multiply of near-black on dark ≈ imperceptible.
          On white: 12% black = subtle gray line. Avoids the navy-tint of bg-foreground. */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 w-0.5 pointer-events-none z-[15] bg-black/12 mix-blend-multiply"
        style={trackStyle}
      />
    </>
  );
}
