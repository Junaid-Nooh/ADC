'use client';

interface FilterRailProps {
  /** Accessible group name (the facet label) — no visible heading. */
  label: string;
  /** Localized values present across the items, in first-seen order. */
  options: string[];
  /** Currently selected values (empty = "All"). */
  selected: string[];
  /** Localized "All" reset label. */
  allLabel: string;
  onToggle: (value: string) => void;
  onClear: () => void;
  className?: string;
}

/**
 * Filter rail — the LEFT-rail facet selector used whenever a listing filters on
 * **two axes**. The primary facet becomes this vertical, editorial rail (echoing
 * the archive `YearSpine`); the secondary facet stays a horizontal `FilterBar`
 * pill row in the content column. This is the canonical answer to "two filter
 * axes": one rail + one pill row — **never two stacked pill rows**.
 *
 * Toggle semantics match `FilterBar` exactly (multi-select OR within the facet,
 * "All" clears it). Sticky on desktop, wraps to a horizontal row on mobile.
 * Token-only, RTL-safe (`text-start`, logical gaps), 44px hit areas,
 * `role` via the `<nav>` label, `aria-pressed`, focus-visible rings.
 */
export default function FilterRail({
  label,
  options,
  selected,
  allLabel,
  onToggle,
  onClear,
  className = '',
}: FilterRailProps) {
  const allActive = selected.length === 0;
  // Bold, oversized editorial rail — the selected value reads as the section's
  // de-facto heading, so the listing never repeats it. (Shared treatment with YearSpine.)
  const itemClass = (active: boolean) =>
    `block min-h-[44px] text-start text-display-1 leading-tight transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
      active
        ? 'text-foreground font-semibold'
        : 'text-foreground-muted font-light hover:text-foreground'
    }`;

  return (
    <nav aria-label={label} className={`lg:sticky lg:top-28 ${className}`.trim()}>
      <ul className="flex flex-row flex-wrap gap-x-6 gap-y-2 lg:flex-col lg:gap-y-3">
        <li>
          <button type="button" aria-pressed={allActive} onClick={onClear} className={itemClass(allActive)}>
            {allLabel}
          </button>
        </li>
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <li key={option}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onToggle(option)}
                className={itemClass(active)}
              >
                {option}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
