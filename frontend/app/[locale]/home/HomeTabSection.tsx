"use client";

import { useState, useRef, useEffect, type RefObject } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { transitions, spring } from "@/lib/motion";

const TABS = [0, 1, 2, 3, 4, 5] as const;

// One image per tab — first is the hero shot, rest use available placeholder images.
const TAB_IMAGES: Record<number, string> = {
  0: "/images/home/support-bg.png",
  1: "/images/arbitrateAD/arbitrate-about-1.png",
  2: "/images/arbitrateAD/arbitrate-about-2.png",
  3: "/images/arbitrateAD/background.png",
  4: "/images/about/about-page-01.png",
  5: "/images/home/services-bg.png",
};

const CHIPS = ["chip0", "chip1", "chip2"] as const;

function SectionExitLine({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLDivElement | null>;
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
  const cX = dims.w * 0.85; // global line position (15% from right)
  // Place the exit 60px from the section bottom (inside the section-y-md bottom padding).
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
      className="absolute top-0 start-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      <path
        d={d}
        stroke="var(--color-foreground)"
        strokeOpacity="0.15"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Opacity based on distance from active tab — creates a depth/proximity fade effect.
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
    <div ref={sectionRef} className="relative z-[20] bg-white page-x section-y-md min-h-screen flex flex-col justify-center">
      <SectionExitLine sectionRef={sectionRef} />
      <h2 className="mb-12 text-4xl font-bold">
        Supporting your next <br /> stage of growth
      </h2>
      <section className="relative z-[20] flex min-h-[60vh] overflow-hidden w-full">
        {/* ── Left panel: bg image + glass card ─────────────── */}
        <div
          className="relative page-x  flex items-center shrink-0"
          style={{
            backgroundImage: "url('/images/home/support-left-side-bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Glass card — exact spec from Figma */}
          <div className="px-8 py-8">
            {/* Section eyebrow */}
            {/* <p className="text-body-sm text-foreground-muted mb-6 uppercase tracking-wider">
              {t("eyebrow")}
            </p> */}

            {/* Tab list */}
            <nav aria-label={t("eyebrow")}>
              <ul className="flex flex-col gap-1" role="list">
                {TABS.map((i) => {
                  const isActive = i === active;
                  return (
                    <li key={i}>
                      <button
                        onClick={() => setActive(i)}
                        aria-current={isActive ? "page" : undefined}
                        className="flex items-center gap-3 text-start w-full min-h-[44px] py-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        {/* Reserved slot keeps alignment stable when star is absent */}
                        <span className="w-[28px] h-[28px] shrink-0 flex items-center justify-center">
                          {isActive && (
                            <motion.span
                              layoutId="support-tab-star"
                              data-global-line-star="true"
                              transition={reduced ? { duration: 0 } : spring}
                              className="block w-[28px] h-[28px]"
                            >
                              <Image
                                src="/svg/arbAD-start-blue-motif.svg"
                                alt=""
                                width={28}
                                height={28}
                                aria-hidden="true"
                              />
                            </motion.span>
                          )}
                        </span>

                        {/* Tab label with proximity-based opacity */}
                        <motion.span
                          animate={{
                            opacity: tabOpacity(i, active),
                          }}
                          transition={
                            reduced ? { duration: 0 } : transitions.base
                          }
                          className={`text-display-2 leading-tight ${
                            isActive
                              ? "text-brand font-semibold"
                              : "text-foreground"
                          }`}
                        >
                          {t(`tab${i}`)}
                        </motion.span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>

        {/* ── Right panel: full-bleed image ─────────────────── */}
        <div className="flex-1 relative min-w-0">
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

          {/* Soft start-edge blend into left panel */}
          <div
            className="absolute inset-y-0 start-0 w-16 bg-gradient-to-e from-white/25 to-transparent pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Chips — bottom end corner */}
          <div className="absolute bottom-6 end-6 flex gap-2 flex-wrap z-10">
            {CHIPS.map((key) => (
              <span
                key={key}
                className="px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-badge text-surface text-body-sm"
              >
                {t(key)}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
