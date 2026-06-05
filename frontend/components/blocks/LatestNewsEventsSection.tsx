"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useInView } from "framer-motion";
import Carousel from "../Carousel";
import Badge from "../Badge";
import Button from "../Button";
import IconArrow from "../IconArrow";
import ImagePlaceholder from "../ImagePlaceholder";
import CrosshairMotif from "../primitives/CrosshairMotif";
import { transitions } from "@/lib/motion";

export interface NewsEventItem {
  type: string;
  title: string;
  date: string;
  location: string;
  href?: string;
  imageSrc?: string;
}

interface LatestNewsEventsSectionProps {
  eyebrow: string;
  title: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  viewAllHref?: string;
  viewAllLabel?: string; // must be i18n string; no default — caller must provide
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
  const carouselRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(carouselRef, { once: true, margin: "-80px" });

  return (
    <section className="relative section-y-md page-x overflow-hidden min-h-screen flex flex-col justify-center">
      <CrosshairMotif
        verticalCenter="63%"
        showLeftHorizontal={false}
        showVertical={false}
        starSrc="/svg/arbAD-start-blue-motif.svg"
      />

      <div className="relative z-30 flex items-center justify-between mb-4">
        <div>
          {/* <p className="text-body-sm font-light text-foreground-subtle mb-2">
            {eyebrow}
          </p> */}
          <h2 className="text-display-1 font-bold">{eyebrow}</h2>
        </div>
        {viewAllHref && (
          <Button variant="outline-dark" size="sm" href={viewAllHref}>
            {viewAllLabel}
          </Button>
        )}
      </div>

      <div ref={carouselRef} className="relative z-30 pr-62.5">
        <Carousel
          ariaLabel={title}
          prevAriaLabel={prevAriaLabel}
          nextAriaLabel={nextAriaLabel}
          itemWidth={280}
        >
          {items.map((item, i) => (
            <motion.a
              key={i}
              href={item.href ?? "#"}
              className="group flex flex-col shrink-0 w-70 snap-start flex-1 "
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
              <div className="relative overflow-hidden rounded-card mb-4 h-75  ">
                {item.imageSrc ? (
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="260px"
                  />
                ) : (
                  <ImagePlaceholder
                    className="w-full h-full"
                    label={item.type}
                  />
                )}
                <Badge
                  variant="glass-light"
                  className="absolute top-3 inset-s-3"
                >
                  {item.type}
                </Badge>
              </div>

              <h3 className="text-heading-1 font-bold text-foreground leading-snug flex-1 mb-4">
                {item.title}
              </h3>

              <div className="border-t border-divider pt-3 flex items-start justify-between">
                <div className="text-ui-md text-foreground-subtle leading-snug">
                  <p>{item.date}</p>
                  <p>{item.location}</p>
                </div>
                <span className="text-foreground-subtle group-hover:text-foreground transition-colors ms-3 mt-0.5 shrink-0">
                  <IconArrow direction="end" size={12} />
                </span>
              </div>
            </motion.a>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
