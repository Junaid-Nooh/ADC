"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import CrosshairMotif from "@/components/primitives/CrosshairMotif";
import { transitions, EASING } from "@/lib/motion";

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

// ── Component ──────────────────────────────────────────────────────────────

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

  // Auto-advance: resets whenever `tick` changes (navigation or timeout completion)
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
      transition={reduced ? { duration: 0 } : { type: "tween", ease: EASING.out, duration: 0.7 }}
      className="relative overflow-hidden section-y-md min-h-screen flex items-center"
      style={{
        backgroundImage: "url('/images/home/economic-outlook-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* CrosshairMotif — far right, vertically aligned with the progress indicators (~90% from top) */}
      <CrosshairMotif
        locale={locale}
        showLeftHorizontal={false}
        // endOffset="4%"
        verticalCenter="70.9%"
        // zClass="z-10"
      />

      <div className="relative z-20 page-x flex flex-col gap-10 w-[85%] pr-0 ">
        {/* ── Section header ──────────────────────────────────── */}
        <div>
          {/* {eyebrow && (
            <p className="text-body-sm text-surface/50 mb-2 uppercase tracking-wider">
              {eyebrow}
            </p>
          )} */}
          <h2 className="text-display-2 text-surface w-50 ">{sectionTitle}</h2>
        </div>

        {/* ── Slide image — full width, slides on advance ────── */}
        <div className="relative rounded-xl h-107.5 mr-[50px] ">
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

        {/* ── Progress indicators ─────────────────────────────── */}
        <div className="flex gap-3" role="tablist" aria-label={sectionTitle}>
          {items.map((item, i) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={item.title}
              onClick={() => goTo(i)}
              className="relative h-0.5 flex-1 bg-surface/20 overflow-hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-surface/60"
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

        {/* ── Service info + navigation ───────────────────────── */}
        <div className="flex items-start justify-between gap-12 pr-15 ">
          {/* Service name (left) */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`title-${activeIndex}`}
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={reduced ? { duration: 0 } : transitions.modal}
              className="flex flex-col gap-1"
            >
              {/* <p className="text-body-sm text-surface/50 uppercase tracking-wider">
                {active.badge}
              </p> */}
              <h3 className="text-display-2 text-surface">{active.title}</h3>
            </motion.div>
          </AnimatePresence>

          {/* Description + arrows (right) */}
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
      {/* Navigation arrows */}
      <div className="flex items-center gap-2 absolute  bottom-[100px] right-[150px]">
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
    </motion.section>
  );
}
