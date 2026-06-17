"use client";

import { useState, useRef, useEffect, type RefObject } from "react";
import Image from "next/image";
import StarMotif, { STAR_ON_LIGHT } from "@/components/primitives/StarMotif";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { transitions, spring, EASING, DURATION } from "@/lib/motion";

const TABS = [0, 1, 2, 3] as const;

const TAB_IMAGES: Record<number, string> = {
  0: "/images/home/support-bg.png",
  1: "/images/arbitrateAD/arbitrate-about-1.png",
  2: "/images/arbitrateAD/arbitrate-about-2.png",
  3: "/images/arbitrateAD/background.png",
};

const CHIPS = ["chip0", "chip1"] as const;

// y:30 + EASING.smooth + DURATION.slow is intentionally distinct from transitions.reveal (apple easing) — exception per animation rules (@/lib/motion)
const headingV = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'tween' as const, ease: EASING.smooth, duration: DURATION.slow } },
};

const leftV = {
  hidden: { opacity: 0, x: -44 },
  visible: { opacity: 1, x: 0, transition: { ...transitions.sectionSlide, delay: 0.15 } },
};

const chipsV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.55 } },
};

const chipV = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
};

const VIEWPORT = { once: true, margin: '-80px' as const };

function SectionExitLine({
  sectionRef,
  reduced,
}: {
  sectionRef: RefObject<HTMLDivElement | null>;
  reduced: boolean | null;
}) {
  const [dims, setDims] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const update = () => setDims({ w: el.offsetWidth, h: el.offsetHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sectionRef]);

  if (!dims.w || !dims.h) return null;

  const r = 32;
  const cX = dims.w * 0.85;
  const exitY = dims.h - 60;

  const d = [
    `M ${cX} 0`,
    `L ${cX} ${exitY - r}`,
    `Q ${cX} ${exitY} ${cX + r} ${exitY}`,
    `L ${dims.w + 20} ${exitY}`,
  ].join(" ");

  return (
    <svg
      width={dims.w + 20}
      height={dims.h}
      className="absolute top-0 start-0 pointer-events-none z-0 text-foreground"
      aria-hidden="true"
    >
      <motion.path
        key={d}
        d={d}
        stroke="currentColor"
        strokeOpacity="0.15"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={VIEWPORT}
        // SVG path-draw: per-property transitions required; no named token covers pathLength; exception per animation rules (@/lib/motion)
        transition={
          reduced
            ? { duration: 0 }
            : {
                pathLength: { type: 'tween', ease: EASING.smooth, duration: DURATION.pathDraw, delay: 0.4 },
                opacity: { duration: DURATION.base, delay: 0.3 },
              }
        }
      />
    </svg>
  );
}

function tabOpacity(index: number, active: number): number {
  const d = Math.abs(index - active);
  if (d === 0) return 1;
  if (d === 1) return 0.48;
  return 0.24;
}

export default function HomeTabSection() {
  const t = useTranslations("home.support");
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={sectionRef} className="relative z-[20] bg-surface page-x section-y-md min-h-screen flex flex-col justify-center">
      <SectionExitLine sectionRef={sectionRef} reduced={reduced} />

      <motion.div
        className="mb-12"
        variants={headingV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        <p className="text-badge uppercase tracking-widest font-medium text-foreground-muted mb-3">{t("eyebrow")}</p>
        <h2 className="text-display-2 sm:text-display-0 font-medium">{t("title")}</h2>
      </motion.div>

      {/* Image box — 60% width on desktop, leaves the right 40% clear for the absolute nav */}
      <section className="relative z-[20] flex flex-col w-full lg:w-[60%] rounded-lg overflow-hidden min-h-[60vh]">
        <motion.div
          className="flex-1 relative min-h-[400px]"
          variants={leftV}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {/* Image fills motion.div with 16px margin on all sides, maintaining inner rounding */}
          <div className="absolute inset-4 rounded-lg overflow-hidden">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reduced ? { duration: 0 } : transitions.dissolve}
              >
                <Image
                  src={TAB_IMAGES[active]}
                  alt={t(`tab${active}`)}
                  fill
                  className="object-cover object-center"
                  priority={active === 0}
                />
              </motion.div>
            </AnimatePresence>

            <motion.div
              className="absolute bottom-4 inset-e-4 flex gap-2 flex-wrap z-10"
              variants={chipsV}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
            >
              {CHIPS.map((key) => (
                <motion.span
                  key={key}
                  variants={chipV}
                  className="px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-badge text-surface text-body-sm"
                >
                  {t(key)}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* MOBILE ONLY: pill tab row below image */}
        <nav aria-label={t("eyebrow")} className="lg:hidden px-4 pb-4 pt-2">
          <ul className="flex flex-wrap gap-2" role="list">
            {TABS.map((i) => (
              <li key={i}>
                <button
                  onClick={() => setActive(i)}
                  aria-current={i === active ? "page" : undefined}
                  className={`px-4 py-2 rounded-full text-badge uppercase tracking-widest font-medium min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                    i === active ? "bg-brand text-surface" : "bg-foreground/8 text-foreground-muted"
                  }`}
                >
                  {t(`tab${i}`)}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* DESKTOP: Tab nav — absolutely positioned on the section line (same as HomeAboutSection).
          insetInlineEnd: calc(15% - 22.5px) places the 45px star centred at 85% of the outer div width,
          which is exactly where SectionExitLine draws cX = dims.w * 0.85. */}
      <div
        className="hidden lg:absolute lg:flex flex-col gap-1 justify-center h-full"
        style={{ insetInlineEnd: "calc(15% - 22.5px)" }}
      >
        {TABS.map((i) => {
          const isActive = i === active;
          return (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-current={isActive ? "page" : undefined}
              className="flex items-center justify-end gap-4 min-h-11 group text-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
            >
              <motion.span
                animate={{ opacity: tabOpacity(i, active) }}
                transition={reduced ? { duration: 0 } : transitions.base}
                className={`text-badge uppercase tracking-widest transition-colors duration-200 pe-3 ${
                  isActive ? "text-brand font-bold" : "text-foreground-muted font-medium group-hover:text-foreground"
                }`}
              >
                {t(`tab${i}`)}
              </motion.span>

              {/* Fixed 45×45 slot — always present so layout never shifts; relative z-10 keeps it above the line. */}
              <span className="relative z-10 shrink-0 w-[45px] h-[45px] flex items-center justify-center">
                {isActive && (
                  <motion.span
                    layoutId="support-tab-star"
                    data-global-line-star="true"
                    transition={reduced ? { duration: 0 } : spring}
                    className="flex items-center justify-center w-[45px] h-[45px] bg-surface"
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
  );
}
