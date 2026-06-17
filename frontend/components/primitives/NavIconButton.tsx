type NavIconButtonVariant = "bordered" | "ghost-dark" | "ghost" | "ghost-light";

interface NavIconButtonProps {
  onClick: () => void;
  ariaLabel: string;
  children: React.ReactNode;
  variant?: NavIconButtonVariant;
  className?: string;
  disabled?: boolean;
}

const VARIANTS: Record<NavIconButtonVariant, string> = {
  bordered:
    "w-9 h-9 border border-divider text-foreground-subtle hover:border-foreground hover:text-foreground",
  "ghost-dark":
    "w-11 h-11 bg-surface/10 hover:bg-surface/20 text-surface border-transparent",
  ghost:
    "w-11 h-11 text-foreground-subtle hover:text-foreground border-transparent hover:bg-scrim-5",
  "ghost-light":
    "w-11 h-11 bg-foreground/8 hover:bg-foreground/12 text-foreground border-transparent",
};

export default function NavIconButton({
  onClick,
  ariaLabel,
  children,
  variant = "bordered",
  className = "",
  disabled = false,
}: NavIconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      className={`rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-30 disabled:cursor-not-allowed ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
