"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { transitions, spring } from "@/lib/motion";
import { CROSSHAIR_TRACK_INSET } from "@/lib/crosshair";

// ── Card dimensions — kept in sync with Tailwind classes below ─────────────
const CARD_W = 440; // w-110
const CARD_GAP = 24; // gap-6
const CARD_STEP = CARD_W + CARD_GAP; // 464px per advance
const PEEK = 250; // px offset — positions active card 250px from container start

const ICON_SRCS = [
  "/images/home/icon-02.png",
  "/images/home/icon-03.svg",
  "/images/home/icon-02.png",
  "/images/home/icon-03.svg",
];

function SectionLine({ reduced }: { reduced: boolean | null }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [sectionW, setSectionW] = useState(0);

  useEffect(() => {
    // Measure the section element width so x % values become precise pixels.
    const section = wrapRef.current?.closest("section") as HTMLElement | null;
    if (!section) return;
    const ro = new ResizeObserver(() => setSectionW(section.offsetWidth));
    ro.observe(section);
    setSectionW(section.offsetWidth);
    return () => ro.disconnect();
  }, []);

  const r = 22;      // corner radius px
  const turnY = 200; // px from section top where the line turns
  const depth = 900; // how far down the left vertical extends

  // CROSSHAIR ≈ 15% from right = 85% from left.
  // Left arm at ~62%: page-x + w-90 + PEEK + half-card ≈ 942px at 1440px viewport.
  const cX = sectionW * 0.85;
  const lX = sectionW * 0.62;

  // Two rounded corners: top-right (vertical → horizontal) and bottom-left (horizontal → vertical).
  const d = sectionW
    ? [
        `M ${cX} 0`,
        `L ${cX} ${turnY - r}`,
        `Q ${cX} ${turnY} ${cX - r} ${turnY}`,
        `L ${lX + r} ${turnY}`,
        `Q ${lX} ${turnY} ${lX} ${turnY + r}`,
        `L ${lX} ${turnY + depth}`,
      ].join(" ")
    : "";

  return (
    <div ref={wrapRef} className="absolute inset-0 pointer-events-none z-[1]">
      {d && (
        <svg
          aria-hidden="true"
          className="absolute top-0 start-0 pointer-events-none"
          width={sectionW}
          height={turnY + depth}
        >
          <path
            d={d}
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}

// ── Arrow icons ────────────────────────────────────────────────────────────

function ChevronLeft() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 11L5 7l4-4" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 11l4-4-4-4" />
    </svg>
  );
}

// ── Types ──────────────────────────────────────────────────────────────────

export interface EconomicSlide {
  id: string;
  title: string;
  body: string;
}

interface EconomicOutlookSectionProps {
  slides: EconomicSlide[];
  locale?: string;
}

// ── Component ──────────────────────────────────────────────────────────────

export default function EconomicOutlookSection({
  slides,
  locale = "en",
}: EconomicOutlookSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const isRTL = locale === "ar";
  const active = slides[activeIndex];
  const total = slides.length;

  const goTo = useCallback(
    (i: number) => {
      setActiveIndex(((i % total) + total) % total);
    },
    [total],
  );

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  const pad = (n: number) => String(n).padStart(2, "0");

  // Always offset by PEEK so the active card sits 250px from the container start.
  // This positions cards in the right portion of the section at every index,
  // and shows 250px of the previous card on the left for index > 0.
  const rawOffset = activeIndex * CARD_STEP;
  const cardsX = isRTL ? rawOffset - PEEK : -rawOffset + PEEK;

  return (
    <section
      className="relative z-[20] overflow-hidden section-y-md min-h-screen"
      style={{
        backgroundImage: "url('/images/home/economic-outlook-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        alignItems: "center",
        display: "flex",
      }}
    >
      {/* Top-entry fade — smooth transition from the white section above */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 pointer-events-none z-[3]"
        style={{
          height: "320px",
          background:
            "linear-gradient(to bottom, var(--color-surface) 0%, transparent 100%)",
        }}
      />

      {/* Left-side blur panel — sits above cards, below text; blurs cards as they slide under */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[15]"
        style={{
          backdropFilter: "blur(var(--blur-overlay))",
          WebkitBackdropFilter: "blur(var(--blur-overlay))",
          background: isRTL
            ? "linear-gradient(to left, rgba(6,12,38,0.55) 0%, rgba(6,12,38,0.3) 26%, transparent 48%)"
            : "linear-gradient(to right, rgba(6,12,38,0.55) 0%, rgba(6,12,38,0.3) 26%, transparent 48%)",
          maskImage: isRTL
            ? "linear-gradient(to left, black 0%, black 26%, transparent 48%)"
            : "linear-gradient(to right, black 0%, black 26%, transparent 48%)",
          WebkitMaskImage: isRTL
            ? "linear-gradient(to left, black 0%, black 26%, transparent 48%)"
            : "linear-gradient(to right, black 0%, black 26%, transparent 48%)",
        }}
      />

      <div className="page-x-start flex items-start h-full pt-24">
        {/* ── Left: counter + animated text + arrows ─────────── */}
        <div className="w-90 shrink-0 flex gap-6 items-start z-20">
          <p className="text-heading-1 text-surface/40 tabular-nums leading-none pt-1">
            {pad(activeIndex + 1)}/{pad(total)}
          </p>
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h2
                key={`title-${activeIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reduced ? { duration: 0 } : transitions.modal}
                className="text-display-1 text-surface"
              >
                {active.title}
              </motion.h2>
            </AnimatePresence>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`body-${activeIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reduced ? { duration: 0 } : transitions.modal}
                className="flex flex-col gap-8"
              >
                <p className="text-body-md text-surface/70">{active.body}</p>
                <div className="flex items-center gap-4">
                  <button
                    onClick={prev}
                    aria-label="Previous slide"
                    className="w-11 h-11 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next slide"
                    className="w-11 h-11 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <ChevronRight />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Curved-top vertical beam separator ─────────────── */}
        <SectionLine reduced={reduced} />

        {/* ── Card carousel — cards slide under the text column ── */}
        <div className="flex-1 min-w-0 z-10 self-start pt-8">
          <motion.div
            className="flex gap-6 z-20"
            animate={{ x: reduced ? 0 : cardsX }}
            transition={reduced ? { duration: 0 } : spring}
          >
            {slides.map((slide, i) => {
              const offset = i - activeIndex;
              const isActive = offset === 0;
              const isPrev = offset === -1;
              const isNext = offset === 1;

              // opacity: active=full, previous=faded, next=partially visible, beyond±1=hidden
              const opacity = isActive ? 1 : isPrev ? 0.25 : isNext ? 0.55 : 0;

              return (
                <motion.button
                  key={slide.id}
                  onClick={() => goTo(i)}
                  animate={{ opacity }}
                  transition={reduced ? { duration: 0 } : transitions.modal}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={slide.title}
                  className="relative overflow-hidden rounded-3xl w-110 h-110 shrink-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 z-20 "
                >
                  {/* Card background glow texture */}
                  <Image
                    src="/images/home/icon-bg.png"
                    alt=""
                    fill
                    className="object-cover"
                    aria-hidden="true"
                  />

                  {/* Left-edge depth fade — blends card start into section background */}
                  <div aria-hidden="true" className="card-fade-inset" />

                  {/* Icon */}
                  <div className="relative z-10 flex items-center justify-center p-10">
                    <Image
                      src={ICON_SRCS[i % ICON_SRCS.length]}
                      alt=""
                      width={120}
                      height={120}
                      className="object-contain"
                      aria-hidden="true"
                    />
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
