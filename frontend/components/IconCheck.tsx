interface IconCheckProps {
  size?: number;
  className?: string;
}

/**
 * Checkmark glyph — stroke uses `currentColor` so the parent controls colour.
 * Decorative only (always `aria-hidden`); pair with sr-only text where the tick
 * conveys meaning. Mirrors the single-icon convention of `IconArrow`.
 */
export default function IconCheck({ size = 14, className = '' }: IconCheckProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 7.5L6 10.5L11 4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
