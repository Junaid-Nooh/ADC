interface IconStarProps {
  size?: number;
  className?: string;
}

/**
 * Four-point star / sparkle glyph — uses `currentColor` so the parent controls
 * colour. Decorative only (always `aria-hidden`). The brand's list-bullet motif;
 * mirrors the single-icon convention of `IconArrow` / `IconCheck`.
 */
export default function IconStar({ size = 12, className = '' }: IconStarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" fill="currentColor" />
    </svg>
  );
}
