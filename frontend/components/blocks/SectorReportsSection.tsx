"use client";

import { useState, useCallback, useRef, useEffect, useMemo, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { transitions, spring } from "@/lib/motion";
import CarouselRail from "@/components/primitives/CarouselRail";
import MobileScrollStrip from "@/components/primitives/MobileScrollStrip";
import ReportCard from "@/components/ReportCard";

// ── Card dimensions — CARD_W must stay in sync with w-110 (440px); CARD_GAP with gap-6 (24px)
const CARD_W = 440;
const CARD_GAP = 24;
const CARD_STEP = CARD_W + CARD_GAP;

// Flat card colours — cycling per slide index (matches v6 reference)
const CARD_COLORS = [
  { bg: "#0a1628", isLight: false },
  { bg: "#1b4d7a", isLight: false },
  { bg: "#2979ff", isLight: false },
  { bg: "#d0e4ff", isLight: true  },
] as const;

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
  /** Render the per-card "View Report" pill. Default true; set false for the editorial home card. */
  showCardCta?: boolean;
  /** Hide the decorative curved-beam SectionLine (desktop). Default false. */
  hideCustomLine?: boolean;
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
  showCardCta = true,
  hideCustomLine = false,
}: SectorReportsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerW, setContainerW] = useState(0);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const router = useRouter();
  // Framer's animate.x operates in physical space — RTL requires inverting the offset.
  const isRTL = locale === "ar";
  const total = slides.length;

  // Measure the cards container so the active card lands at 50% of its width.
  // Mask fade zone is 150px — PEEK is clamped above 160px so the card's left edge clears it.
  useEffect(() => {
    const el = cardsContainerRef.current;
    if (!el) return;
    const update = () => setContainerW(el.offsetWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const PEEK = useMemo(
    () => (containerW > 0 ? Math.max(160, Math.round((containerW - CARD_W) / 2)) : 250),
    [containerW],
  );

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
      {/* Frosted-glass grain — procedural fractal-noise texture over the mesh gradient,
          breaking up colour banding. Sits on the surface, beneath all content layers. */}
      <div aria-hidden="true" className="bg-frost-noise pointer-events-none absolute inset-0 z-0" />

      {/* Blur panel — desktop only; radial dark glow + blur isolates the text column */}
      <div aria-hidden="true" className="hidden lg:block blur-panel-start z-[15]" />

      {/* Screen reader live region — announces active slide on nav */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {slides[activeIndex].title}
      </div>

      {/* ── MOBILE layout (< lg): header + MobileScrollStrip ── */}
      <div className="lg:hidden flex flex-col gap-8">
        <div className="page-x z-20">
          {eyebrow && (
            <p className="text-badge uppercase tracking-widest font-medium text-surface/60 mb-2">{eyebrow}</p>
          )}
          {sectionTitle && (
            <h2 className="text-display-0 font-medium text-surface">{sectionTitle}</h2>
          )}
        </div>

        <MobileScrollStrip
          ariaLabel={regionLabel}
          prevAriaLabel={prevAriaLabel}
          nextAriaLabel={nextAriaLabel}
          navVariant="ghost-dark"
        >
          {slides.map((slide, i) => {
            const iconSrc = slide.iconSrc ?? GLASS_ICONS[i % GLASS_ICONS.length];
            return (
              <div
                key={slide.id}
                className="snap-start shrink-0 w-64 h-80 relative overflow-hidden rounded-card"
              >
                <ReportCard
                  size="sm"
                  showCta={showCardCta}
                  title={slide.title}
                  body={slide.body}
                  meta={slide.meta}
                  reportTag={reportTag}
                  icon={slide.icon}
                  iconSrc={iconSrc}
                  readCtaLabel={readCtaLabel}
                  ctaArrow={ctaArrow}
                />
              </div>
            );
          })}
        </MobileScrollStrip>
      </div>

      {/* ── DESKTOP layout (≥ lg): left column + SectionLine + spring carousel ── */}
      <div className="hidden lg:flex page-x-start items-start">
        {/* Left column: framing rail (eyebrow + title + body + nav). No slide content here. */}
        <motion.div
          className="w-[520px] shrink-0 z-20"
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
            titleSize="xl"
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

        {/* Card carousel — overflow-hidden + mask create the left-edge fade as cards slide under */}
        <motion.div
          ref={cardsContainerRef}
          className="flex-1 min-w-0 z-10 self-start overflow-hidden"
          initial={{ opacity: 0, x: reduced ? 0 : 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={reduced ? { duration: 0 } : { ...transitions.slideIn, delay: 0.2 }}
          role="region"
          aria-label={regionLabel}
          style={{
            maskImage: isRTL
              ? "linear-gradient(to left, transparent 0px, black 150px)"
              : "linear-gradient(to right, transparent 0px, black 150px)",
            WebkitMaskImage: isRTL
              ? "linear-gradient(to left, transparent 0px, black 150px)"
              : "linear-gradient(to right, transparent 0px, black 150px)",
          }}
        >
          <motion.div
            className="flex gap-6 z-20"
            animate={{ x: reduced ? 0 : cardsX }}
            transition={reduced ? { duration: 0 } : spring}
          >
            {slides.map((slide, i) => {
              const offset = i - activeIndex;
              const isActive = offset === 0;
              const iconSrc = slide.iconSrc ?? GLASS_ICONS[i % GLASS_ICONS.length];
              const color = CARD_COLORS[i % CARD_COLORS.length];

              return (
                <motion.button
                  key={slide.id}
                  onClick={() => { if (!isActive) { goTo(i); return; } if (slide.href) router.push(slide.href); }}
                  aria-current={isActive ? "true" : undefined}
                  aria-hidden={offset < -1 ? "true" : undefined}
                  aria-label={isActive && slide.href ? `${readCtaLabel}: ${slide.title}` : slide.title}
                  style={{ backgroundColor: color.bg }}
                  className={`group relative overflow-hidden rounded-feature w-110 h-[520px] shrink-0 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 z-20 ${isActive && slide.href ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <ReportCard
                    size="lg"
                    showCta={showCardCta && isActive}
                    title={slide.title}
                    body={slide.body}
                    meta={slide.meta}
                    reportTag={reportTag}
                    icon={slide.icon}
                    iconSrc={iconSrc}
                    readCtaLabel={readCtaLabel}
                    ctaArrow={ctaArrow}
                    isLight={color.isLight}
                    counter={{ current: i + 1, total }}
                  />
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
