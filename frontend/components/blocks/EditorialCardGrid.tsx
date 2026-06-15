'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import Button from '@/components/Button';
import IconArrow from '@/components/IconArrow';
import SectionHeader from '../SectionHeader';
import EditorialCard from './EditorialCard';
import type { EditorialCardItem } from './EditorialCard';
import type { EditorialCardFields } from '@/lib/editorial-variants';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface EditorialCardGridProps {
  /** Rendered as a sticky left rail beside the grid. Omit → grid spans full width. */
  header?: { eyebrow?: string; title: string; body?: string; cta?: { label: string; href: string } };
  items: EditorialCardItem[];
  /** Which card metadata renders (from the variant). */
  fields: EditorialCardFields;
  /** Localized "by" label. */
  authorLabel: string;
  /** Localized read-link label. */
  readLinkLabel: string;
  /** Grid density (from variant.gridLayout). Default `two-up`. */
  layout?: 'two-up' | 'three-up';
  /** Render only the card grid (no `<section>`, no `page-x`, no rail header) —
   *  for embedding inside a caller-owned layout (e.g. `FilteredListing`). */
  bare?: boolean;
  className?: string;
}

/**
 * The canonical editorial listing grid — a uniform two-up (or three-up) flow of
 * `EditorialCard`s with an optional sticky rail header. Uniform, NOT masonry:
 * large editorial cards read as a deliberate broadsheet rhythm with aligned
 * by-author baselines (masonry's ragged bottoms fight that). Its sibling
 * `MasonryCardGrid` keeps the mixed-height/accent treatment for opportunity
 * and tender listings — do not introduce a third grid.
 *
 * Which card fields render is variant-driven via `fields`. Stagger reveal that
 * resolves and rests (`VIEWPORT.once`), reduced-motion guarded. Token-only,
 * RTL-safe. The grid owns the motion so `EditorialCard` stays server-renderable.
 */
export default function EditorialCardGrid({
  header,
  items,
  fields,
  authorLabel,
  readLinkLabel,
  layout = 'two-up',
  bare = false,
  className = '',
}: EditorialCardGridProps) {
  const reduced = useReducedMotion();
  const size = layout === 'two-up' ? 'lg' : 'md';
  const cols =
    layout === 'two-up'
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3';

  const grid = (
    <motion.div
      className={`grid ${cols} gap-x-8 gap-y-12`}
      variants={listV}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {items.map((item) => (
        <motion.div key={item.id} variants={reduced ? {} : itemV}>
          <EditorialCard
            item={item}
            fields={fields}
            authorLabel={authorLabel}
            readLinkLabel={readLinkLabel}
            size={size}
          />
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
              <Button variant="outline-dark" size="sm" href={header.cta.href}>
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
