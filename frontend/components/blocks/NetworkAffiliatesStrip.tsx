'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { transitions, BEAM_DURATION } from '@/lib/motion';
import Image from 'next/image';
import Link from 'next/link';
import MotionBeam from '@/components/primitives/MotionBeam';
import CrosshairDot from '@/components/primitives/CrosshairDot';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

export interface NetworkAffiliateItem {
  /** Unique key — used as React key and for stable identity */
  key: string;
  href: string;
  name: string;
  desc?: string;
  /** If provided, renders a logo image instead of the text fallback */
  logoSrc?: string;
  /** Alt text for the logo. Defaults to `name`. */
  logoAlt?: string;
  logoWidth?: number;
  logoHeight?: number;
}

interface NetworkAffiliatesStripProps {
  eyebrow: string;
  title: string;
  /** Exactly 4 items — fills the centre 4 columns of the lg 6-col grid */
  items: [NetworkAffiliateItem, NetworkAffiliateItem, NetworkAffiliateItem, NetworkAffiliateItem];
}

// Border classes encode the responsive grid:
//   mobile  (2-col): items in rows [0,1] / [2,3]
//   sm      (4-col): all items in one row
//   lg      (6-col): items are the centre 4; spacer cells handle outer borders
const ITEM_BORDERS = [
  'border-e border-b sm:border-b-0 lg:border-b',
  'sm:border-e border-b sm:border-b-0 lg:border-b',
  'border-e lg:border-b',
  'lg:border-e lg:border-b',
] as const;

const CORNER_CLASSES = [
  'top-0 start-0 ltr:-translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2',
  'top-0 end-0 ltr:translate-x-1/2 rtl:-translate-x-1/2 -translate-y-1/2',
  'bottom-0 start-0 ltr:-translate-x-1/2 rtl:translate-x-1/2 translate-y-1/2',
  'bottom-0 end-0 ltr:translate-x-1/2 rtl:-translate-x-1/2 translate-y-1/2',
] as const;

function Corners() {
  return (
    <>
      {CORNER_CLASSES.map((cls) => (
        <CrosshairDot key={cls} className={cls} />
      ))}
    </>
  );
}

export default function NetworkAffiliatesStrip({
  eyebrow,
  title,
  items,
}: NetworkAffiliatesStripProps) {
  const reduced = useReducedMotion();
  return (
    <section className="relative z-[20] bg-surface page-x section-y-md" aria-labelledby="affiliates-strip-heading">
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={reduced ? { duration: 0 } : transitions.modal}
        viewport={VIEWPORT}
      >
        {eyebrow && (
          <p className="text-badge uppercase tracking-widest font-medium text-foreground-muted mb-3">{eyebrow}</p>
        )}
        <h2 id="affiliates-strip-heading" className="text-display-0 font-medium text-foreground">
          {title}
        </h2>
      </motion.div>

      {/*
        Desktop grid: 6 cols × 3 rows
          cols: [spacer-L] [item 0] [item 1] [item 2] [item 3] [spacer-R]
          rows: [96px top] [160px content] [96px bottom]
        sm (≥640px): 4 cols — all 4 items in one row, no spacers
        mobile:      2 cols — items in two rows
      */}
      <motion.div
        className="relative overflow-hidden grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 lg:grid-rows-[96px_160px_96px] h-100"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={reduced ? { duration: 0 } : { ...transitions.modal, delay: 0.1 }}
        viewport={VIEWPORT}
      >

        {/* Gradient masks — grid lines dissolve into background at top/bottom (lg only) */}
        <div className="absolute inset-x-0 top-0 h-24 pointer-events-none z-30 hidden lg:block bg-gradient-to-b from-surface to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none z-30 hidden lg:block bg-gradient-to-t from-surface to-transparent" />

        {/* Scan beams on row-divider lines — top-24 = 96px, top-64 = 256px (96+160) */}
        <div className="absolute inset-x-0 top-24 h-0.5 overflow-hidden pointer-events-none z-10 hidden lg:block">
          <MotionBeam
            axis="x"
            from={-80}
            to="calc(100% + 80px)"
            duration={BEAM_DURATION.section}
            className="top-0 start-0 w-24 h-0.5 bg-beam-h shadow-brand-glow"
          />
        </div>
        <div className="absolute inset-x-0 top-64 h-0.5 overflow-hidden pointer-events-none z-10 hidden lg:block">
          <MotionBeam
            axis="x"
            from={-80}
            to="calc(100% + 80px)"
            duration={BEAM_DURATION.section}
            delay={2.5}
            className="top-0 start-0 w-24 h-0.5 bg-beam-h shadow-brand-glow"
          />
        </div>

        {/* Top spacer row — 6 cells, border grid (lg only) */}
        {([0, 1, 2, 3, 4, 5] as const).map((i) => (
          <div
            key={`top-${i}`}
            className={`relative hidden lg:block border-b border-divider${i < 5 ? ' border-e' : ''}`}
          >
            <Corners />
          </div>
        ))}

        {/* Left spacer cell */}
        <div className="relative hidden lg:block border-e border-b border-divider">
          <Corners />
        </div>

        {/* Affiliate items */}
        {items.map((item, idx) => (
          <Link
            key={item.key}
            href={item.href}
            className={`relative flex items-center justify-center min-h-30 lg:h-full border-divider hover:bg-scrim-5 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset ${ITEM_BORDERS[idx]}`}
          >
            <Corners />
            {item.logoSrc ? (
              <Image
                src={item.logoSrc}
                alt={item.logoAlt ?? item.name}
                width={item.logoWidth ?? 220}
                height={item.logoHeight ?? 70}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <div className="text-center px-5">
                <p className="text-body-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                  {item.name}
                </p>
                {item.desc && (
                  <p className="text-badge text-foreground-subtle mt-1">{item.desc}</p>
                )}
              </div>
            )}
          </Link>
        ))}

        {/* Right spacer cell */}
        <div className="relative hidden lg:block border-b border-divider">
          <Corners />
        </div>

        {/* Bottom spacer row — 6 cells (lg only) */}
        {([0, 1, 2, 3, 4, 5] as const).map((i) => (
          <div
            key={`bot-${i}`}
            className={`h-75 relative hidden lg:block${i < 5 ? ' border-e border-divider' : ''}`}
          >
            <Corners />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
