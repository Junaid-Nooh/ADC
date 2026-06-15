'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import SectionHeader from '../SectionHeader';
import Monogram from '../primitives/Monogram';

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
  /**
   * `card` (default) — monogram quote cards on surfaces. `bare` — unboxed
   * editorial pull-quotes that sit directly on the page (big quote mark, larger
   * quote, name + role), no card/shadow/monogram. Same grid + stagger.
   */
  variant?: 'card' | 'bare';
  className?: string;
}

/**
 * Quote grid in two registers. `card`: monogram avatars on lifted surfaces.
 * `bare`: unboxed editorial pull-quotes — quote mark + larger quote + attribution
 * straight on the page, no box. Identity placeholders are honest monograms /
 * plain attribution, never stock or AI faces — real member portraits/quotes are
 * a HUMAN-TASK. Token-only, RTL-safe, staggered reveal.
 */
export default function TestimonialGrid({
  header,
  items,
  note,
  variant = 'card',
  className = '',
}: TestimonialGridProps) {
  const reduced = useReducedMotion();
  const bare = variant === 'bare';

  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {header && <SectionHeader {...header} className={note ? 'mb-4' : 'mb-12'} />}
      {note && <p className="text-body-sm text-foreground-subtle mb-12">{note}</p>}
      <motion.div
        className={`grid grid-cols-1 md:grid-cols-3 ${bare ? 'gap-x-10 gap-y-12' : 'gap-6'}`}
        variants={listV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {items.map((item, i) => (
          <motion.figure
            key={i}
            variants={reduced ? {} : itemV}
            className={
              bare
                ? 'flex flex-col'
                : 'flex flex-col rounded-card bg-surface shadow-card p-8 transition-shadow hover:shadow-card-hover'
            }
          >
            <span aria-hidden="true" className="text-display-0 leading-none text-brand/30 mb-4">
              &ldquo;
            </span>
            <blockquote className={`flex-1 ${bare ? 'text-body-lg text-foreground' : 'text-body-md text-foreground-muted'}`}>
              {item.quote}
            </blockquote>
            {bare ? (
              <figcaption className="mt-6">
                <span className="block text-body-sm font-medium text-foreground">{item.name}</span>
                <span className="block text-ui-md text-foreground-subtle">{item.role}</span>
                {item.sector && <span className="block text-ui-md text-brand mt-0.5">{item.sector}</span>}
              </figcaption>
            ) : (
              <figcaption className="mt-6 flex items-center gap-4">
                <Monogram name={item.name} size="sm" tone="brand" />
                <span className="flex flex-col">
                  <span className="text-body-sm font-medium text-foreground">{item.name}</span>
                  <span className="text-ui-md text-foreground-subtle">{item.role}</span>
                  {item.sector && <span className="text-ui-md text-brand mt-0.5">{item.sector}</span>}
                </span>
              </figcaption>
            )}
          </motion.figure>
        ))}
      </motion.div>
    </section>
  );
}
