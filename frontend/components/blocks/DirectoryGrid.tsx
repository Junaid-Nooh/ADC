'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import SectionHeader from '@/components/SectionHeader';
import Monogram from '@/components/primitives/Monogram';

export interface DirectoryItem {
  id: string;
  /** Full name — drives the monogram when no logo is supplied. */
  name: string;
  /** Real mark. Absent → honest monogram identity placeholder. */
  logoSrc?: string;
  logoAlt?: string;
  /** Optional profile link — wraps the tile and adds a focus ring. */
  href?: string;
}

export interface DirectoryGridProps {
  header?: { eyebrow?: string; title: string; body?: string };
  items: DirectoryItem[];
  /** Honest placeholder disclosure (e.g. "full directory being finalised"). */
  note?: string;
  className?: string;
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const listV = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.05 } },
};
const itemV = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};

const TILE =
  'flex items-center gap-4 rounded-card bg-surface shadow-card p-6 transition-shadow hover:shadow-card-hover';

/**
 * Identity directory — a responsive grid of named entities (councils, partners,
 * member organisations). Each tile lifts via surface + soft shadow (no hairline
 * edge) and shows a real logo when supplied, otherwise an honest two-letter
 * monogram (never a fabricated mark). Linked tiles wrap in next/link with a
 * focus ring. Token-only, RTL-safe, staggered reveal, reduced-motion guarded.
 */
export default function DirectoryGrid({ header, items, note, className = '' }: DirectoryGridProps) {
  const reduced = useReducedMotion();

  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {header && (
        <SectionHeader
          eyebrow={header.eyebrow}
          title={header.title}
          body={header.body}
          size="xl"
          className="mb-12"
        />
      )}

      <motion.ul
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        variants={listV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {items.map((item) => {
          const identity = item.logoSrc ? (
            <Image
              src={item.logoSrc}
              alt={item.logoAlt ?? item.name}
              width={48}
              height={48}
              className="w-12 h-12 shrink-0 object-contain"
            />
          ) : (
            <Monogram name={item.name} size="md" tone="brand" />
          );

          const inner = (
            <>
              {identity}
              <span className="text-body-md font-medium text-foreground">{item.name}</span>
            </>
          );

          return (
            <motion.li key={item.id} variants={reduced ? {} : itemV}>
              {item.href ? (
                <Link
                  href={item.href}
                  className={`${TILE} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2`}
                >
                  {inner}
                </Link>
              ) : (
                <div className={TILE}>{inner}</div>
              )}
            </motion.li>
          );
        })}
      </motion.ul>

      {note && <p className="text-body-sm text-foreground-subtle mt-6">{note}</p>}
    </section>
  );
}
