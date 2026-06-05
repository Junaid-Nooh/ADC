"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { transitions, EASING } from "@/lib/motion";
import {
  CROSSHAIR_END_OFFSET,
  CROSSHAIR_TRACK_CLASS,
} from "@/lib/crosshair";
import CrosshairStarBar from "@/components/primitives/CrosshairStarBar";

const AUTO_MS = 5000;
const SERVICE_IMAGE = "/images/home/services-bg.png";

// ── Nav arrow icons ────────────────────────────────────────────────────────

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

export interface HomeServiceItem {
  id: string;
  badge: string;
  title: string;
  body: string;
}

interface HomeServicesSectionProps {
  eyebrow: string;
  sectionTitle: string;
  items: HomeServiceItem[];
  locale?: string;
}

// ── Crosshair bar ──────────────────────────────────────────────────────────
//
// Full-width flex row. Math proof that the star always lands at CROSSHAIR_END_OFFSET
// from the right: the two flex-1 zones (pagination + connector via CrosshairStarBar)
// together fill exactly (100% - page-x - arrows - starSize - rightTrack), so:
//
//   star_center = page-x + flex1_total + arrows + starSize/2
//               = page-x + (85% - page-x - arrows - 28) + arrows + 28
//               = 85%  ✓
//
// This means the star aligns with the global vertical line at any viewport.

interface ServicesCrosshairBarProps {
  items: HomeServiceItem[];
  activeIndex: number;
  tick: number;
  onGoTo: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  reduced: boolean;
  sectionTitle: string;
}

function ServicesCrosshairBar({
  items,
  activeIndex,
  tick,
  onGoTo,
  onPrev,
  onNext,
  reduced,
  sectionTitle,
}: ServicesCrosshairBarProps) {
  return (
    // paddingInlineStart aligns pagination bars with the heading/image above (page-x)
    <div
      className="relative flex items-center w-full z-20"
      style={{ paddingInlineStart: "var(--spacing-page-x)" }}
    >
      {/* Pagination indicators */}
      <div className="flex gap-3 flex-1" role="tablist" aria-label={sectionTitle}>
        {items.map((item, i) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={i === activeIndex}
            aria-label={item.title}
            onClick={() => onGoTo(i)}
            className={`relative h-0.5 flex-1 ${CROSSHAIR_TRACK_CLASS} overflow-hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-surface/60`}
          >
            {i === activeIndex && (
              <motion.div
                key={tick}
                className="absolute inset-y-0 start-0 bg-surface"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: AUTO_MS / 1000, ease: "linear" }
                }
              />
            )}
          </button>
        ))}
      </div>

      {/* Horizontal crosshair: connector → star at 15% from end → right track */}
      <CrosshairStarBar />

      {/* Navigation arrows — absolute, in the right gutter between star and end edge */}
      <div
        className="absolute flex items-center gap-2"
        style={{
          insetInlineEnd: `calc(${CROSSHAIR_END_OFFSET} / 2 - 44px)`,
          top: "50%",
          transform: "translateY(-50%)",
        }}
      >
        <button
          onClick={onPrev}
          aria-label="Previous service"
          className="w-9 h-9 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={onNext}
          aria-label="Next service"
          className="w-9 h-9 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}

// ── Section ────────────────────────────────────────────────────────────────

export default function HomeServicesSection({
  sectionTitle,
  items,
  locale = "en",
}: HomeServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tick, setTick] = useState(0);
  const reduced = useReducedMotion();
  const active = items[activeIndex];

  const goTo = useCallback(
    (i: number) => {
      setActiveIndex(((i % items.length) + items.length) % items.length);
      setTick((t) => t + 1);
    },
    [items.length],
  );

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  // Auto-advance
  useEffect(() => {
    if (reduced) return;
    const id = setTimeout(() => {
      setActiveIndex((i) => (i + 1) % items.length);
      setTick((t) => t + 1);
    }, AUTO_MS);
    return () => clearTimeout(id);
  }, [tick, reduced, items.length]);

  return (
    <motion.section
      initial={{ y: reduced ? 0 : 60 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        reduced
          ? { duration: 0 }
          : { type: "tween", ease: EASING.out, duration: 0.7 }
      }
      className="relative overflow-hidden section-y-md min-h-screen"
      style={{
        backgroundImage: "url('/images/home/economic-outlook-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ── Heading + image ──────────────────────────────────────────────── */}
      <div className="relative z-20 page-x flex flex-col gap-10 w-[85%] pr-0">
        <div>
          <h2 className="text-display-2 text-surface w-50">{sectionTitle}</h2>
        </div>

        <div className="relative rounded-xl h-107.5 mr-[50px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              className="absolute inset-0"
              initial={{ x: reduced ? 0 : "4%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: reduced ? 0 : "-4%", opacity: 0 }}
              transition={reduced ? { duration: 0 } : transitions.modal}
            >
              <Image
                src={SERVICE_IMAGE}
                alt=""
                fill
                className="object-cover"
                priority
                aria-hidden="true"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Full-width crosshair bar ─────────────────────────────────────── */}
      <div className="mt-10">
        <ServicesCrosshairBar
          items={items}
          activeIndex={activeIndex}
          tick={tick}
          onGoTo={goTo}
          onPrev={prev}
          onNext={next}
          reduced={reduced ?? false}
          sectionTitle={sectionTitle}
        />
      </div>

      {/* ── Service info ─────────────────────────────────────────────────── */}
      <div className="relative z-20 page-x w-[85%] pr-0 mt-10">
        <div className="flex items-start justify-between gap-12 pe-15">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`title-${activeIndex}`}
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={reduced ? { duration: 0 } : transitions.modal}
              className="flex flex-col gap-1"
            >
              <h3 className="text-display-2 text-surface">{active.title}</h3>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col items-end gap-4 shrink-0 max-w-[280px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`body-${activeIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { ...transitions.modal, delay: 0.08 }
                }
                className="text-body-md text-surface/60 text-end"
              >
                {active.body}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
