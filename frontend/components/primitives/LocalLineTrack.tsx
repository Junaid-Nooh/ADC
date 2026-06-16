"use client";

import { useEffect, useRef, useState } from "react";
import { CROSSHAIR_TRACK_INSET } from "@/lib/crosshair";

interface LocalLineTrackProps {
  /**
   * Tailwind color class for the track.
   * Default "bg-foreground/[0.12]" — visible on light-background sections.
   * Pass a different class for tinted or dark sections.
   */
  colorClass?: string;
  /** Extra utility classes applied to the root div (e.g. "hidden md:block" for responsive visibility). */
  className?: string;
}

/**
 * Section-scoped vertical line that mirrors GlobalLineTrack's behaviour inside
 * a single `relative` container. Queries [data-global-line-star] elements within
 * its parent, builds a CSS mask-image gap at each star, and re-measures on DOM
 * mutations and style changes (for Framer Motion layout animations).
 *
 * Drop inside any `relative` section. Positions at CROSSHAIR_TRACK_INSET from
 * the logical end edge — the same axis as the global vertical line.
 */
export default function LocalLineTrack({
  colorClass = "bg-foreground/[0.12]",
  className = "",
}: LocalLineTrackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mask, setMask] = useState<string | undefined>(undefined);

  useEffect(() => {
    const container = ref.current?.parentElement;
    if (!container) return;

    const update = () => {
      const totalHeight = container.offsetHeight;
      if (!totalHeight) return;

      const containerTop = container.getBoundingClientRect().top;

      const stars = Array.from(
        container.querySelectorAll<HTMLElement>("[data-global-line-star]"),
      );

      if (stars.length === 0) {
        setMask(undefined);
        return;
      }

      const gaps = stars
        .map((el) => {
          // Strip inline transforms from ancestors (within the container) before
          // measuring — Framer Motion entry animations set transform on parent
          // motion.divs, displacing getBoundingClientRect() from the settled position.
          const saved: Array<{ node: HTMLElement; transform: string }> = [];
          let anc = el.parentElement;
          while (anc && anc !== container) {
            if (anc.style.transform) {
              saved.push({ node: anc, transform: anc.style.transform });
              anc.style.transform = "";
            }
            anc = anc.parentElement;
          }

          const rect = el.getBoundingClientRect();

          saved.forEach(({ node, transform }) => { node.style.transform = transform; });

          return {
            top: ((rect.top - containerTop) / totalHeight) * 100,
            bottom: ((rect.bottom - containerTop) / totalHeight) * 100,
          };
        })
        .sort((a, b) => a.top - b.top);

      const stops: string[] = [];
      let prev = 0;
      for (const { top, bottom } of gaps) {
        if (top > prev) stops.push(`black ${prev}%`, `black ${top}%`);
        stops.push(`transparent ${top}%`, `transparent ${bottom}%`);
        prev = bottom;
      }
      stops.push(`black ${prev}%`, `black 100%`);
      setMask(`linear-gradient(to bottom, ${stops.join(", ")})`);
    };

    // Re-observe whenever stars enter or leave the DOM.
    const styleObserver = new MutationObserver(update);
    const observeStarStyles = () => {
      styleObserver.disconnect();
      container
        .querySelectorAll<HTMLElement>("[data-global-line-star]")
        .forEach((el) =>
          styleObserver.observe(el, { attributes: true, attributeFilter: ["style"] }),
        );
    };

    // Watch for star elements being added/removed (tab switches) or the
    // data-global-line-star attribute toggling (animated star swaps).
    const domObserver = new MutationObserver(() => {
      observeStarStyles();
      update();
    });
    domObserver.observe(container, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["data-global-line-star"],
    });

    observeStarStyles();
    update();

    window.addEventListener("resize", update);
    const ro = new ResizeObserver(update);
    ro.observe(container);

    return () => {
      window.removeEventListener("resize", update);
      ro.disconnect();
      styleObserver.disconnect();
      domObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`absolute top-0 bottom-0 w-0.5 pointer-events-none z-[5] ${colorClass} ${className}`.trim()}
      style={{
        insetInlineEnd: CROSSHAIR_TRACK_INSET,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  );
}
