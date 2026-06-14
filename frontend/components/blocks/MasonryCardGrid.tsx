'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { transitions } from '@/lib/motion';
import Button from '@/components/Button';
import IconArrow from '@/components/IconArrow';
import SectionHeader from '../SectionHeader';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

// Varied image aspect ratios cycle by position → true masonry stagger even when
// every card carries the same amount of copy. Literal strings so Tailwind JIT sees them.
const ASPECTS = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-[3/4]'] as const;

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
          {card.badge && (
            <span className="rounded-btn bg-glass-30 px-3 py-1 text-badge text-surface backdrop-blur-badge">
              {card.badge}
            </span>
          )}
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
          <span className="absolute top-3 start-3 rounded-btn bg-surface px-3 py-1 text-badge text-foreground shadow-card">
            {card.badge}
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
 * Pinterest-style masonry of cards with an optional sticky left-rail header.
 * Two card treatments: a borderless image card (image on top, content below) and
 * a filled brand-blue accent card (white text, thumbnail) — mixed on an alternating
 * rhythm (every 3rd card → accent) unless the item sets `variant`. Image cards cycle
 * through varied aspect ratios for a true masonry stagger. CSS multi-column flow.
 * Token-only, RTL-safe, reduced-motion guarded.
 */
export default function MasonryCardGrid({ header, items, className = '' }: MasonryCardGridProps) {
  const reduced = useReducedMotion();

  const cards = items.map((card, i) => ({
    ...card,
    variant: card.variant ?? (i % 3 === 1 ? 'accent' : 'image'),
    aspect: ASPECTS[i % ASPECTS.length],
  }));

  const masonry = (
    <motion.div
      className="columns-1 md:columns-2 xl:columns-3 [column-gap:1.5rem]"
      variants={listV}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {cards.map((card) => (
        <motion.div key={card.id} variants={reduced ? {} : itemV} className="mb-6 break-inside-avoid">
          <MasonryCardItem card={card} aspect={card.aspect} />
        </motion.div>
      ))}
    </motion.div>
  );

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
          <div className="lg:col-span-8">{masonry}</div>
        </div>
      ) : (
        masonry
      )}
    </section>
  );
}
