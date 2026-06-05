type NavIconButtonVariant = "bordered" | "ghost-dark";

interface NavIconButtonProps {
  onClick: () => void;
  ariaLabel: string;
  children: React.ReactNode;
  variant?: NavIconButtonVariant;
  className?: string;
}

const VARIANTS: Record<NavIconButtonVariant, string> = {
  bordered:
    "w-9 h-9 border border-divider text-foreground-subtle hover:border-foreground hover:text-foreground",
  "ghost-dark":
    "w-11 h-11 bg-surface/10 hover:bg-surface/20 text-surface border-transparent",
};

export default function NavIconButton({
  onClick,
  ariaLabel,
  children,
  variant = "bordered",
  className = "",
}: NavIconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
