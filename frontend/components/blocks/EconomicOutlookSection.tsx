"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import MotionBeam from "@/components/primitives/MotionBeam";
import { transitions, spring } from "@/lib/motion";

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
  return (
    <div
      className="self-stretch flex flex-col  absolute"
      style={{
        top: 120,
        background: "transparent", // debug
        height: "100%",
        right: "30%",
        width: "70px",
      }}
    >
      {/* Quarter-circle hook — horizontal line curving into the vertical */}
      {/* <div className="w-full h-4 border-t border-e border-surface/30 rounded-se-full" /> */}

      <div
        className="w-px flex-1 bg-surface/20 "
        style={{
          background: "transparent", // debug
          height: "100%",
          right: "31.8%",
          width: "70px",
          borderTopLeftRadius: "15px",
          borderLeft: "2px solid #fff",
          borderTop: "2px solid #fff",
          position: "absolute",
          marginTop: "-2px",
        }}
      ></div>
      {/* Vertical track — MotionBeam clips to the 1px track */}
      <div
        className="w-px flex-1 bg-surface/20 "
        style={{
          position: "absolute",
          width: "377px",
          height: "120px",
          borderBottomRightRadius: "25px",
          borderRightWidth: "2px",
          border: "none",
          borderRight: "2px solid #fff",
          borderBottom: "2px solid #fff",
          background: "transparent",
          top: -120,
          marginRight: "-50px",
        }}
      ></div>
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
      className="relative overflow-hidden section-y-md min-h-screen"
      style={{
        backgroundImage: "url('/images/home/economic-outlook-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        alignItems: "center",
        display: "flex",
      }}
    >
      <div className="page-x-start flex items-center h-full">
        {/* ── Left: counter + animated text + arrows ─────────── */}
        <div className="w-90 shrink-0 flex gap-6 pe-8">
          <p className="text-ui-md text-surface/40 tabular-nums">
            {pad(activeIndex + 1)}/{pad(total)}
          </p>
          <div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: reduced ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={reduced ? { duration: 0 } : transitions.modal}
                className="flex flex-col gap-4"
              >
                <h2 className="text-display-1 text-surface">{active.title}</h2>
                <p className="text-body-md text-surface/70">{active.body}</p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={prev}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <ChevronLeft />
              </button>
              <button
                onClick={next}
                aria-label="Next slide"
                className="w-8 h-8 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>

        {/* ── Curved-top vertical beam separator ─────────────── */}
        <SectionLine reduced={reduced} />

        {/* ── Card carousel — overflow hides cards outside view ── */}
        <div className="flex-1 overflow-hidden min-w-0 z-10">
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

              // opacity: active=full, previous=faded (matches "fade as the card on the left"),
              // next=partially visible, beyond±1=hidden
              const opacity = 1;
              // const opacity = isActive ? 1 : isPrev ? 0.25 : isNext ? 0.55 : 0;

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
