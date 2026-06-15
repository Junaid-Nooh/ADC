'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import IconArrow from '@/components/IconArrow';
import SectionHeader from '../SectionHeader';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const rowV = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface EditorialIndexItem {
  title: string;
  body?: string;
  /** A single brand-tinted icon paired with the ordinal (classic register). */
  icon?: ReactNode;
  /**
   * Date/time anchor that replaces the numeric ordinal (e.g. day over month, or a
   * session number over a date). Rendered as the leading cell when `ordinalMode='date'`.
   */
  dateBlock?: { primary: string; secondary?: string };
  /** Row thumbnail. When any item carries one, the index lays out as a media agenda. */
  image?: string;
  imageAlt?: string;
  /** Secondary line beneath the title (venue, time, read length). Agenda register only. */
  meta?: string;
  /** Makes the whole row a link; the optional `ctaLabel` renders as a foot link. */
  href?: string;
  ctaLabel?: string;
}

interface EditorialIndexProps {
  header?: { eyebrow?: string; title: string; body?: string };
  items: EditorialIndexItem[];
  /** Render a large faint ordinal (01, 02…) per row. Default true. */
  numbered?: boolean;
  /**
   * Leading-cell treatment. `number` = faint ordinal (default, derived from
   * `numbered`); `date` = the item's `dateBlock`; `none` = no leading marker.
   */
  ordinalMode?: 'number' | 'date' | 'none';
  /** Brighten the row thumbnail on hover (signature editorial list→image reveal). */
  revealImageOnHover?: boolean;
  /**
   * Render only the bare row list (no `<section>`, no `page-x`, no header) — for
   * embedding inside a caller-owned layout column (e.g. the archive year groups).
   */
  bare?: boolean;
  className?: string;
}

type OrdinalMode = 'number' | 'date' | 'none';

// ── Leading cell — date stack or faint ordinal ──────────────────────────────
function Leading({ item, index, mode }: { item: EditorialIndexItem; index: number; mode: OrdinalMode }) {
  return (
    <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-4">
      {mode === 'date' && item.dateBlock ? (
        <span className="flex flex-col leading-none">
          <span className="text-display-1 font-light text-foreground">{item.dateBlock.primary}</span>
          {item.dateBlock.secondary && (
            <span className="mt-1 text-ui-md uppercase tracking-widest text-foreground-subtle">
              {item.dateBlock.secondary}
            </span>
          )}
        </span>
      ) : mode === 'number' ? (
        <span className="text-display-0 font-light leading-none text-foreground/15">
          {String(index + 1).padStart(2, '0')}
        </span>
      ) : null}
      {item.icon && <span className="text-brand">{item.icon}</span>}
    </div>
  );
}

// ── Agenda row content — date | [thumb] | title+meta+body+cta ───────────────
function AgendaRow({
  item,
  index,
  mode,
  hasImages,
  revealImageOnHover,
}: {
  item: EditorialIndexItem;
  index: number;
  mode: OrdinalMode;
  hasImages: boolean;
  revealImageOnHover: boolean;
}) {
  const linked = !!item.href;
  return (
    <>
      <Leading item={item} index={index} mode={mode} />
      {hasImages && (
        <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-scrim-5">
          {item.image && (
            <Image
              src={item.image}
              alt={item.imageAlt || item.title}
              fill
              sizes="(min-width: 1024px) 15rem, 100vw"
              className="object-cover object-center"
            />
          )}
          {revealImageOnHover && item.image && (
            <div className="absolute inset-0 bg-foreground/15 transition-opacity group-hover:opacity-0" />
          )}
        </div>
      )}
      <div className="flex flex-col gap-3">
        <h3
          className={`text-display-3 font-medium text-foreground ${
            linked ? 'transition-colors group-hover:text-brand' : ''
          }`}
        >
          {item.title}
        </h3>
        {item.meta && <p className="text-body-sm text-foreground-subtle">{item.meta}</p>}
        {item.body && <p className="text-body-md text-foreground-muted">{item.body}</p>}
        {item.ctaLabel && (
          <span className="mt-1 inline-flex items-center gap-1.5 text-body-sm text-brand-accent">
            {item.ctaLabel}
            <IconArrow
              direction="end"
              size={12}
              className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            />
          </span>
        )}
      </div>
    </>
  );
}

/**
 * Editorial index — full-width rows separated by hairline rules, the anti-SaaS
 * alternative to a grid of equal bordered boxes. Two registers:
 *
 *  • **Classic** (default): an oversized faint ordinal + optional brand icon beside
 *    a display-scale title and a body column (`[ordinal][title][body]`).
 *  • **Agenda**: when items carry a `dateBlock`, `image`, or `href`, rows become a
 *    date-anchored media index — date stack, optional thumbnail (with hover reveal),
 *    title + meta + body + foot CTA — the date replacing the ordinal so a calendar
 *    of events reads chronologically rather than as 01/02/03.
 *
 * Borderless by design — the only lines are the internal row rules (rules between
 * rows are allowed; card edges are not). Token-only, RTL-safe (logical props),
 * staggered scroll reveal, reduced-motion guarded.
 */
export default function EditorialIndex({
  header,
  items,
  numbered = true,
  ordinalMode,
  revealImageOnHover = false,
  bare = false,
  className = '',
}: EditorialIndexProps) {
  const reduced = useReducedMotion();

  const mode = ordinalMode ?? (numbered ? 'number' : 'none');
  const hasImages = items.some((i) => i.image);
  const isAgenda = items.some((i) => i.image || i.dateBlock || i.href);

  const agendaCols = hasImages
    ? 'lg:grid-cols-[6rem_15rem_minmax(0,1fr)]'
    : 'lg:grid-cols-[8rem_minmax(0,1fr)]';
  const rowGrid = isAgenda
    ? `grid grid-cols-1 gap-x-10 gap-y-4 py-10 ${agendaCols} lg:items-center`
    : 'grid grid-cols-1 gap-x-10 gap-y-4 py-10 lg:grid-cols-[7rem_1fr_1.4fr] lg:items-start';

  const list = (
    <motion.ol
      className="border-t border-divider"
      variants={listV}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {items.map((item, i) => (
          <motion.li key={i} variants={reduced ? {} : rowV} className="border-b border-divider">
            {isAgenda ? (
              item.href ? (
                <Link
                  href={item.href}
                  className={`group ${rowGrid} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2`}
                >
                  <AgendaRow item={item} index={i} mode={mode} hasImages={hasImages} revealImageOnHover={revealImageOnHover} />
                </Link>
              ) : (
                <div className={rowGrid}>
                  <AgendaRow item={item} index={i} mode={mode} hasImages={hasImages} revealImageOnHover={revealImageOnHover} />
                </div>
              )
            ) : (
              // Classic register — [ordinal+icon] [title] [body], three grid cells.
              <div className={rowGrid}>
                <Leading item={item} index={i} mode={mode} />
                <h3 className="text-display-3 font-medium text-foreground">{item.title}</h3>
                {item.body && <p className="text-body-md text-foreground-muted">{item.body}</p>}
              </div>
            )}
          </motion.li>
        ))}
    </motion.ol>
  );

  if (bare) return list;

  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {header && <SectionHeader {...header} className="mb-12" />}
      {list}
    </section>
  );
}
