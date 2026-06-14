"use client";

import { useState, useCallback, useRef, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { transitions, spring } from "@/lib/motion";
import CarouselRail from "@/components/primitives/CarouselRail";
import IconArrow from "@/components/IconArrow";

// ── Card dimensions — CARD_W must stay in sync with w-110 (440px); CARD_GAP with gap-6 (24px)
const CARD_W = 440;
const CARD_GAP = 24;
const CARD_STEP = CARD_W + CARD_GAP;
const PEEK = 250; // px — positions active card 250px from the carousel container start

// 3D glass report icons — 4 unique shapes; cycling for >4 slides
const GLASS_ICONS = [
  "/images/home/glass-sphere.png",
  "/images/home/glass-atom.png",
  "/images/home/glass-grid.png",
  "/images/home/glass-ring.png",
] as const;

function SectionLine({ reduced }: { reduced: boolean | null }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [sectionW, setSectionW] = useState(0);
  const [sectionH, setSectionH] = useState(0);

  useEffect(() => {
    const section = wrapRef.current?.closest("section") as HTMLElement | null;
    if (!section) return;
    const update = () => {
      setSectionW(section.offsetWidth);
      setSectionH(section.offsetHeight);
    };
    const ro = new ResizeObserver(update);
    ro.observe(section);
    update();
    return () => ro.disconnect();
  }, []);

  const r = 22;
  const turnY = 200;
  const cX = sectionW * 0.85;
  const lX = sectionW * 0.62;
  const closingY = sectionH > 0 ? sectionH - 60 : turnY + 700;

  const d =
    sectionW && sectionH
      ? [
          `M ${cX} 0`,
          `L ${cX} ${turnY - r}`,
          `Q ${cX} ${turnY} ${cX - r} ${turnY}`,
          `L ${lX + r} ${turnY}`,
          `Q ${lX} ${turnY} ${lX} ${turnY + r}`,
          `L ${lX} ${closingY - r}`,
          `Q ${lX} ${closingY} ${lX + r} ${closingY}`,
          `L ${cX - r} ${closingY}`,
          `Q ${cX} ${closingY} ${cX} ${closingY + r}`,
          `L ${cX} ${sectionH}`,
        ].join(" ")
      : "";

  return (
    <div ref={wrapRef} className="absolute inset-0 pointer-events-none z-[1]">
      {d && (
        <svg
          aria-hidden="true"
          className="absolute top-0 start-0 pointer-events-none text-surface/55"
          width={sectionW}
          height={sectionH}
        >
          <motion.path
            key={d}
            d={d}
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={
              reduced
                ? { duration: 0 }
                : {
                    pathLength: { ...transitions.draw, delay: 0.35 },
                    opacity: { ...transitions.modal, delay: 0.2 },
                  }
            }
          />
        </svg>
      )}
    </div>
  );
}

// ── Types ──────────────────────────────────────────────────────────────────

export interface SectorReportSlide {
  id: string;
  title: string;
  body: string;
  meta?: string;    // "Mar 2026 · 26 pages" — shown at card bottom
  icon?: ReactNode; // SVG/component icon (e.g. a Lucide icon); takes precedence over iconSrc
  iconSrc?: string; // image icon; falls back to GLASS_ICONS cycling
  href?: string;    // destination when active card is clicked
}

interface SectorReportsSectionProps {
  slides: SectorReportSlide[];
  locale?: string;
  /** Required + translated — no English default, so a caller can't ship untranslated aria text. */
  prevAriaLabel: string;
  nextAriaLabel: string;
  readCtaLabel: string;
  eyebrow?: string;
  sectionTitle?: string;
  sectionBody?: string;
  reportTag?: string;   // category badge rendered on every card ("Sectorial"); omit to hide
  /** CTA presentation: false (default) → leading circle-dot "view" glyph; true → trailing arrow. */
  ctaArrow?: boolean;
  /** Hide the decorative curved-beam SectionLine (desktop). Default false. */
  hideCustomLine?: boolean;
}

// ── View Report icon — circle with inner dot (matches AD Chamber One portal) ──
function ViewReportIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="8" r="2.5" fill="currentColor" />
    </svg>
  );
}

// ── Component ──────────────────────────────────────────────────────────────

export default function SectorReportsSection({
  slides,
  locale = "en",
  prevAriaLabel,
  nextAriaLabel,
  readCtaLabel,
  eyebrow = "",
  sectionTitle = "",
  sectionBody = "",
  reportTag = "",
  ctaArrow = false,
  hideCustomLine = false,
}: SectorReportsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const router = useRouter();
  // Framer's animate.x operates in physical space — RTL requires inverting the offset.
  const isRTL = locale === "ar";
  const total = slides.length;

  const goTo = useCallback(
    // Clamped (not circular) — nav buttons disable at boundaries; wrap would skip the disabled UX.
    (i: number) => setActiveIndex(Math.max(0, Math.min(i, total - 1))),
    [total],
  );
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const atStart = activeIndex === 0;
  const atEnd = activeIndex === total - 1;

  const rawOffset = activeIndex * CARD_STEP;
  const cardsX = isRTL ? rawOffset - PEEK : -rawOffset + PEEK;

  // Label the region from translated copy only — never a hardcoded English fallback.
  const regionLabel = eyebrow || sectionTitle;

  // Nothing to render with no slides — mirrors TestimonialSpotlight's guard and
  // avoids the `slides[activeIndex]` dereference below throwing on an empty array.
  if (total === 0) return null;

  return (
    <section className="relative z-[20] overflow-hidden section-y-md lg:min-h-screen flex flex-col justify-center bg-bei-gradient">
      {/* Blur panel — desktop only; text column isolation */}
      <div aria-hidden="true" className="hidden lg:block blur-panel-start z-[15]" />

      {/* Screen reader live region — announces active slide on nav */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {slides[activeIndex].title}
      </div>

      {/* ── MOBILE layout (< lg): full-width header → pager row → snap-scroll strip ── */}
      <div className="lg:hidden flex flex-col gap-8">
        {/* Static section header */}
        <motion.div
          className="page-x z-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={reduced ? { duration: 0 } : transitions.modal}
        >
          <CarouselRail
            tone="light"
            eyebrow={eyebrow}
            title={sectionTitle}
            body={sectionBody}
            titleSize="md"
            counter={{ current: activeIndex + 1, total }}
            onPrev={prev}
            onNext={next}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
            prevDisabled={atStart}
            nextDisabled={atEnd}
          />
        </motion.div>

        {/* Native snap-scroll card strip */}
        <div
          className="overflow-x-auto snap-x snap-mandatory ps-4 sm:ps-6 pb-2"
          role="region"
          aria-label={regionLabel}
        >
          <div className="flex gap-4 pe-4">
            {slides.map((slide, i) => {
              const isActive = i === activeIndex;
              const iconSrc = slide.iconSrc ?? GLASS_ICONS[i % GLASS_ICONS.length];
              return (
                <motion.button
                  key={slide.id}
                  onClick={() => goTo(i)}
                  animate={{ opacity: isActive ? 1 : 0.4 }}
                  transition={reduced ? { duration: 0 } : transitions.modal}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={slide.title}
                  className="snap-center shrink-0 relative overflow-hidden rounded-feature w-64 h-80 flex flex-col p-5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  <Image
                    src="/images/home/icon-bg.png"
                    alt=""
                    fill
                    className="object-cover"
                    aria-hidden="true"
                  />
                  <div aria-hidden="true" className="card-fade-inset" />
                  {/* Category badge */}
                  {reportTag && (
                    <span className="relative z-10 text-badge text-surface/60 uppercase tracking-widest mb-2">
                      {reportTag}
                    </span>
                  )}
                  {/* Title */}
                  <p className="relative z-10 text-ui-md font-bold text-surface leading-snug">
                    {slide.title}
                  </p>
                  {/* Icon — component icon (Lucide) takes precedence over the image */}
                  <div className="relative z-10 flex-1 flex items-center justify-center text-surface">
                    {slide.icon ? (
                      <span aria-hidden="true" className="[&>svg]:w-24 [&>svg]:h-24">{slide.icon}</span>
                    ) : (
                      <Image
                        src={iconSrc}
                        alt=""
                        width={110}
                        height={110}
                        className="object-contain"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  {/* Meta + CTA */}
                  <div className="relative z-10 flex flex-col gap-3">
                    {slide.meta && (
                      <p className="text-badge text-surface/50">{slide.meta}</p>
                    )}
                    <span className="inline-flex items-center gap-2 self-start bg-foreground text-surface rounded-pill px-4 py-2.5 text-badge font-semibold">
                      {ctaArrow ? (
                        <>
                          {readCtaLabel}
                          <IconArrow direction="end" size={12} />
                        </>
                      ) : (
                        <>
                          <ViewReportIcon />
                          {readCtaLabel}
                        </>
                      )}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── DESKTOP layout (≥ lg): left column + SectionLine + spring carousel ── */}
      <div className="hidden lg:flex page-x-start items-start">
        {/* Left column: framing rail (eyebrow + title + body + nav). No slide content here. */}
        <motion.div
          className="w-90 shrink-0 z-20"
          initial={{ opacity: 0, x: reduced ? 0 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={reduced ? { duration: 0 } : transitions.slideIn}
        >
          <CarouselRail
            tone="light"
            eyebrow={eyebrow}
            title={sectionTitle}
            body={sectionBody}
            titleSize="md"
            counter={{ current: activeIndex + 1, total }}
            onPrev={prev}
            onNext={next}
            prevAriaLabel={prevAriaLabel}
            nextAriaLabel={nextAriaLabel}
            prevDisabled={atStart}
            nextDisabled={atEnd}
          />
        </motion.div>

        {/* Curved-top vertical beam separator */}
        {!hideCustomLine && <SectionLine reduced={reduced} />}

        {/* Card carousel */}
        <motion.div
          className="flex-1 min-w-0 z-10 self-start"
          initial={{ opacity: 0, x: reduced ? 0 : 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={reduced ? { duration: 0 } : { ...transitions.slideIn, delay: 0.2 }}
          role="region"
          aria-label={regionLabel}
        >
          <motion.div
            className="flex gap-6 z-20"
            animate={{ x: reduced ? 0 : cardsX }}
            transition={reduced ? { duration: 0 } : spring}
          >
            {slides.map((slide, i) => {
              const offset = i - activeIndex;
              const isActive = offset === 0;
              const opacity =
                isActive ? 1
                : offset === 1 ? 0.55
                : offset === 2 ? 0.35
                : offset === -1 ? 0.12
                : offset > 2 ? 0.2
                : 0;
              const blur = offset < 0 ? 'blur(4px)' : 'blur(0px)';
              const iconSrc = slide.iconSrc ?? GLASS_ICONS[i % GLASS_ICONS.length];

              return (
                <motion.button
                  key={slide.id}
                  onClick={() => { if (!isActive) { goTo(i); return; } if (slide.href) router.push(slide.href); }}
                  animate={{ opacity, filter: reduced ? 'blur(0px)' : blur }}
                  transition={reduced ? { duration: 0 } : transitions.modal}
                  aria-current={isActive ? "true" : undefined}
                  aria-hidden={opacity === 0 ? "true" : undefined}
                  aria-label={isActive && slide.href ? `${readCtaLabel}: ${slide.title}` : slide.title}
                  className={`group relative overflow-hidden rounded-feature w-110 h-110 shrink-0 flex flex-col p-6 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 z-20 ${isActive && slide.href ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <Image
                    src="/images/home/icon-bg.png"
                    alt=""
                    fill
                    className="object-cover"
                    aria-hidden="true"
                  />
                  <div aria-hidden="true" className="card-fade-inset" />

                  {/* Category badge — "Sectorial" */}
                  {reportTag && (
                    <span className="relative z-10 text-badge text-surface/60 uppercase tracking-widest mb-2">
                      {reportTag}
                    </span>
                  )}

                  {/* Report title — bold, sentence case */}
                  <p className="relative z-10 text-heading-1 font-bold text-surface leading-snug">
                    {slide.title}
                  </p>

                  {/* Icon — component icon (Lucide) takes precedence over the image */}
                  <div className="relative z-10 flex-1 flex items-center justify-center text-surface">
                    {slide.icon ? (
                      <span aria-hidden="true" className="[&>svg]:w-40 [&>svg]:h-40">{slide.icon}</span>
                    ) : (
                      <Image
                        src={iconSrc}
                        alt=""
                        width={200}
                        height={200}
                        className="object-contain"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Bottom: metadata + View Report — CTA only shown for active card */}
                  <div className="relative z-10 flex flex-col gap-3">
                    {slide.meta && (
                      <p className="text-badge text-surface/50">{slide.meta}</p>
                    )}
                    {isActive && (
                      // Decorative pill — parent motion.button owns the interaction; <button> inside <button> is invalid HTML
                      <span aria-hidden="true" className="inline-flex items-center gap-2 self-start rounded-pill bg-foreground text-surface px-5 py-2 text-body-sm font-medium">
                        {ctaArrow ? (
                          <>
                            {readCtaLabel}
                            <IconArrow direction="end" size={14} />
                          </>
                        ) : (
                          <>
                            <ViewReportIcon />
                            {readCtaLabel}
                          </>
                        )}
                      </span>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
