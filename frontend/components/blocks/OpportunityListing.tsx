'use client';

import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import SearchAndFilters from './SearchAndFilters';
import EmptyState from './EmptyState';
import OpportunityCard, { type OpportunityItem } from '../OpportunityCard';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const itemV = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };
const LG_COLS = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3' } as const;

interface FilterOption {
  id: string;
  label: string;
}

interface OpportunityListingProps {
  items: OpportunityItem[];
  /** Fallback CTA label per card when an item omits its own. */
  ctaFallback: string;
  columns?: 2 | 3;
  /** Filter id that means "show everything"; also the default selection. */
  allFilterId?: string;
  search?: { placeholder: string; ariaLabel: string };
  filters?: FilterOption[];
  filtersAriaLabel?: string;
  /** Shown when the feed is empty or filters/search match nothing. */
  empty: { title: string; body?: string; cta?: { label: string; href: string } };
}

/**
 * The shared Connect listing: a quiet filter/search bar over a staggered grid of
 * OpportunityCards, with a composed EmptyState when nothing matches. Reused by the
 * tenders, opportunities, and trade-missions pages. Client-side filtering only —
 * the live feed is wired separately (HUMAN-TASK).
 */
export default function OpportunityListing({
  items,
  ctaFallback,
  columns = 3,
  allFilterId = 'all',
  search,
  filters,
  filtersAriaLabel,
  empty,
}: OpportunityListingProps) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(allFilterId);
  const [term, setTerm] = useState('');

  const filtered = useMemo(() => {
    const q = term.trim().toLowerCase();
    return items.filter((it) => {
      const matchesFilter = active === allFilterId || it.category === active;
      const haystack = [it.title, it.type, ...(it.tags ?? [])].join(' ').toLowerCase();
      const matchesTerm = q === '' || haystack.includes(q);
      return matchesFilter && matchesTerm;
    });
  }, [items, active, term, allFilterId]);

  return (
    <section className="pb-20" aria-label={filtersAriaLabel}>
      {(search || filters) && (
        <SearchAndFilters
          searchPlaceholder={search?.placeholder ?? ''}
          searchAriaLabel={search?.ariaLabel}
          filters={filters}
          defaultFilter={allFilterId}
          filtersAriaLabel={filtersAriaLabel}
          onSearch={setTerm}
          onFilterChange={setActive}
        />
      )}

      <div className="page-x mt-12">
        {filtered.length > 0 ? (
          <motion.ul
            className={`grid grid-cols-1 md:grid-cols-2 ${LG_COLS[columns]} gap-8`}
            variants={listV}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {filtered.map((it) => (
              <motion.li key={it.id} variants={reduced ? {} : itemV}>
                <OpportunityCard {...it} ctaFallback={ctaFallback} />
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          <EmptyState {...empty} />
        )}
      </div>
    </section>
  );
}
