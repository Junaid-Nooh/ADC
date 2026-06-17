"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { transitions, EASING } from "@/lib/motion";
import { CROSSHAIR_TRACK_CLASS } from "@/lib/crosshair";
import Button from "@/components/Button";
import CarouselNav from "@/components/primitives/CarouselNav";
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
  learnMoreLabel?: string;
  locale?: string;
  prevAriaLabel?: string;
  nextAriaLabel?: string;
}

// ── Section ────────────────────────────────────────────────────────────────

export default function HomeServicesSection({
  eyebrow,
  sectionTitle,
  items,
  learnMoreLabel,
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
            <p className="text-badge uppercase tracking-widest font-medium text-surface/60 mb-2">{eyebrow}</p>
          )}
          <h2 className="text-display-0 font-medium text-surface max-w-sm text-balance">{sectionTitle}</h2>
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

    {/* Desktop layout */}
    <div className="hidden md:block">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={reduced ? { duration: 0 } : { type: "tween", ease: EASING.smooth, duration: 0.8 }}
      className="relative"
    >
      {/* ── Heading ── */}
      <div className="page-x mb-10">
        {eyebrow && (
          <p className="text-badge uppercase tracking-widest font-medium text-surface/60 mb-3">{eyebrow}</p>
        )}
        <h2 className="text-display-0 font-medium text-surface max-w-sm text-balance">{sectionTitle}</h2>
      </div>

      {/* ── Two-column: image | service info — constrained left of the global line ── */}
      <div className="page-x pe-[15%] grid grid-cols-2 gap-12 items-center">
        {/* Image — 50%, rounded */}
        <div className="relative rounded-lg overflow-hidden aspect-[16/10]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: reduced ? 1 : 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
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

        {/* Service info — 50% */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: reduced ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={reduced ? { duration: 0 } : transitions.modal}
            className="flex flex-col gap-6"
          >
            <h3 className="text-display-2 text-surface">{active.title}</h3>
            <p className="text-body-md text-surface/60 leading-relaxed">{active.body}</p>
            {learnMoreLabel && (
              <Button variant="outline-light" size="sm" href={`/${locale}/services`} className="self-start">
                {learnMoreLabel}
              </Button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Pagination tabs ── */}
      <div className="page-x pe-[15%] mt-10">
        <div className="flex gap-3" role="tablist" aria-label={sectionTitle}>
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
                  transition={reduced ? { duration: 0 } : { duration: AUTO_MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Arrows ── */}
      <div className="page-x mt-6">
        <CarouselNav
          onPrev={prev}
          onNext={next}
          prevAriaLabel={prevAriaLabel}
          nextAriaLabel={nextAriaLabel}
          variant="ghost-dark"
        />
      </div>
    </motion.div>
    </div>{/* /perspective + desktop wrapper */}
    </section>
  );
}
