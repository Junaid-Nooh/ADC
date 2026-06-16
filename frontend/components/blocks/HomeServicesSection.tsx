"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { transitions, EASING, BEAM_DURATION } from "@/lib/motion";
import {
  CROSSHAIR_CONTENT_INSET,
  CROSSHAIR_END_OFFSET,
  CROSSHAIR_STAR_HALF,
  CROSSHAIR_TRACK_CLASS,
} from "@/lib/crosshair";
import CrosshairMotif from "@/components/primitives/CrosshairMotif";
import CarouselNav from "@/components/primitives/CarouselNav";
import MotionBeam from "@/components/primitives/MotionBeam";
import MobileScrollStrip from "@/components/primitives/MobileScrollStrip";

const AUTO_MS = 5000;
const SERVICE_IMAGE = "/images/home/services-bg.png";

// pe-15 (60px) + max-w-desc (280px) = left edge of description column from star axis
const DESC_ZONE_OFFSET = 340; // px — distance from CROSSHAIR_END_OFFSET to description left edge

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
  prevAriaLabel?: string;
  nextAriaLabel?: string;
}

// ── Section ────────────────────────────────────────────────────────────────

export default function HomeServicesSection({
  eyebrow,
  sectionTitle,
  items,
  locale = "en",
  prevAriaLabel = "Previous service",
  nextAriaLabel = "Next service",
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

  // Auto-advance — desktop only; native snap-scroll drives mobile interaction
  useEffect(() => {
    if (reduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) return;
    const id = setTimeout(() => {
      setActiveIndex((i) => (i + 1) % items.length);
      setTick((t) => t + 1);
    }, AUTO_MS);
    return () => clearTimeout(id);
  }, [tick, reduced, items.length]);

  return (
    <section className="relative overflow-hidden section-y-md md:min-h-screen">
      {/* Background separated from motion element — framer-motion serialises inline styles
          as kebab-case in SSR (background-image) but React expects camelCase (backgroundImage),
          causing an attribute hydration mismatch. Plain elements have no such issue. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/home/economic-outlook-bg.png')" }}
      />

      {/* ── MOBILE layout (< md): header + snap-scroll service cards ── */}
      <div className="md:hidden relative z-10">
        <div className="page-x mb-8">
          {eyebrow && (
            <p className="text-body-md font-light text-surface/60 mb-2">{eyebrow}</p>
          )}
          <h2 className="text-display-2 text-surface max-w-sm text-balance">{sectionTitle}</h2>
        </div>

        <MobileScrollStrip
          ariaLabel={sectionTitle}
          prevAriaLabel={prevAriaLabel}
          nextAriaLabel={nextAriaLabel}
          onPrev={prev}
          onNext={next}
          navVariant="ghost-dark"
        >
          {items.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <motion.button
                key={item.id}
                onClick={() => goTo(i)}
                animate={{ opacity: isActive ? 1 : 0.45 }}
                transition={reduced ? { duration: 0 } : transitions.base}
                aria-current={isActive ? "true" : undefined}
                className="snap-start shrink-0 w-64 rounded-card bg-surface/10 p-6 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <span className="text-badge text-surface/60 uppercase tracking-widest mb-3 block">
                  {item.badge}
                </span>
                <h3 className="text-heading-1 text-surface mb-3">{item.title}</h3>
                <p className="text-body-sm text-surface/60 leading-relaxed">{item.body}</p>
              </motion.button>
            );
          })}
        </MobileScrollStrip>
      </div>

    {/* Perspective frustum — wraps all content so rotateX renders in 3-D; desktop only */}
    <div className="hidden md:block" style={{ perspective: '1000px' }}>
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: reduced ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        reduced
          ? { duration: 0 }
          : { type: "tween", ease: EASING.smooth, duration: 0.95 }
      }
      style={{ transformOrigin: '50% 100%' }}
      className="relative"
    >
      {/* ── Heading + image ──────────────────────────────────────────────── */}
      <div className="relative z-20 page-x flex flex-col gap-10 w-[85%] pe-0">
        <div>
          {eyebrow && (
            <p className="text-body-md font-light text-surface/60 mb-3">{eyebrow}</p>
          )}
          <h2 className="text-display-2 text-surface max-w-sm text-balance">{sectionTitle}</h2>
        </div>

        <div className="relative rounded-media h-107.5 me-12">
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
                    className="absolute inset-y-0 inset-s-0 bg-surface"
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
            insetInlineEnd: CROSSHAIR_CONTENT_INSET,
            width: `${DESC_ZONE_OFFSET - CROSSHAIR_STAR_HALF}px`,
          }}
          aria-hidden="true"
        >
          <div className={`relative w-full h-0.5 overflow-hidden ${CROSSHAIR_TRACK_CLASS}`}>
            <MotionBeam
              axis="x"
              from={-200}
              to="calc(100% + 200px)"
              duration={BEAM_DURATION.local}
              className="top-0 h-full w-15 bg-beam-h"
            />
          </div>
        </div>
      </div>

      {/* ── Service info — title | description | arrows ──────────────────────── */}
      <div
        className="relative z-20 mt-10 page-x-start flex items-center gap-12 min-h-20"
        style={{ paddingInlineEnd: `calc(${CROSSHAIR_END_OFFSET} + ${CROSSHAIR_STAR_HALF}px)` }}
      >
        {/* Title */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.h3
            key={`title-${activeIndex}`}
            initial={{ opacity: 0, y: reduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={reduced ? { duration: 0 } : transitions.modal}
            className="text-display-2 text-surface shrink-0 max-w-1/3"
          >
            {active.title}
          </motion.h3>
        </AnimatePresence>

        {/* Description — flex-1 fills the middle; wrapper holds height during animation */}
        <div className="flex-1 min-w-0">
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
              className="text-body-md text-surface/60"
            >
              {active.body}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Arrows */}
        <div className="shrink-0">
          <CarouselNav
            onPrev={prev}
            onNext={next}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
            variant="ghost-dark"
          />
        </div>
      </div>
    </motion.div>
    </div>{/* /perspective + desktop wrapper */}
    </section>
  );
}
