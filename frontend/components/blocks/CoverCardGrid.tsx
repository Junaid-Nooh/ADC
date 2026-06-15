'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import Button from '@/components/Button';
import IconArrow from '@/components/IconArrow';
import SectionHeader from '../SectionHeader';
import CoverCard from './CoverCard';
import type { CoverCardItem } from './CoverCard';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface CoverCardGridProps {
  /** Rendered as a sticky left rail beside the grid. Omit → grid spans full width. */
  header?: { eyebrow?: string; title: string; body?: string; cta?: { label: string; href: string } };
  items: CoverCardItem[];
  /** Localized read-link label. */
  readLinkLabel: string;
  /** Column density. Default `three-up` (covers read well denser than broadsheet cards). */
  layout?: 'two-up' | 'three-up';
  /** Render only the cover grid (no `<section>`, no rail header) — for embedding
   *  inside a caller-owned layout (e.g. `FilteredListing`). */
  bare?: boolean;
  className?: string;
}

/**
 * The cover listing grid — a flow of portrait `CoverCard`s for publications and
 * reports. Sibling of `EditorialCardGrid` (broadsheet) and `MasonryCardGrid`
 * (opportunity) — covers, not landscape cards. Optional sticky rail header,
 * stagger reveal that resolves and rests, reduced-motion guarded. Token-only,
 * RTL-safe; `CoverCard` stays server-renderable (the grid owns the motion).
 */
export default function CoverCardGrid({
  header,
  items,
  readLinkLabel,
  layout = 'three-up',
  bare = false,
  className = '',
}: CoverCardGridProps) {
  const reduced = useReducedMotion();
  const cols =
    layout === 'two-up'
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-2 lg:grid-cols-3';

  const grid = (
    <motion.div
      className={`grid ${cols} gap-x-6 gap-y-10`}
      variants={listV}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {items.map((item) => (
        <motion.div key={item.id} variants={reduced ? {} : itemV}>
          <CoverCard item={item} readLinkLabel={readLinkLabel} />
        </motion.div>
      ))}
    </motion.div>
  );

  if (bare) return grid;

  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {header ? (
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeader size="xl" eyebrow={header.eyebrow} title={header.title} body={header.body} />
            {header.cta && (
              <Button variant="outline-dark" size="sm" href={header.cta.href} className="self-start">
                {header.cta.label}
                <IconArrow direction="end" size={12} />
              </Button>
            )}
          </div>
          <div className="lg:col-span-8">{grid}</div>
        </div>
      ) : (
        grid
      )}
    </section>
  );
}
