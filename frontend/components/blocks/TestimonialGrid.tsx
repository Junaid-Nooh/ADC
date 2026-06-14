'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import SectionHeader from '../SectionHeader';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  sector?: string;
}

interface TestimonialGridProps {
  header?: { eyebrow?: string; title: string; body?: string };
  items: Testimonial[];
  /** Optional disclosure shown under the header (e.g. placeholder notice). */
  note?: string;
  className?: string;
}

/** First letters of the first two words — an honest monogram, never a face. */
function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w[0] ?? ''))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase());
  return letters.join('') || '—';
}

/**
 * Quote grid with monogram avatars. Identity placeholders are honest monograms
 * (derived initials), never stock or AI faces — real member portraits/quotes are
 * a HUMAN-TASK. Token-only, RTL-safe, staggered reveal.
 */
export default function TestimonialGrid({ header, items, note, className = '' }: TestimonialGridProps) {
  const reduced = useReducedMotion();

  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {header && <SectionHeader {...header} className={note ? 'mb-4' : 'mb-12'} />}
      {note && <p className="text-body-sm text-foreground-subtle mb-12">{note}</p>}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        variants={listV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {items.map((item, i) => (
          <motion.figure
            key={i}
            variants={reduced ? {} : itemV}
            className="flex flex-col rounded-card border border-divider bg-surface p-8 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card"
          >
            <span aria-hidden="true" className="text-display-0 leading-none text-brand/30 mb-4">
              &ldquo;
            </span>
            <blockquote className="text-body-md text-foreground-muted flex-1">{item.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <span className="flex items-center justify-center w-11 h-11 rounded-full bg-brand/10 ring-1 ring-brand/20 text-body-sm font-medium text-brand">
                {initials(item.name)}
              </span>
              <span className="flex flex-col">
                <span className="text-body-sm font-medium text-foreground">{item.name}</span>
                <span className="text-ui-md text-foreground-subtle">{item.role}</span>
                {item.sector && <span className="text-ui-md text-brand mt-0.5">{item.sector}</span>}
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}
