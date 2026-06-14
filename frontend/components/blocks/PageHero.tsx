'use client';

import { Fragment, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import ImagePlaceholder from "../ImagePlaceholder";
import Button from "../Button";
import TextLink from "../TextLink";
import Breadcrumb from "../Breadcrumb";
import CrosshairMotif from "../primitives/CrosshairMotif";
import { EASING, transitions } from '@/lib/motion';

type HeroSize = "md" | "full";

const SIZE_CLASSES: Record<HeroSize, string> = {
  md: "min-h-[60vh]",
  full: "min-h-screen",
};

// ── Variants — module-level so references are stable across renders ────────

// Background: Ken Burns depth zoom
const mediaV = {
  hidden: { scale: 1.08 },
  visible: {
    scale: 1,
    transition: { type: 'tween' as const, ease: EASING.smooth, duration: 2.2 },
  },
};

// Content block: 3-D perspective tilt entrance
const blockV = {
  hidden: { opacity: 0, y: 60, rotateX: 14 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: 'tween' as const, ease: EASING.smooth, duration: 0.95, delay: 0.1 },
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
   * Glass-panel variant (affiliate heroes): renders eyebrow + title + CTA inside
   * a centered glassmorphic card topped by a logo, instead of the standard
   * bottom-left content. Shares the same full-bleed image + Ken Burns + crosshair
   * scaffolding. Pair with `size="full"`. Only a single primary `cta` is used.
   */
  panel?: { logoSrc: string; logoAlt: string; logoWidth?: number; logoHeight?: number };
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
}: PageHeroProps) {
  const reduced = useReducedMotion();
  const isPanel = !!panel;
  const hasCrosshair = showCrosshair ?? !!videoSrc;

  const noMotion = { hidden: {}, visible: {} };

  return (
    <section
      className={`relative ${SIZE_CLASSES[size]} flex overflow-hidden ${
        isPanel ? 'flex-col justify-center' : 'items-end pb-16'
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
        ) : (
          <ImagePlaceholder className="h-full w-full" label={imageLabel} />
        )}
      </motion.div>

      {/* ── Gradient vignette (standard only; the glass panel carries its own contrast) ── */}
      {dark && !isPanel && (
        <div className="absolute inset-x-0 bottom-0 h-[60%] bg-linear-to-t from-scrim-40 to-transparent pointer-events-none z-10" />
      )}

      {hasCrosshair && <CrosshairMotif locale={locale} showVertical={isPanel || crosshairVertical} />}

      {/* ── Content — 3-D perspective entrance ────────────── */}
      {/* Outer div supplies the perspective frustum; child rotates inside it */}
      {panel ? (
        /* Glass-panel variant — logo + eyebrow + title + CTA inside a glass card */
        <div className="relative z-20 page-x" style={{ perspective: '1000px' }}>
          <motion.div
            variants={reduced ? noMotion : blockV}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            style={{ transformOrigin: '50% 100%' }}
            className="flex flex-col justify-between backdrop-blur-heavy bg-glass-35 rounded-card p-8 w-full max-w-md min-h-[560px] shrink-0"
          >
            <div>
              <Image
                src={panel.logoSrc}
                alt={panel.logoAlt}
                width={panel.logoWidth ?? 160}
                height={panel.logoHeight ?? 160}
                loading="eager"
                className="h-40 w-auto"
              />
            </div>
            <div className="flex flex-col gap-6">
              {eyebrow && (
                <p className="text-body-lg font-light text-foreground-muted">{eyebrow}</p>
              )}
              <h1 className="text-display-0">{title}</h1>
              {cta && (
                <Button variant="outline-dark" size="lg" className="self-start" href={cta.href}>
                  {cta.label}
                </Button>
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

          {eyebrow && (
            <p className="text-body-md font-light text-surface/60 mb-4">{eyebrow}</p>
          )}

          {/* Title — stagger via variant propagation through titleV → wordV */}
          <motion.h1
            variants={reduced ? noMotion : titleV}
            className="text-display-1 text-surface mb-6"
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
              className="mt-8 w-full"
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
