'use client';

interface YearSpineProps {
  years: string[];
  /** The year currently scrolled into view (highlighted). */
  activeYear?: string;
  /** Smooth-scroll to the year group; the anchor href is the keyboard/no-JS fallback. */
  onSelect: (year: string) => void;
  /** Accessible name for the navigator. */
  ariaLabel: string;
}

/**
 * Year spine — a narrow, sticky navigator down the side of the archive. Real
 * anchor links (`#year-{y}`) so it is keyboard-operable and discernible with JS
 * off; `onSelect` smooth-scrolls and sets the active year on click. The year
 * scrolled into view highlights (the parent owns the IntersectionObserver). Kept
 * genuinely narrow so it reads as a navigator, not a dead column. RTL-safe.
 */
export default function YearSpine({ years, activeYear, onSelect, ariaLabel }: YearSpineProps) {
  return (
    <nav aria-label={ariaLabel} className="lg:sticky lg:top-28">
      <ul className="flex flex-row flex-wrap gap-x-6 gap-y-2 lg:flex-col lg:gap-y-3">
        {years.map((year) => {
          const isActive = year === activeYear;
          return (
            <li key={year}>
              <a
                href={`#year-${year}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(year);
                }}
                // Bold, oversized rail — the active year reads as the group heading,
                // so the index no longer repeats it. (Shared treatment with FilterRail.)
                className={`block min-h-[44px] text-display-1 leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm ${
                  isActive
                    ? 'text-foreground font-semibold'
                    : 'text-foreground-subtle font-light hover:text-foreground-muted'
                }`}
              >
                {year}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
