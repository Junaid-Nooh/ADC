'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { transitions } from '@/lib/motion';
import Button from '@/components/Button';
import Badge from '@/components/Badge';
import IconArrow from '@/components/IconArrow';
import SectionHeader from '../SectionHeader';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

// Varied image aspect ratios cycle by position → true masonry stagger even when
// every card carries the same amount of copy. Literal strings so Tailwind JIT sees them.
const ASPECTS = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-[3/4]'] as const;

// Per-column vertical start offset (3-col layout only) → columns begin at different
// heights instead of a flush top edge. 8pt grid (0 / 64px / 32px).
const COL_OFFSET = ['', 'mt-16', 'mt-8'] as const;

// Which cards render as the brand-accent (blue) variant. A plain `i % n` stripes one
// blue card down a single column; this mixes a hash of the card id so the few accents
// scatter irregularly. Deterministic (stable across SSR/CSR — no hydration mismatch,
// no re-roll per render). ~30% (`% 10 < 3`) keeps blue an accent without striping;
// seed 226 spreads them one-per-column on the 8-card set, ~1 on smaller sets.
const ACCENT_SEED = 226;
function isAccentId(id: string) {
  let x = ACCENT_SEED >>> 0;
  for (let i = 0; i < id.length; i++) {
    x ^= id.charCodeAt(i);
    x = Math.imul(x, 16777619);
  }
  x ^= x >>> 13;
  x = Math.imul(x, 16777619);
  x ^= x >>> 15;
  return (x >>> 0) % 10 < 3;
}

/**
 * Resize-aware masonry column count. CSS `columns` balances every column to the same
 * top edge (reads as a grid); explicit flex columns let each one carry its own start
 * offset and scroll motion. Narrower when a header rail eats horizontal space.
 */
function useColumnCount(wideBreakpoint: number) {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const wide = window.matchMedia(`(min-width: ${wideBreakpoint}px)`);
    const mid = window.matchMedia('(min-width: 640px)');
    const update = () => setCount(wide.matches ? 3 : mid.matches ? 2 : 1);
    update();
    wide.addEventListener('change', update);
    mid.addEventListener('change', update);
    return () => {
      wide.removeEventListener('change', update);
      mid.removeEventListener('change', update);
    };
  }, [wideBreakpoint]);
  return count;
}

export interface MasonryCard {
  id: string;
  /** Omit to auto-assign an alternating rhythm (every 3rd card → accent). */
  variant?: 'image' | 'accent';
  /** Date/status chip — overlaid on the image (image variant) or inline at top (accent). */
  badge?: string;
  title: string;
  /** Optional 2-line description. */
  body?: string;
  /** Optional place line, rendered with a map-pin icon, hairline-separated at the foot. */
  location?: string;
  image: string;
  imageAlt?: string;
  /** Optional CTA text + arrow at the foot of the card. */
  ctaLabel?: string;
  href: string;
}

interface MasonryCardGridProps {
  /** Rendered as a sticky left rail beside the masonry. Omit → masonry spans full width. */
  header?: { eyebrow?: string; title: string; body?: string; cta?: { label: string; href: string } };
  items: MasonryCard[];
  className?: string;
}

// ── Foot row (location + CTA), shared by both variants ─────────────────────────

function CardFoot({
  location,
  ctaLabel,
  tone,
}: {
  location?: string;
  ctaLabel?: string;
  tone: 'light' | 'dark';
}) {
  if (!location && !ctaLabel) return null;
  const border = tone === 'dark' ? 'border-surface/20' : 'border-divider';
  const locColor = tone === 'dark' ? 'text-surface/75' : 'text-foreground-muted';
  const ctaColor = tone === 'dark' ? 'text-surface' : 'text-brand-accent';
  return (
    <div className={`mt-4 flex items-center justify-between gap-4 border-t ${border} pt-3`}>
      {location && (
        <span className={`inline-flex items-center gap-1.5 text-body-sm ${locColor}`}>
          <MapPin size={14} strokeWidth={1.5} className="shrink-0" />
          {location}
        </span>
      )}
      {ctaLabel && (
        <span className={`inline-flex items-center gap-1.5 text-body-sm ${ctaColor} ms-auto`}>
          {ctaLabel}
          <IconArrow
            direction="end"
            size={12}
            className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
          />
        </span>
      )}
    </div>
  );
}

// ── Single card ────────────────────────────────────────────────────────────────

function MasonryCardItem({ card, aspect }: { card: MasonryCard; aspect: string }) {
  if (card.variant === 'accent') {
    // Filled brand card — white text, small thumbnail top-end.
    return (
      <Link
        href={card.href}
        className="group flex flex-col gap-4 rounded-media bg-brand p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        <div className="flex items-start justify-between gap-4">
          {card.badge && <Badge variant="glass-dark">{card.badge}</Badge>}
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-media">
            <Image src={card.image} alt={card.imageAlt || card.title} fill className="object-cover" sizes="56px" />
          </div>
        </div>

        <h3 className="text-display-3 font-medium text-surface">{card.title}</h3>
        {card.body && <p className="text-body-sm text-surface/75 line-clamp-2">{card.body}</p>}

        <CardFoot location={card.location} ctaLabel={card.ctaLabel} tone="dark" />
      </Link>
    );
  }

  // Borderless image card — image on top, content below.
  return (
    <Link
      href={card.href}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    >
      <div className={`relative ${aspect} overflow-hidden rounded-media`}>
        <Image
          src={card.image}
          alt={card.imageAlt || card.title}
          fill
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 40vw, 90vw"
          className="object-cover object-center"
        />
        {card.badge && (
          <span className="absolute top-3 start-3">
            <Badge variant="category" className="shadow-card">{card.badge}</Badge>
          </span>
        )}
      </div>

      <div className="pt-4">
        <h3 className="text-display-3 font-medium text-foreground transition-colors group-hover:text-brand">
          {card.title}
        </h3>
        {card.body && <p className="mt-2 text-body-sm text-foreground-muted line-clamp-2">{card.body}</p>}
        <CardFoot location={card.location} ctaLabel={card.ctaLabel} tone="light" />
      </div>
    </Link>
  );
}

// ── Section ──────────────────────────────────────────────────────────────────

/**
 * EDITORIAL FAMILY — sibling of `EditorialCardGrid`. Use `EditorialCardGrid`
 * (uniform two/three-up large editorial cards) for DATE-LED editorial listings
 * (news, events, publications, resources). Use THIS block for OPPORTUNITY /
 * TENDER listings (mixed-height + brand-accent cards): Grow → Connect
 * (global-tenders, trade-missions), shape-policy (working-groups). The two
 * share the structural envelope (page-x/section-y, optional sticky col-span-4
 * rail, borderless image cards, stagger motion, RTL logic) — do NOT introduce a
 * third grid. A future shared seam (`useColumnCount` + rail + motion variants)
 * may be extracted behind a real second consumer; for now this is a flag, not a
 * code move. See PATTERN-LEDGER.md ("Editorial template family").
 *
 * Pinterest-style masonry of cards with an optional sticky left-rail header.
 * Two card treatments: a borderless image card (image on top, content below) and
 * a filled brand-blue accent card (white text, thumbnail) — mixed on an alternating
 * rhythm (every 3rd card → accent) unless the item sets `variant`. Image cards cycle
 * through varied aspect ratios so heights genuinely differ.
 *
 * Layout is explicit flex columns (not CSS multi-column): items flow sequentially
 * down each column, columns start at staggered heights, and at 3 columns the middle
 * one carries a gentle scroll-parallax so the grid moves asymmetrically rather than
 * reading as a flush table. Token-only, RTL-safe, reduced-motion guarded.
 */
export default function MasonryCardGrid({ header, items, className = '' }: MasonryCardGridProps) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  // With a header rail the masonry occupies ~8/12 of the row → hold off on 3 columns
  // until xl so cards don't get cramped; full-width masonry goes 3-up at lg.
  const colCount = useColumnCount(header ? 1280 : 1024);

  // Middle-column parallax — different scroll motion than the flanking columns.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const middleY = useTransform(scrollYProgress, [0, 1], [48, -48]);

  const cards = items.map((card, i) => ({
    ...card,
    variant: card.variant ?? (isAccentId(card.id) ? 'accent' : 'image'),
    aspect: ASPECTS[i % ASPECTS.length],
  }));

  // Sequential distribution: contiguous chunk per column. Keeps document/reading order
  // when stacked to one column on mobile, and scatters accent cards across columns.
  const perColumn = Math.ceil(cards.length / colCount);
  const columns = Array.from({ length: colCount }, (_, c) => cards.slice(c * perColumn, (c + 1) * perColumn));

  const masonry = (
    <div className="flex items-start gap-6">
      {columns.map((columnCards, c) => {
        const isMiddleParallax = colCount === 3 && c === 1 && !reduced;
        return (
          <motion.div
            key={c}
            className={`flex flex-1 flex-col gap-6 ${colCount === 3 ? COL_OFFSET[c] : ''}`.trim()}
            style={isMiddleParallax ? { y: middleY } : undefined}
            variants={listV}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {columnCards.map((card) => (
              <motion.div key={card.id} variants={reduced ? {} : itemV}>
                <MasonryCardItem card={card} aspect={card.aspect} />
              </motion.div>
            ))}
          </motion.div>
        );
      })}
    </div>
  );

  return (
    <section ref={sectionRef} className={`page-x section-y-md ${className}`.trim()}>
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
          <div className="lg:col-span-8">{masonry}</div>
        </div>
      ) : (
        masonry
      )}
    </section>
  );
}
