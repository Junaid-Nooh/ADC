interface IllustrativeNoticeProps {
  /** Already-translated notice text, e.g. "Illustrative examples — not live opportunities." */
  children: React.ReactNode;
  /** Accessible label for the notice region. */
  ariaLabel?: string;
}

/**
 * Honest placeholder banner. Sits above any listing that renders sample/illustrative
 * items so visitors never mistake them for live, actionable opportunities. The
 * brand-accent start border is identity (not a section divider). Token-only, RTL-safe,
 * no motion. Pair every use with a HUMAN-TASK to wire the real feed.
 */
export default function IllustrativeNotice({ children, ariaLabel }: IllustrativeNoticeProps) {
  return (
    <div className="page-x pt-12">
      <p
        role="note"
        aria-label={ariaLabel}
        className="rounded-card bg-scrim-5 border-s-2 border-brand ps-5 pe-5 py-4 text-body-sm text-foreground-muted"
      >
        {children}
      </p>
    </div>
  );
}
