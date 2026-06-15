interface FilterPillProps {
  label: string;
  /** Filled (brand) when selected; outlined otherwise. */
  active: boolean;
  onClick: () => void;
  className?: string;
}

/**
 * Single selectable filter pill — the canonical toggle unit for any pill/facet row
 * (`FilterBar`, archive/media facets). Filled brand when active, quiet outlined when
 * not. Token-only, 44px hit area, focus-visible ring, RTL-safe. Group semantics
 * (`role="group"`, labelling, flush layout) belong to the parent row, not the pill.
 */
export default function FilterPill({
  label,
  active,
  onClick,
  className = '',
}: FilterPillProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center min-h-[44px] px-4 rounded-pill text-body-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
        active
          ? 'bg-brand text-surface'
          : 'border border-divider text-foreground-muted hover:border-border-strong'
      } ${className}`.trim()}
    >
      {label}
    </button>
  );
}
