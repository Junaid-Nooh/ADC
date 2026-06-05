interface NavIconButtonProps {
  onClick: () => void;
  ariaLabel: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Circular icon navigation button — used for carousel prev/next controls.
 * Extracted from the duplicated inline pattern in Carousel and section gutters.
 */
export default function NavIconButton({
  onClick,
  ariaLabel,
  children,
  className = "",
}: NavIconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`w-9 h-9 rounded-full border border-divider flex items-center justify-center text-foreground-subtle hover:border-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${className}`}
    >
      {children}
    </button>
  );
}
