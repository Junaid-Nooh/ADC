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

export type NewsEventItem = Omit<NewsEventCardProps, "className">;

interface LatestNewsEventsSectionProps {
  eyebrow: string;
  title: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  items: NewsEventItem[];
}

export default function LatestNewsEventsSection({
  eyebrow,
  title,
  prevAriaLabel,
  nextAriaLabel,
  viewAllHref,
  viewAllLabel,
  items,
}: LatestNewsEventsSectionProps) {
  const reduced = useReducedMotion();
  const carouselRef = useRef<CarouselHandle>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="relative section-y-md min-h-screen flex flex-col justify-center">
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

      {/* Header — full width with page-x padding */}
      <div className="relative z-30 page-x flex items-center justify-between mb-12">
        <h2 className="text-display-1 font-bold">{eyebrow}</h2>
        {viewAllHref && (
          <Button variant="outline-dark" size="sm" href={viewAllHref}>
            {viewAllLabel}
          </Button>
        )}
      </div>

      {/* Cards — full width with page-x padding */}
      <div ref={sectionRef} className="relative z-30 page-x">
        <Carousel
          ref={carouselRef}
          ariaLabel={title}
          prevAriaLabel={prevAriaLabel}
          nextAriaLabel={nextAriaLabel}
          itemWidth={256}
          gap="gap-8"
          hideNav
        >
          {items.map((item, i) => (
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
      <div className="relative z-30 page-x mt-8">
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
