import Button from '../Button';

interface EmptyStateProps {
  /** Already-translated heading, e.g. "No open tenders match your filters". */
  title: string;
  /** Already-translated supporting line. */
  body?: string;
  /** Optional productive action — keeps a dead-end from feeling like a dead end. */
  cta?: { label: string; href: string };
}

/**
 * Composed editorial empty result for listings — when a feed is empty or a filter
 * yields nothing. Centred, generous, with a productive CTA rather than a bare
 * "no results" line. Token-only, no motion.
 */
export default function EmptyState({ title, body, cta }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center text-center gap-4 rounded-card bg-scrim-5 px-8 py-20">
      <h3 className="text-display-3 font-medium text-foreground max-w-xl">{title}</h3>
      {body && <p className="text-body-md font-light text-foreground-muted max-w-md">{body}</p>}
      {cta && (
        <Button variant="outline-dark" size="sm" href={cta.href} className="mt-2">
          {cta.label}
        </Button>
      )}
    </div>
  );
}
