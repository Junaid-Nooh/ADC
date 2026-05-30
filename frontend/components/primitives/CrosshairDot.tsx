interface CrosshairDotProps {
  className?: string;
}

/**
 * Crosshair registration-mark motif used on grid cell corners.
 * Always aria-hidden and pointer-events-none — purely decorative.
 *
 * Usage: position the parent `relative`, then place CrosshairDot at each
 * corner using translate-half classes:
 *   <CrosshairDot className="top-0 start-0 -translate-x-1/2 -translate-y-1/2" />
 */
export default function CrosshairDot({ className = '' }: CrosshairDotProps) {
  return (
    <span
      className={`absolute z-20 w-3 h-3 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border-strong" />
      <span className="absolute inset-y-0 start-1/2 w-px -translate-x-1/2 bg-border-strong" />
    </span>
  );
}
