'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import SectionHeader from '../SectionHeader';
import EditorialIndex from './EditorialIndex';
import type { EditorialIndexItem } from './EditorialIndex';
import FilterBar, { deriveFacets, useFacetFilter } from './FilterBar';
import YearSpine from './YearSpine';

export type ArchiveItem = EditorialIndexItem & {
  id: string;
  /** Year group this item belongs to (e.g. "2025"). */
  year: string;
  /** Facet values for the live type filter (facetId → values). */
  facets?: Record<string, string[]>;
};

interface ArchiveIndexProps {
  header?: { eyebrow?: string; title: string; body?: string };
  items: ArchiveItem[];
  /** The single in-column facet (type). */
  typeFacet: { id: string; label: string };
  allLabel: string;
  spineAriaLabel: string;
  /** Shown when the active filter clears every row. */
  emptyText: string;
  className?: string;
}

/**
 * Archive index — the past-events shell: a narrow sticky `YearSpine` (left) that
 * jumps to a year and highlights the year scrolled into view, a type-pill
 * `FilterBar` in the content column (right), and a year-grouped `EditorialIndex`.
 * Filtering is live and drops empty years from the spine; there is intentionally
 * **no lead feature** — an archive is for browsing. Token-only, RTL-safe,
 * reduced-motion guarded (smooth-scroll falls back to instant).
 */
export default function ArchiveIndex({
  header,
  items,
  typeFacet,
  allLabel,
  spineAriaLabel,
  emptyText,
  className = '',
}: ArchiveIndexProps) {
  const reduced = useReducedMotion();
  const { active, toggle, clear, filtered } = useFacetFilter(items);
  const facets = deriveFacets(items, [typeFacet]);

  // Group filtered rows by year, preserving input order (newest first).
  const years: string[] = [];
  for (const item of filtered) if (!years.includes(item.year)) years.push(item.year);
  const groups = years.map((year) => ({
    year,
    items: filtered.filter((i) => i.year === year),
  }));

  const [activeYear, setActiveYear] = useState<string | undefined>(years[0]);
  const yearsKey = years.join(',');

  // Scroll-spy: highlight the year group nearest the top of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveYear(visible[0].target.id.replace('year-', ''));
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    yearsKey
      .split(',')
      .map((y) => document.getElementById(`year-${y}`))
      .forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [yearsKey]);

  const onSelect = (year: string) => {
    setActiveYear(year);
    document
      .getElementById(`year-${year}`)
      ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {header && <SectionHeader {...header} size="xl" className="mb-12" />}

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[8rem_minmax(0,1fr)] lg:gap-16">
        {years.length > 1 && (
          <YearSpine years={years} activeYear={activeYear} onSelect={onSelect} ariaLabel={spineAriaLabel} />
        )}

        <div className="flex flex-col gap-10">
          {facets.length > 0 && (
            <FilterBar facets={facets} active={active} onToggle={toggle} onClear={clear} allLabel={allLabel} />
          )}

          {groups.length === 0 ? (
            <p className="py-16 text-body-lg font-light text-foreground-muted">{emptyText}</p>
          ) : (
            groups.map((group) => (
              // No visible year heading — the sticky YearSpine already names the
              // year scrolled into view, so repeating it here is redundant. The
              // sr-only heading keeps document structure for assistive tech.
              <div key={group.year} id={`year-${group.year}`} className="scroll-mt-28">
                <h2 className="sr-only">{group.year}</h2>
                <EditorialIndex bare ordinalMode="date" revealImageOnHover items={group.items} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
