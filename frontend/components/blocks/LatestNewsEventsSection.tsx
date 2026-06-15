"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import Carousel, { type CarouselHandle } from "../Carousel";
import Button from "../Button";
import CrosshairMotif from "../primitives/CrosshairMotif";
import CarouselNav from "../primitives/CarouselNav";
import LocalLineTrack from "../primitives/LocalLineTrack";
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
  /** Cards to render. Only the first {@link MAX_ITEMS} (10) are shown. */
  items: NewsEventItem[];
  /**
   * Full-viewport-tall, vertically-centred treatment — the homepage's standalone
   * carousel "moment". Default `true`. Pass `false` when the carousel is one
   * section among several on a page (e.g. editorial listings), so it sizes to its
   * content instead of leaving a tall centred gap after the preceding section.
   */
  fullHeight?: boolean;
  /**
   * Draw the global-line track + star motif behind the rail. Default `true` (the
   * homepage "moment"). Pass `false` for a clean, line-free variant when the
   * carousel sits inside a page that doesn't run the vertical line through it.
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

  // Crosshair variant: cap content to the star's tip — the same end inset the section
  // above (HomeServicesSection) uses — so the rail, View-All, and nav arrows all stop
  // just before the vertical line. Standard variant: full page-x with right-bleed.
  const padClass = showCrosshair ? "page-x-start" : "page-x";
  const endPad = showCrosshair
    ? { paddingInlineEnd: CROSSHAIR_CONTENT_INSET }
    : undefined;

  return (
    <section
      className={`relative section-y-md ${
        fullHeight ? 'min-h-screen flex flex-col justify-center' : ''
      }`}
    >
      {showCrosshair && (
        <>
          <LocalLineTrack />
          {/*
            Star aligned with card border-t divider (~72% down the section).
            showLeftHorizontal=false — the card's own border-t provides the left visual line.
            verticalCenter tuned so the star sits at the hairline between title and date/location.
          */}
          <CrosshairMotif
            verticalCenter="72%"
            showLeftHorizontal={false}
            showVertical={false}
            starStroke={STAR_ON_LIGHT.stroke}
            starStrokeOpacity={STAR_ON_LIGHT.strokeOpacity}
          />
        </>
      )}

      {/* Header — capped to the line in the crosshair variant; View-All sits at the end */}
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

      {/* Cards — rail clips at the line (crosshair) or bleeds to the edge (standard) */}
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

      {/* Nav — bottom start (bottom-left in LTR, bottom-right in RTL) */}
      <div className={`relative z-30 ${padClass} mt-8`}>
        <CarouselNav
          onPrev={() => carouselRef.current?.scrollPrev()}
          onNext={() => carouselRef.current?.scrollNext()}
          prevAriaLabel={prevAriaLabel}
          nextAriaLabel={nextAriaLabel}
        />
      </div>
    </section>
  );
}
