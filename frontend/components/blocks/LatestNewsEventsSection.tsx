"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import Carousel, { type CarouselHandle } from "../Carousel";
import Button from "../Button";
import IconArrow from "../IconArrow";
import CrosshairMotif from "../primitives/CrosshairMotif";
import CrosshairSplitLayout from "../primitives/CrosshairSplitLayout";
import LocalLineTrack from "../primitives/LocalLineTrack";
import { STAR_ON_LIGHT } from "../primitives/StarMotif";
import NavIconButton from "../primitives/NavIconButton";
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

      {/* Cards + gutter arrows via CrosshairSplitLayout */}
      <CrosshairSplitLayout
        className="relative z-30"
        align="center"
        gutter={
          <div className="flex items-center gap-2">
            <NavIconButton
              onClick={() => carouselRef.current?.scrollPrev()}
              ariaLabel={prevAriaLabel}
            >
              <IconArrow direction="start" />
            </NavIconButton>
            <NavIconButton
              onClick={() => carouselRef.current?.scrollNext()}
              ariaLabel={nextAriaLabel}
            >
              <IconArrow direction="end" />
            </NavIconButton>
          </div>
        }
      >
        <div ref={sectionRef}>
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
                initial={{ y: 40, opacity: 0 }}
                animate={
                  isInView
                    ? { y: 0, opacity: 1 }
                    : { y: 40, opacity: 0 }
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
      </CrosshairSplitLayout>
    </section>
  );
}
