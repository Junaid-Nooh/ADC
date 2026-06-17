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
  sectionTitle?: string;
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
  sectionTitle,
  prevAriaLabel,
  nextAriaLabel,
  viewAllHref,
  viewAllLabel,
  items,
  fullHeight = true,
  showCrosshair = true,
}: LatestNewsEventsSectionProps) {
  const reduced = useReducedMotion();
  // crosshair variant: external Carousel handle
  const carouselRef = useRef<CarouselHandle>(null);
  // home-page bleed variant: raw scroll container
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const cards = items.slice(0, MAX_ITEMS);

  // Desktop crosshair variant: cap content to the star's tip.
  const padClass = showCrosshair ? "page-x-start" : "page-x";
  const endPad = showCrosshair
    ? { paddingInlineEnd: CROSSHAIR_CONTENT_INSET }
    : undefined;

  // Read the rendered card width at scroll time so the arrow step matches exactly.
  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-news-card]");
    const gap = 32; // gap-8 = 32px
    const cardW = card ? card.offsetWidth + gap : 300;
    el.scrollBy({ left: dir * cardW, behavior: "smooth" });
  };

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
        <div className="page-x flex flex-col gap-3 mb-12">
          <p className="text-badge uppercase tracking-widest font-medium text-foreground-muted">{eyebrow}</p>
          {sectionTitle && <h2 className="text-display-0 font-medium">{sectionTitle}</h2>}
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

        {viewAllHref && (
          <div className="page-x mt-8">
            <Button variant="outline-dark" size="sm" href={viewAllHref}>
              {viewAllLabel}
            </Button>
          </div>
        )}
      </div>

      {/* ── DESKTOP layout (≥ md) ── */}
      <div className="hidden md:block">
        {/* Header */}
        <div className={`relative z-30 ${padClass} mb-12`} style={endPad}>
          <p className="text-badge uppercase tracking-widest font-medium text-foreground-muted">{eyebrow}</p>
          {sectionTitle && <h2 className="text-display-0 font-medium mt-3">{sectionTitle}</h2>}
        </div>

        {/* Cards */}
        {showCrosshair ? (
          /* Crosshair variant — padded wrapper contains the Carousel */
          <div ref={sectionRef} className={`relative z-30 ${padClass}`} style={endPad}>
            <Carousel
              ref={carouselRef}
              ariaLabel={title}
              prevAriaLabel={prevAriaLabel}
              nextAriaLabel={nextAriaLabel}
              itemWidth={256}
              gap="gap-8"
              hideNav
              bleed={false}
            >
              {cards.map((item, i) => (
                <motion.div
                  key={i}
                  data-news-card
                  className="shrink-0 w-64 snap-start"
                  initial={{ y: reduced ? 0 : 40, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: reduced ? 0 : 40, opacity: 0 }}
                  transition={reduced ? { duration: 0 } : { ...transitions.modal, delay: i * 0.07 }}
                >
                  <NewsEventCard {...item} />
                </motion.div>
              ))}
            </Carousel>
          </div>
        ) : (
          /*
           * Home-page bleed variant — 4.5 cards visible initially, flush left at page-x.
           * page-x on the wrapper gives the negative margins something to cancel so the
           * scroll container can span full viewport width while keeping the first card
           * aligned with the section title above.
           *
           * card-w  = (100vw - page-x - 3.5×gap) / 4.5
           * snap-pad = card-w / 2  →  (100vw - page-x - 112px) / 9
           */
          <div ref={sectionRef} className={`relative z-30 ${padClass}`}>
            <div
              ref={scrollContainerRef}
              role="region"
              aria-label={title}
              className="flex gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-none"
              style={{
                marginInlineStart: "calc(var(--spacing-page-x) * -1)",
                marginInlineEnd: "calc(var(--spacing-page-x) * -1)",
                paddingInlineStart: "var(--spacing-page-x)",
                scrollPaddingInlineStart:
                  "calc((100vw - var(--spacing-page-x) - 112px) / 9)",
              }}
            >
              {cards.map((item, i) => (
                <motion.div
                  key={i}
                  data-news-card
                  className="shrink-0 snap-start"
                  style={{
                    width: "calc((100vw - var(--spacing-page-x) - 112px) / 4.5)",
                  }}
                  initial={{ y: reduced ? 0 : 40, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: reduced ? 0 : 40, opacity: 0 }}
                  transition={reduced ? { duration: 0 } : { ...transitions.modal, delay: i * 0.07 }}
                >
                  <NewsEventCard {...item} />
                </motion.div>
              ))}
              {/* trailing spacer keeps the last card from sitting at the hard edge */}
              <div style={{ width: "var(--spacing-page-x)", flexShrink: 0 }} aria-hidden="true" />
            </div>
          </div>
        )}

        {/* Nav row — arrows start, view-all 24px inside the global line */}
        <div
          className={`relative z-30 ${padClass} pe-[calc(15%+24px)] mt-4 flex items-center justify-between`}
          style={endPad}
        >
          <CarouselNav
            onPrev={showCrosshair ? () => carouselRef.current?.scrollPrev() : () => scrollByCard(-1)}
            onNext={showCrosshair ? () => carouselRef.current?.scrollNext() : () => scrollByCard(1)}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
            variant="ghost-light"
          />
          {viewAllHref && (
            <Button variant="outline-dark" size="sm" href={viewAllHref}>
              {viewAllLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
