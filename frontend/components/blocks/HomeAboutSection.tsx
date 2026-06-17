"use client";

import { useState, Fragment } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Button from "@/components/Button";
import LocalLineTrack from "@/components/primitives/LocalLineTrack";
import StarMotif, { STAR_ON_LIGHT } from "@/components/primitives/StarMotif";
import { transitions, spring, EASING } from "@/lib/motion";

export interface HomeAboutTab {
  id: string;
  label: string;
  title: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc: string;
  imageAlt: string;
}

interface HomeAboutSectionProps {
  tabs: HomeAboutTab[];
  eyebrow?: string;
  sectionTitle?: string;
  sectionBody?: string;
  tabsAriaLabel?: string;
}

export default function HomeAboutSection({ tabs, eyebrow, sectionTitle, sectionBody, tabsAriaLabel }: HomeAboutSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const active = tabs[activeIndex];

  const imageEnter = {
    type: "tween",
    ease: EASING.smooth,
    duration: 0.6,
  } as const;

  return (
    <section className="page-x section-y-md lg:min-h-screen flex flex-col justify-center relative">
      <LocalLineTrack className="hidden md:block" />
      {(eyebrow || sectionTitle || sectionBody) && (
        <div className="mb-16 max-w-2xl">
          {eyebrow && (
            <p className="text-body-md font-light text-foreground-muted mb-3">{eyebrow}</p>
          )}
          {sectionTitle && (
            <h2 className="text-display-1 text-foreground mb-4">{sectionTitle}</h2>
          )}
          {sectionBody && (
            <p className="text-body-lg font-light text-foreground-muted">{sectionBody}</p>
          )}
        </div>
      )}
      {/* Mobile tab pill row — hidden on lg+ where the absolute right col handles tabs */}
      <div
        className="lg:hidden flex overflow-x-auto gap-2 pb-4 mb-8 -mx-[var(--spacing-page-x)] px-[var(--spacing-page-x)] scrollbar-none"
        role="tablist"
        aria-label={tabsAriaLabel}
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={i === activeIndex}
            onClick={() => setActiveIndex(i)}
            className={`shrink-0 whitespace-nowrap text-body-sm py-2 px-4 rounded-full border transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
              i === activeIndex
                ? "border-brand text-brand bg-brand/5"
                : "border-divider text-foreground-muted"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_1fr] gap-16 items-center pe-0 sm:pe-28">
        {/* ── Left: animated content per tab ─────────────────── */}
        <div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: reduced ? { duration: 0 } : { duration: 0.1 },
              }}
              exit={{ opacity: 0, transition: { duration: 0 } }}
              className="flex flex-col"
            >
              {/* Title — word-by-word stagger for typing feel */}
              <h2 className="text-display-0 font-medium text-foreground mb-6">
                {active.title.split(" ").map((word, i) => (
                  <Fragment key={`${activeIndex}-${i}`}>
                    <motion.span
                      initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: reduced
                          ? { duration: 0 }
                          : {
                              type: "tween",
                              ease: EASING.out,
                              duration: 0.18,
                              delay: i * 0.04,
                            },
                      }}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                    {' '}
                  </Fragment>
                ))}
              </h2>

              {/* Body — slight delay, fades in after title begins */}
              <motion.p
                initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: reduced
                    ? { duration: 0 }
                    : { ...transitions.modal, delay: 0.25 },
                }}
                className="text-body-md text-foreground-muted mb-8"
              >
                {active.body}
              </motion.p>

              {active.ctaLabel && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    transition: reduced
                      ? { duration: 0 }
                      : { ...transitions.base, delay: 0.35 },
                  }}
                  className="self-start"
                >
                  <Button variant="outline-dark" size="sm" href={active.ctaHref}>
                    {active.ctaLabel}
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Center: all images pre-rendered; active slides up, others wait below ── */}
        <div className="hidden lg:block relative overflow-hidden rounded-lg aspect-[3/4] z-[-1]">
          {tabs.map((tab, i) => (
            <motion.div
              key={tab.id}
              className="absolute inset-0"
              initial={false}
              animate={{ y: i === activeIndex ? 0 : "100%" }}
              transition={reduced ? { duration: 0 } : imageEnter}
              style={{ zIndex: i === activeIndex ? 1 : 0 }}
            >
              <Image
                src={tab.imageSrc}
                alt={tab.imageAlt}
                fill
                priority={i === 0}
                quality={90}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* ── Right: tab selector + moving star — aligned to global vertical line ── */}
        {/* insetInlineEnd: calc(CROSSHAIR_END_OFFSET - 22.5px) where 22.5px = half of the 45px about-star */}
        <div
          className="hidden lg:absolute lg:flex flex-col gap-1 justify-center h-full"
          style={{ insetInlineEnd: "calc(15% - 22.5px)" }}
        >
          {tabs.map((tab, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveIndex(i)}
                aria-current={isActive ? "page" : undefined}
                className="flex items-center justify-end gap-4 min-h-11 group text-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
              >
                <span
                  className={`text-badge uppercase tracking-widest transition-colors duration-200 pe-3 ${
                    isActive
                      ? "text-brand font-bold"
                      : "text-foreground-muted font-medium group-hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </span>

                {/* Fixed 45×45 slot — always present so layout never shifts; relative z-10 keeps it above the line. */}
                <span className="relative z-10 shrink-0 w-[45px] h-[45px] flex items-center justify-center">
                  {isActive && (
                    <motion.span
                      layoutId="home-about-star"
                      data-global-line-star="true"
                      transition={reduced ? { duration: 0 } : spring}
                      className="flex items-center justify-center w-[45px] h-[45px] bg-background"
                    >
                      <StarMotif size={45} {...STAR_ON_LIGHT} />
                    </motion.span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
