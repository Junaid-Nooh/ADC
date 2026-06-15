'use client';

import { useMemo, useState } from 'react';
import FilterPill from '../FilterPill';

/**
 * Live, in-column filter bar — the spec's "type pills" sitting above an editorial
 * index and filtering it as you click (no Apply button). One labelled pill row per
 * facet; an "All" pill resets that facet. Multi-select within a facet (OR), AND
 * across facets. A facet whose items resolve to a single value collapses (never a
 * lone pill) — per the editorial-filter rule.
 *
 * Presentational: it renders the facet defs it is handed and reports clicks up.
 * State + the actual filtering live in `useFacetFilter`; option derivation in
 * `deriveFacets`. Token-only, RTL-safe (logical scroll + gaps), 44px hit areas,
 * `role="group"` per facet, `aria-pressed`, focus-visible rings.
 */

/** facetId → selected localized values (empty / absent = no constraint). */
export type ActiveFilters = Record<string, string[]>;

export interface FacetDef {
  id: string;
  /** Localized heading (e.g. "Type", "Sector"). */
  label: string;
  /** Localized values actually present across the items, in first-seen order. */
  options: string[];
}

/**
 * Derive renderable facets from items: per requested facet, collect the distinct
 * localized values present, in first-seen order, dropping any facet that resolves
 * to one (or zero) values — a control that can only hold one value isn't a filter.
 */
export function deriveFacets<T extends { facets?: Record<string, string[]> }>(
  items: T[],
  defs: { id: string; label: string }[],
): FacetDef[] {
  return defs
    .map((def) => {
      const seen: string[] = [];
      for (const item of items) {
        for (const value of item.facets?.[def.id] ?? []) {
          if (!seen.includes(value)) seen.push(value);
        }
      }
      return { ...def, options: seen };
    })
    .filter((facet) => facet.options.length > 1);
}

/**
 * Owns the active selection and returns the filtered subset live. An item passes
 * when, for every facet with a selection, at least one of its values is selected.
 */
export function useFacetFilter<T extends { facets?: Record<string, string[]> }>(
  items: T[],
) {
  const [active, setActive] = useState<ActiveFilters>({});

  const toggle = (facetId: string, value: string) => {
    setActive((prev) => {
      const current = prev[facetId] ?? [];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [facetId]: next };
    });
  };

  const clear = (facetId: string) =>
    setActive((prev) => ({ ...prev, [facetId]: [] }));

  const clearAll = () => setActive({});

  const filtered = useMemo(
    () =>
      items.filter((item) =>
        Object.entries(active).every(([facetId, selected]) => {
          if (!selected || selected.length === 0) return true;
          const values = item.facets?.[facetId] ?? [];
          return values.some((v) => selected.includes(v));
        }),
      ),
    [items, active],
  );

  const hasActive = Object.values(active).some((s) => s && s.length > 0);

  return { active, toggle, clear, clearAll, filtered, hasActive };
}

interface FilterBarProps {
  facets: FacetDef[];
  active: ActiveFilters;
  onToggle: (facetId: string, value: string) => void;
  onClear: (facetId: string) => void;
  /** Localized "All" reset label. */
  allLabel: string;
  className?: string;
}

export default function FilterBar({
  facets,
  active,
  onToggle,
  onClear,
  allLabel,
  className = '',
}: FilterBarProps) {
  if (facets.length === 0) return null;

  return (
    <div className={`flex flex-col gap-4 ${className}`.trim()}>
      {facets.map((facet) => {
        const selected = active[facet.id] ?? [];
        const allActive = selected.length === 0;
        return (
          // Flush pill row — no visible facet heading; `aria-label` names it for AT.
          <div
            key={facet.id}
            role="group"
            aria-label={facet.label}
            className="flex flex-wrap gap-2"
          >
            <FilterPill label={allLabel} active={allActive} onClick={() => onClear(facet.id)} />
            {facet.options.map((option) => (
              <FilterPill
                key={option}
                label={option}
                active={selected.includes(option)}
                onClick={() => onToggle(facet.id, option)}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}
