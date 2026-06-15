'use client';

import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { spring } from '@/lib/motion';

export interface FilterTabOption {
  value: string;
  label: string;
}

interface FilterTabsProps {
  options: FilterTabOption[];
  /** Controlled active value. Omit to let the component hold its own selection (starts at options[0]). */
  value?: string;
  onChange?: (value: string) => void;
  /** Names the control for assistive tech (no visible heading). */
  ariaLabel: string;
  className?: string;
}

/**
 * Quiet editorial filter — a single underline tab row, the restrained alternative
 * to a heavy SaaS filter bar of dropdowns. One animated underline (`layoutId`)
 * tracks the active control; inactive labels are muted. A control that could only
 * ever hold one value **collapses** (renders nothing) per the editorial-filter
 * rule — a lone surviving filter isn't worth a bar.
 *
 * Presentational selector for the quiet single-axis case: it owns the active-tab
 * state and exposes `onChange`. For live, in-column, multi-facet filtering of an
 * editorial index, reach for `blocks/FilterBar` (+ `useFacetFilter`) instead —
 * that is now the home for live filtering across the What's On surface. Token-only,
 * RTL-safe (logical scroll + `start/end`), 44px hit areas, focus-visible rings,
 * reduced-motion guarded.
 */
export default function FilterTabs({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
}: FilterTabsProps) {
  const reduced = useReducedMotion();
  const groupId = useId();
  const [internal, setInternal] = useState(options[0]?.value);
  const active = value ?? internal;

  // A filter that can only ever hold one value collapses — never render a lone tab.
  if (options.length <= 1) return null;

  const select = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`page-x flex gap-8 overflow-x-auto ${className}`.trim()}
    >
      {options.map((opt) => {
        const isActive = opt.value === active;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => select(opt.value)}
            className={`relative shrink-0 min-h-[44px] text-body-md font-light whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm ${
              isActive ? 'text-foreground' : 'text-foreground-muted hover:text-foreground'
            }`}
          >
            {opt.label}
            {isActive && (
              <motion.span
                layoutId={`filter-underline-${groupId}`}
                transition={reduced ? { duration: 0 } : spring}
                className="absolute inset-x-0 -bottom-px h-0.5 bg-brand"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
