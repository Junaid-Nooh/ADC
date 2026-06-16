'use client';

import { Fragment, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import ImagePlaceholder from "../ImagePlaceholder";
import Button from "../Button";
import TextLink from "../TextLink";
import Breadcrumb from "../Breadcrumb";
import CrosshairMotif from "../primitives/CrosshairMotif";
import { transitions } from '@/lib/motion';

type HeroSize = "md" | "lg" | "full";

const SIZE_CLASSES: Record<HeroSize, string> = {
  md: "min-h-[70vh]",
  lg: "min-h-[80vh]",
  full: "min-h-screen",
};

// ── Variants — module-level so references are stable across renders ────────

// Background: Ken Burns depth zoom
const mediaV = {
  hidden: { scale: 1.08 },
  visible: {
    scale: 1,
    transition: transitions.kenBurns,
  },
};

// Content block: 3-D perspective tilt entrance
const blockV = {
  hidden: { opacity: 0, y: 60, rotateX: 14 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { ...transitions.tilt, delay: 0.1 },
  },
};

// Title h1: orchestrates word stagger (children inherit "hidden"/"visible")
const titleV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.28 } },
};

// Each word span
const wordV = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
};

// Body paragraph (relative to when parent block becomes "visible")
const bodyV = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { ...transitions.modal, delay: 0.55 } },
};

// CTA row
const ctaV = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { ...transitions.base, delay: 0.72 } },
};

// Search bar slot (rendered after CTAs)
const searchBarV = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { ...transitions.base, delay: 0.85 } },
};

const VIEWPORT = { once: true, amount: 0.01 as const };

// ── Component ──────────────────────────────────────────────────────────────

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { label: string; href?: string };
  secondaryCta?: { label: string; href?: string };
  size?: HeroSize;
  imageLabel?: string;
  breadcrumb?: { label: string; href?: string }[];
  breadcrumbNavAriaLabel?: string;
  dark?: boolean;
  videoSrc?: string;
  imageSrc?: string;
  locale?: string;
  showCrosshair?: boolean;
  /**
   * Render the crosshair's vertical track + animated beam as well as the
   * horizontal one. Off by default for standard heroes (which sit above a page
   * that may carry the global vertical line). Turn on for template heroes that
   * own the full star-motif crosshair (e.g. the Grow hubs).
   */
  crosshairVertical?: boolean;
  searchBar?: ReactNode;
  /**
   * Glass-panel variant: renders a frosted glass card holding (optional logo →)
   * eyebrow → title → (divider + `body`) → CTA(s), instead of the standard
   * bottom-left content. Shares the same full-bleed image + Ken Burns + crosshair
   * scaffolding.
   *
   * - Affiliate heroes pass `logoSrc`/`logoAlt` + `size="full"` (centered 560px card).
   * - Editorial lead-heroes omit the logo and pass `size="md"` + `body` (the card
   *   is content-height and offset to clear the fixed navbar).
   *
   * The logo is optional; when absent the card opens at the eyebrow. `body` and
   * `secondaryCta` render inside the card when provided.
   */
  panel?: { logoSrc?: string; logoAlt?: string; logoWidth?: number; logoHeight?: number };
  /** Side the glass panel sits on (logical — flips in RTL). Default `start`. */
  panelSide?: 'start' | 'end';
  /**
   * Resilience treatment for panel heroes that sit over an UNPREDICTABLE photo
   * (e.g. an editorial lead whose image may be low-res, busy, or missing):
   * a subtle dark scrim mutes the image, the glass card uses a stronger frost
   * (`bg-glass-72`) so dark panel text stays legible over any background, and a
   * branded gradient stands in when no image is supplied. Off for affiliate
   * heroes (curated bright imagery → keep the lighter `bg-glass-35`).
   */
  panelScrim?: boolean;
}

export default function PageHero({
  eyebrow,
  title,
  body,
  cta,
  secondaryCta,
  size = "md",
  imageLabel = "Hero Image",
  breadcrumb,
  breadcrumbNavAriaLabel,
  dark = true,
  videoSrc,
  imageSrc,
  locale = "en",
  showCrosshair,
  crosshairVertical = false,
  searchBar,
  panel,
  panelSide = 'start',
  panelScrim = false,
}: PageHeroProps) {
  const reduced = useReducedMotion();
  const isPanel = !!panel;
  const isFull = size === 'full';
  // Standard md heroes suppress the crosshair/lines — not the eyebrow or body.
  const isStandardMd = !isPanel && size === 'md';
  // Full heroes always carry the complete star-motif crosshair — vertical +
  // horizontal tracks, animated beams and the star — so the pattern reads
  // consistently wherever a full hero is used. Standard heroes keep the opt-in.
  const hasCrosshair = isStandardMd ? false : (showCrosshair ?? (isFull || !!videoSrc));
  const showVerticalLine = isPanel || crosshairVertical || isFull;
  const showEyebrow = !!eyebrow;

  const noMotion = { hidden: {}, visible: {} };

  return (
    <section
      className={`relative ${SIZE_CLASSES[size]} flex overflow-hidden ${
        isPanel
          ? size === 'full'
            ? 'flex-col justify-center'
            : 'flex-col justify-end pb-16' // editorial lead: anchor panel to the bottom so it sits just above the next section (no tall dead-space gap)
          : 'items-end pb-16'
      }`}
    >
      {/* ── Background media — Ken Burns zoom ─────────────── */}
      <motion.div
        className="absolute inset-0"
        variants={reduced ? noMotion : mediaV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {videoSrc ? (
          <video
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
            aria-hidden="true"
            controls={false}
          />
        ) : imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            fill
            priority
            className="object-cover object-center"
            aria-hidden="true"
            sizes="100vw"
          />
        ) : isPanel ? (
          /* Branded fallback — image-less panel heroes still read as intentional */
          <div className="h-full w-full bg-linear-to-br from-brand to-brand-deep" aria-hidden="true" />
        ) : (
          <ImagePlaceholder className="h-full w-full" label={imageLabel} />
        )}
      </motion.div>

      {/* Resilience scrim — mutes a busy/low-res featured photo behind the panel */}
      {isPanel && panelScrim && (
        <div className="absolute inset-0 bg-scrim-20 pointer-events-none z-10" aria-hidden="true" />
      )}

      {/* ── Diagonal scrim (standard only; the glass panel carries its own contrast) ──
          Anchored to the bottom-start corner where the hero copy sits (bottom-left in
          EN, bottom-right in AR), fading diagonally up toward the opposite corner so the
          title/body stay legible over any image. rtl: flips the gradient direction. */}
      {dark && !isPanel && (
        <div
          className="absolute inset-0 bg-linear-to-tr from-scrim-80 via-scrim-30 via-50% to-transparent rtl:bg-linear-to-tl pointer-events-none z-10"
          aria-hidden="true"
        />
      )}

      {hasCrosshair && (
        <div className="hidden md:block">
          <CrosshairMotif locale={locale} showVertical={showVerticalLine} />
        </div>
      )}

      {/* ── Content — 3-D perspective entrance ────────────── */}
      {/* Outer div supplies the perspective frustum; child rotates inside it */}
      {panel ? (
        /* Glass-panel variant — (logo →) eyebrow → title → (divider + body) → CTA(s) */
        <div
          className={`relative z-20 page-x ${panelSide === 'end' ? 'flex justify-end' : ''}`}
          style={{ perspective: '1000px' }}
        >
          <motion.div
            variants={reduced ? noMotion : blockV}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            style={{ transformOrigin: '50% 100%' }}
            className={`flex flex-col backdrop-blur-heavy rounded-card p-8 w-full max-w-md shrink-0 ${
              panelScrim ? 'bg-glass-72' : 'bg-glass-35'
            } ${size === 'full' ? 'min-h-[560px] justify-between' : 'gap-8'}`}
          >
            {panel.logoSrc && (
              <div>
                <Image
                  src={panel.logoSrc}
                  alt={panel.logoAlt ?? ''}
                  width={panel.logoWidth ?? 160}
                  height={panel.logoHeight ?? 160}
                  loading="eager"
                  className="h-40 w-auto"
                />
              </div>
            )}
            <div className="flex flex-col gap-6">
              {eyebrow && (
                <p className="text-body-lg font-light text-foreground-muted">{eyebrow}</p>
              )}
              <h1 className="text-display-0">{title}</h1>
              {body && (
                <div className="flex flex-col gap-6">
                  <span className="block h-px w-full bg-foreground/15" aria-hidden="true" />
                  <p className="text-body-md font-light text-foreground-muted">{body}</p>
                </div>
              )}
              {(cta || secondaryCta) && (
                <div className="flex items-center gap-4 flex-wrap">
                  {cta && (
                    <Button variant="outline-dark" size="lg" className="self-start" href={cta.href}>
                      {cta.label}
                    </Button>
                  )}
                  {secondaryCta && (
                    <TextLink href={secondaryCta.href} size="lg" direction="end">
                      {secondaryCta.label}
                    </TextLink>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      ) : (
      <div className="relative z-30 page-x max-w-220" style={{ perspective: '1000px' }}>
        <motion.div
          variants={reduced ? noMotion : blockV}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          style={{ transformOrigin: '50% 100%' }}
        >
          {breadcrumb && breadcrumb.length > 0 && (
            <div className="mb-6">
              <Breadcrumb
                items={breadcrumb}
                navAriaLabel={breadcrumbNavAriaLabel}
                light
              />
            </div>
          )}

          {showEyebrow && (
            <p className="text-body-md font-light text-surface/60 mb-4">{eyebrow}</p>
          )}

          {/* Title — stagger via variant propagation through titleV → wordV.
              Full-bleed heroes (size="full") get the jumbo display scale; standard
              md heroes keep display-1 so the title stays proportional to the panel. */}
          <motion.h1
            variants={reduced ? noMotion : titleV}
            className={`${isFull ? 'text-display-0 lg:text-display-jumbo' : 'text-display-1'} text-surface mb-6`}
          >
            {title.split(' ').map((word, i) => (
              <Fragment key={i}>
                <motion.span
                  variants={reduced ? noMotion : wordV}
                  className="inline-block"
                >
                  {word}
                </motion.span>
                {' '}
              </Fragment>
            ))}
          </motion.h1>

          {body && (
            <motion.p
              variants={reduced ? noMotion : bodyV}
              className="text-body-lg font-light text-surface/70 mb-8"
            >
              {body}
            </motion.p>
          )}

          {(cta || secondaryCta) && (
            <motion.div
              variants={reduced ? noMotion : ctaV}
              className="flex items-center gap-4 flex-wrap"
            >
              {cta && (
                <Button
                  variant={dark ? 'outline-light' : 'outline-dark'}
                  size="lg"
                  href={cta.href}
                  className="self-start"
                >
                  {cta.label}
                </Button>
              )}
              {secondaryCta && (
                <TextLink
                  href={secondaryCta.href}
                  size="lg"
                  direction="end"
                  tone={dark ? 'light' : 'default'}
                >
                  {secondaryCta.label}
                </TextLink>
              )}
            </motion.div>
          )}

          {searchBar && (
            <motion.div
              variants={reduced ? noMotion : searchBarV}
              className="mt-12 w-full"
            >
              {searchBar}
            </motion.div>
          )}
        </motion.div>
      </div>
      )}
    </section>
  );
}
