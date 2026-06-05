"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { transitions, EASING } from "@/lib/motion";
import {
  CROSSHAIR_END_OFFSET,
  CROSSHAIR_STAR_HALF,
  CROSSHAIR_TRACK_CLASS,
} from "@/lib/crosshair";
import CrosshairMotif from "@/components/primitives/CrosshairMotif";
import CrosshairSplitLayout from "@/components/primitives/CrosshairSplitLayout";
import MotionBeam from "@/components/primitives/MotionBeam";

const AUTO_MS = 5000;
const SERVICE_IMAGE = "/images/home/services-bg.png";

// pe-15 (60px) + max-w-desc (280px) = left edge of description column from star axis
const DESC_ZONE_OFFSET = 340; // px — distance from CROSSHAIR_END_OFFSET to description left edge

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

      {/* ── Crosshair bar ────────────────────────────────────────────────── */}
      {/*
        Layout: [pagination — title zone] [track+beam — description zone] [star] [right track]

        Pagination ends at the description column's left edge:
          insetInlineEnd = CROSSHAIR_END_OFFSET + DESC_ZONE_OFFSET
          = 15% + (pe-15:60 + max-w-desc:280) = 15% + 340px

        Description-zone track fills from description left edge to star left tip:
          width = DESC_ZONE_OFFSET - CROSSHAIR_STAR_HALF = 340 - 28 = 312px
          insetInlineEnd = CROSSHAIR_END_OFFSET + CROSSHAIR_STAR_HALF = 15% + 28px

        CrosshairMotif (showLeftHorizontal=false) provides only the star + right track.
      */}
      <div className="relative mt-10 h-14">
        <CrosshairMotif locale={locale} showVertical={false} showLeftHorizontal={false} />

        {/* Pagination tabs — title-column zone only */}
        <div
          className="absolute inset-y-0 flex items-center"
          style={{
            insetInlineStart: "var(--spacing-page-x)",
            insetInlineEnd: `calc(${CROSSHAIR_END_OFFSET} + ${DESC_ZONE_OFFSET}px)`,
          }}
        >
          <div className="flex gap-3 w-full" role="tablist" aria-label={sectionTitle}>
            {items.map((item, i) => (
              <button
                key={item.id}
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={item.title}
                onClick={() => goTo(i)}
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
        </div>

        {/* Description-zone horizontal track with animated beam */}
        <div
          className="absolute inset-y-0 flex items-center"
          style={{
            insetInlineEnd: `calc(${CROSSHAIR_END_OFFSET} + ${CROSSHAIR_STAR_HALF}px)`,
            width: `${DESC_ZONE_OFFSET - CROSSHAIR_STAR_HALF}px`,
          }}
          aria-hidden="true"
        >
          <div className={`relative w-full h-0.5 overflow-hidden ${CROSSHAIR_TRACK_CLASS}`}>
            <MotionBeam
              axis="x"
              from={-200}
              to="calc(100% + 200px)"
              duration={1.5}
              className="top-0 h-full w-15"
              style={{
                background:
                  "linear-gradient(to right, transparent, white 50%, transparent)",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Service info ─────────────────────────────────────────────────── */}
      <CrosshairSplitLayout
        className="relative z-20 mt-10"
        gutter={
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous service"
              className="w-9 h-9 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={next}
              aria-label="Next service"
              className="w-9 h-9 rounded-full bg-surface/10 hover:bg-surface/20 flex items-center justify-center text-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep"
            >
              <ChevronRight />
            </button>
          </div>
        }
      >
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

          <div className="shrink-0 max-w-[280px]">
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
      </CrosshairSplitLayout>
    </motion.section>
  );
}
