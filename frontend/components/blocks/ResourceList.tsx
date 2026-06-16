'use client';

import Link from 'next/link';
import { Download } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions, staggerContainer } from '@/lib/motion';
import IconArrow from '@/components/IconArrow';
import Badge from '@/components/Badge';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
// y:14 has no staggerItem token equivalent — keep inline
const rowV = { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface ResourceListItem {
  id: string;
  title: string;
  /** Secondary line (e.g. "Guide · May 2025"). */
  meta?: string;
  /** Format chip (e.g. "PDF", "XLSX", "Link"). */
  format?: string;
  href: string;
  /** Outbound link → trailing ↗ + opens in a new tab; otherwise a download glyph. */
  external?: boolean;
  /** Facet values for live filtering (facetId → values). */
  facets?: Record<string, string[]>;
}

interface ResourceListProps {
  items: ResourceListItem[];
  /** Localized action labels (visually hidden affordance text). */
  downloadLabel: string;
  openLabel: string;
  className?: string;
}

/**
 * Resource list — light document/link rows, the deliberately quiet listing variant
 * for downloadable or outbound resources (no cover art). Each row: `[title + meta]`
 * · `[format chip]` · `[download / open affordance]`, separated by internal hairline
 * rules (row rules are allowed; card edges are not). The whole row is the single
 * click target. Outbound links carry a ↗ and open in a new tab; documents show a
 * download glyph. Token-only, RTL-safe, stagger reveal, reduced-motion guarded.
 */
export default function ResourceList({
  items,
  downloadLabel,
  openLabel,
  className = '',
}: ResourceListProps) {
  const reduced = useReducedMotion();

  return (
    <motion.ul
      className={`border-t border-divider ${className}`.trim()}
      variants={staggerContainer.dense}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {items.map((item) => (
        <motion.li key={item.id} variants={reduced ? {} : rowV} className="border-b border-divider">
          <Link
            href={item.href}
            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 sm:grid-cols-[1fr_auto_auto] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
          >
            <div className="flex flex-col gap-1">
              <h3 className="text-heading-1 font-medium text-foreground transition-colors group-hover:text-brand">
                {item.title}
              </h3>
              {item.meta && <p className="text-body-sm text-foreground-subtle">{item.meta}</p>}
            </div>

            {item.format && (
              <div className="hidden sm:block sm:justify-self-end">
                <Badge variant="default">{item.format}</Badge>
              </div>
            )}

            <span className="inline-flex items-center gap-1.5 justify-self-end text-body-sm font-medium text-brand-accent">
              {item.external ? (
                <>
                  {openLabel}
                  <IconArrow direction="northeast" size={12} />
                </>
              ) : (
                <>
                  {downloadLabel}
                  <Download size={14} strokeWidth={1.75} className="shrink-0" />
                </>
              )}
            </span>
          </Link>
        </motion.li>
      ))}
    </motion.ul>
  );
}
