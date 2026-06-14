'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import SectionHeader from '../SectionHeader';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

const LG_COLS = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' } as const;

export interface FeatureItem {
  title: string;
  body: string;
  /** Small label above the title; ignored when `numbered` is set. */
  eyebrow?: string;
  /** A single brand-tinted icon above the title; ignored when `numbered` is set. */
  icon?: ReactNode;
}

interface FeatureGridProps {
  header?: { eyebrow?: string; title: string; body?: string };
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
  /** Render a large ordinal (01, 02…) instead of an eyebrow — for sequenced/"how it works" content. */
  numbered?: boolean;
  /** Anchor target for in-page sub-nav. */
  id?: string;
  className?: string;
}

/**
 * Restrained, icon-free grid of titled cards. Each item is an optional ordinal
 * or eyebrow + title + body. Covers feature/benefit grids and no-image numbered
 * step flows (where ProcessStepsSection — which requires per-step images — does
 * not fit). Token-only, RTL-safe, staggered scroll reveal.
 */
export default function FeatureGrid({
  header,
  items,
  columns = 3,
  numbered = false,
  id,
  className = '',
}: FeatureGridProps) {
  const reduced = useReducedMotion();

  return (
    <section id={id} className={`page-x section-y-md ${className}`.trim()}>
      {header && <SectionHeader {...header} className="mb-12" />}
      <motion.div
        className={`grid grid-cols-1 sm:grid-cols-2 ${LG_COLS[columns]} gap-6`}
        variants={listV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {items.map((item, i) => (
          <motion.div
            key={i}
            variants={reduced ? {} : itemV}
            className="flex flex-col rounded-card bg-surface shadow-card p-8 transition-shadow hover:shadow-card-hover"
          >
            {numbered ? (
              <p className="text-display-2 font-light text-brand leading-none mb-6">
                {String(i + 1).padStart(2, '0')}
              </p>
            ) : (
              <>
                {item.icon && <div className="text-brand mb-4">{item.icon}</div>}
                {item.eyebrow && <p className="text-ui-md text-foreground-subtle mb-2">{item.eyebrow}</p>}
              </>
            )}
            <h3 className="text-heading-1 font-medium text-foreground mb-4">{item.title}</h3>
            <p className="text-body-sm text-foreground-muted">{item.body}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
