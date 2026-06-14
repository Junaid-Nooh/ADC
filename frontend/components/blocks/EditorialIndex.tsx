'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import SectionHeader from '../SectionHeader';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const rowV = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface EditorialIndexItem {
  title: string;
  body: string;
  /** A single brand-tinted icon paired with the ordinal. */
  icon?: ReactNode;
}

interface EditorialIndexProps {
  header?: { eyebrow?: string; title: string; body?: string };
  items: EditorialIndexItem[];
  /** Render a large faint ordinal (01, 02…) per row. Default true. */
  numbered?: boolean;
  className?: string;
}

/**
 * Editorial index — full-width rows separated by hairline rules, the anti-SaaS
 * alternative to a grid of equal bordered boxes. Each row pairs an oversized
 * faint ordinal + a single brand-tinted icon with a display-scale title and a
 * body column. Borderless by design — the only lines are the internal row rules
 * (rules between rows are allowed; card edges are not). Token-only, RTL-safe
 * (logical props), staggered scroll reveal, reduced-motion guarded.
 */
export default function EditorialIndex({
  header,
  items,
  numbered = true,
  className = '',
}: EditorialIndexProps) {
  const reduced = useReducedMotion();

  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {header && <SectionHeader {...header} className="mb-12" />}
      <motion.ol
        className="border-t border-divider"
        variants={listV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {items.map((item, i) => (
          <motion.li
            key={i}
            variants={reduced ? {} : rowV}
            className="grid grid-cols-1 gap-x-10 gap-y-4 border-b border-divider py-10 lg:grid-cols-[7rem_1fr_1.4fr] lg:items-start"
          >
            <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-5">
              {numbered && (
                <span className="text-display-0 font-light leading-none text-foreground/15">
                  {String(i + 1).padStart(2, '0')}
                </span>
              )}
              {item.icon && <span className="text-brand">{item.icon}</span>}
            </div>
            <h3 className="text-display-3 font-medium text-foreground">{item.title}</h3>
            <p className="text-body-md text-foreground-muted">{item.body}</p>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
