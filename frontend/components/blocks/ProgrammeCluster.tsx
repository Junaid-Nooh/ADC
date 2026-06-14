'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import SectionHeader from '../SectionHeader';
import TextLink from '../TextLink';
import IconArrow from '../IconArrow';
import ImagePlaceholder from '../ImagePlaceholder';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const leadV = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };
const rowV = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface ProgrammeClusterItem {
  id: string;
  eyebrow?: string;
  title: string;
  body: string;
  href?: string;
  imageSrc?: string;
  imageLabel?: string;
  /** Lead-only: the text-link label (e.g. "Explore the programme"). Rail rows are whole-row links. */
  ctaLabel?: string;
}

export interface ProgrammeClusterProps {
  header?: { eyebrow?: string; title: string; body?: string };
  /** The lead programme — gets the atmospheric image and the display-scale title. */
  lead: ProgrammeClusterItem;
  /** 2–4 supporting programmes — a quieter vertical rail of navigable rows. */
  items: ProgrammeClusterItem[];
  className?: string;
}

/**
 * Programme cluster — the editorial "programme-hub" composition: one lead programme
 * given full-bleed atmospheric-image weight beside a quieter rail of supporting
 * programmes (navigable rows separated by internal hairline rules — not card edges).
 * Hierarchy and asymmetry replace the 4-up bordered-box grid as the first reach for
 * presenting a cluster of programmes. Token-only, RTL-safe (logical props + arrow
 * flip), staggered scroll reveal, reduced-motion guarded.
 */
export default function ProgrammeCluster({ header, lead, items, className = '' }: ProgrammeClusterProps) {
  const reduced = useReducedMotion();

  const leadImage = (
    <div className="relative aspect-landscape overflow-hidden rounded-card bg-scrim-5">
      {lead.imageSrc ? (
        <Image
          src={lead.imageSrc}
          alt={lead.imageLabel ?? lead.title}
          fill
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-cover"
        />
      ) : (
        <ImagePlaceholder className="h-full w-full" label={lead.imageLabel ?? lead.title} />
      )}
    </div>
  );

  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {header && <SectionHeader {...header} className="mb-12" />}

      <motion.div
        className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start"
        variants={listV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {/* Lead — image weight + display title */}
        <motion.div variants={reduced ? {} : leadV} className="flex flex-col gap-6">
          {lead.href ? (
            <Link href={lead.href} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-card">
              {leadImage}
            </Link>
          ) : (
            leadImage
          )}
          <div className="flex flex-col">
            {lead.eyebrow && (
              <p className="text-body-md font-light text-brand mb-3">{lead.eyebrow}</p>
            )}
            <h3 className="text-display-2 text-foreground mb-4">{lead.title}</h3>
            <p className="text-body-lg font-light text-foreground-muted">{lead.body}</p>
            {lead.href && lead.ctaLabel && (
              <TextLink href={lead.href} direction="end" size="md" className="mt-6 self-start">
                {lead.ctaLabel}
              </TextLink>
            )}
          </div>
        </motion.div>

        {/* Rail — supporting programmes as navigable rows */}
        <ol className="border-t border-divider lg:mt-2">
          {items.map((item) => {
            const row = (
              <>
                <div className="min-w-0">
                  {item.eyebrow && (
                    <p className="text-body-md font-light text-brand mb-2">{item.eyebrow}</p>
                  )}
                  <h3 className="text-heading-1 text-foreground">{item.title}</h3>
                  <p className="text-body-md text-foreground-muted mt-2">{item.body}</p>
                </div>
                <span className="text-foreground-subtle transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 mt-1.5 shrink-0">
                  <IconArrow direction="end" size={16} />
                </span>
              </>
            );
            return (
              <motion.li key={item.id} variants={reduced ? {} : rowV} className="border-b border-divider">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="group flex items-start justify-between gap-6 py-6 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                  >
                    {row}
                  </Link>
                ) : (
                  <div className="flex items-start justify-between gap-6 py-6">{row}</div>
                )}
              </motion.li>
            );
          })}
        </ol>
      </motion.div>
    </section>
  );
}
