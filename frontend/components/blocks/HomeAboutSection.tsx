"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Button from "@/components/Button";
import MotionBeam from "@/components/primitives/MotionBeam";
import { transitions, spring, EASING } from "@/lib/motion";
import CrosshairMotif from "../primitives/CrosshairMotif";

export interface HomeAboutTab {
  id: string;
  label: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
}

interface HomeAboutSectionProps {
  tabs: HomeAboutTab[];
}

export default function HomeAboutSection({ tabs }: HomeAboutSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const active = tabs[activeIndex];

  const imageEnter = {
    type: "tween",
    ease: EASING.smooth,
    duration: 0.6,
  } as const;

  return (
    <section className="page-x section-y-md min-h-screen flex items-center relative">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-16 items-center pr-28">
        <CrosshairMotif
          // locale={locale}
          showLeftHorizontal={false}
          showRightHorizontal={false}
          zClass="z-10"
        />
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
              <h2 className="text-display-2 text-foreground mb-6">
                {active.title.split(" ").map((word, i) => (
                  <motion.span
                    key={`${activeIndex}-${i}`}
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
                    className="inline-block me-[0.28em]"
                  >
                    {word}
                  </motion.span>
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

              <motion.div
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: reduced
                    ? { duration: 0 }
                    : { ...transitions.base, delay: 0.35 },
                }}
              >
                <Button variant="outline-dark" size="md" href={active.ctaHref}>
                  {active.ctaLabel}
                </Button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Center: all images pre-rendered; active slides up, others wait below ── */}
        <div className="relative overflow-hidden rounded-2xl h-92.5 sm:h-175 ">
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

        {/* ── Right: vertical line + tab selector + moving star ── */}
        <div className="absolute right-[4%] sm:right-[13.9%] flex flex-col gap-4 justify-center h-full ">
          {/* Vertical line with white flash beam */}
          {/* <div
            className="absolute end-2.5 w-px bg-foreground/10 top-[-100px] left-[91.5%] h-[1111px] overflow-hidden"
            aria-hidden="true"
          >
            <MotionBeam
              axis="y"
              from={-200}
              to="calc(100vh + 200px)"
              duration={1.5}
              className="inset-s-0 w-full h-15"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, white 50%, transparent)",
              }}
            />
          </div> */}

          {tabs.map((tab, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveIndex(i)}
                aria-current={isActive ? "true" : undefined}
                className="flex items-center justify-end gap-4 w-full min-h-11 group text-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
              >
                <span
                  className={`text-body-md transition-colors duration-200 pr-3  ${
                    isActive
                      ? "text-brand font-medium"
                      : "text-foreground-muted group-hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </span>

                {/* Fixed-size slot keeps layout stable across tabs; star animates inside it */}
                <span className="shrink-0 flex items-center justify-center">
                  {isActive && (
                    <motion.span
                      layoutId="home-about-star"
                      transition={reduced ? { duration: 0 } : spring}
                      className="block"
                    >
                      <Image
                        src="/svg/arbAD-start-blue-motif.svg"
                        alt=""
                        width={45}
                        height={45}
                        aria-hidden="true"
                      />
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
