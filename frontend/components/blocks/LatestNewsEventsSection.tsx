"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import Carousel, { type CarouselHandle } from "../Carousel";
import Button from "../Button";
import CrosshairMotif from "../primitives/CrosshairMotif";
import CarouselNav from "../primitives/CarouselNav";
import LocalLineTrack from "../primitives/LocalLineTrack";
import MobileScrollStrip from "../primitives/MobileScrollStrip";
import { STAR_ON_LIGHT } from "../primitives/StarMotif";
import NewsEventCard, { type NewsEventCardProps } from "../NewsEventCard";
import { transitions } from "@/lib/motion";
import { CROSSHAIR_CONTENT_INSET } from "@/lib/crosshair";

export type NewsEventItem = Omit<NewsEventCardProps, "className">;

/** Hard cap on cards in a single rail — keeps the carousel scannable. */
const MAX_ITEMS = 8;

interface LatestNewsEventsSectionProps {
  eyebrow: string;
  title: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  /** Cards to render. Only the first {@link MAX_ITEMS} are shown. */
  items: NewsEventItem[];
  /**
   * Full-viewport-tall, vertically-centred treatment — the homepage's standalone
   * carousel "moment". Default `true`. Pass `false` when the carousel is one
   * section among several on a page (e.g. editorial listings).
   */
  fullHeight?: boolean;
  /**
   * Draw the global-line track + star motif behind the rail. Default `true` (the
   * homepage "moment"). Pass `false` for a clean, line-free variant.
   */
  showCrosshair?: boolean;
}

export default function LatestNewsEventsSection({
  eyebrow,
  title,
  prevAriaLabel,
  nextAriaLabel,
  viewAllHref,
  viewAllLabel,
  items,
  fullHeight = true,
  showCrosshair = true,
}: LatestNewsEventsSectionProps) {
  const reduced = useReducedMotion();
  const carouselRef = useRef<CarouselHandle>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const cards = items.slice(0, MAX_ITEMS);

  // Desktop crosshair variant: cap content to the star's tip.
  const padClass = showCrosshair ? "page-x-start" : "page-x";
  const endPad = showCrosshair
    ? { paddingInlineEnd: CROSSHAIR_CONTENT_INSET }
    : undefined;

  return (
    <section
      className={`relative section-y-md ${
        fullHeight ? "lg:min-h-screen lg:flex lg:flex-col lg:justify-center" : ""
      }`}
    >
      {/* Crosshair decorations — desktop only */}
      {showCrosshair && (
        <>
          <LocalLineTrack className="hidden md:block" />
          <div className="hidden md:block">
            <CrosshairMotif
              verticalCenter="72%"
              showLeftHorizontal={false}
              showVertical={false}
              starStroke={STAR_ON_LIGHT.stroke}
              starStrokeOpacity={STAR_ON_LIGHT.strokeOpacity}
            />
          </div>
        </>
      )}

      {/* ── MOBILE layout (< md) ── */}
      <div className="md:hidden">
        {/* Header — stacked on mobile so the large display-1 heading doesn't crowd the CTA */}
        <div className="page-x flex flex-col gap-6 mb-12">
          <h2 className="text-display-1 font-bold">{eyebrow}</h2>
          {viewAllHref && (
            <Button variant="outline-dark" size="sm" href={viewAllHref}>
              {viewAllLabel}
            </Button>
          )}
        </div>

        <MobileScrollStrip
          ariaLabel={title}
          prevAriaLabel={prevAriaLabel}
          nextAriaLabel={nextAriaLabel}
        >
          {cards.map((item, i) => (
            <div key={i} className="shrink-0 w-64 snap-start">
              <NewsEventCard {...item} />
            </div>
          ))}
        </MobileScrollStrip>
      </div>

      {/* ── DESKTOP layout (≥ md) ── */}
      <div className="hidden md:block">
        {/* Header — capped to the line in the crosshair variant */}
        <div
          className={`relative z-30 ${padClass} flex items-center justify-between mb-12`}
          style={endPad}
        >
          <h2 className="text-display-1 font-bold">{eyebrow}</h2>
          {viewAllHref && (
            <Button variant="outline-dark" size="sm" href={viewAllHref}>
              {viewAllLabel}
            </Button>
          )}
        </div>

        {/* Cards */}
        <div ref={sectionRef} className={`relative z-30 ${padClass}`} style={endPad}>
          <Carousel
            ref={carouselRef}
            ariaLabel={title}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
            itemWidth={256}
            gap="gap-8"
            hideNav
            bleed={!showCrosshair}
          >
            {cards.map((item, i) => (
              <motion.div
                key={i}
                className="shrink-0 w-64 snap-start"
                initial={{ y: reduced ? 0 : 40, opacity: 0 }}
                animate={
                  isInView
                    ? { y: 0, opacity: 1 }
                    : { y: reduced ? 0 : 40, opacity: 0 }
                }
                transition={
                  reduced
                    ? { duration: 0 }
                    : { ...transitions.modal, delay: i * 0.07 }
                }
              >
                <NewsEventCard {...item} />
              </motion.div>
            ))}
          </Carousel>
        </div>

        {/* Nav — bottom start */}
        <div className={`relative z-30 ${padClass} mt-8`} style={endPad}>
          <CarouselNav
            onPrev={() => carouselRef.current?.scrollPrev()}
            onNext={() => carouselRef.current?.scrollNext()}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
          />
        </div>
      </div>
    </section>
  );
}
