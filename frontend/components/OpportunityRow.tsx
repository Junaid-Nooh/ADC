import Link from 'next/link';
import Badge from './Badge';
import IconArrow from './IconArrow';
import type { OpportunityItem } from './OpportunityCard';

function Wrap({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) {
  if (href) return <Link href={href} className={className}>{children}</Link>;
  return <div className={className}>{children}</div>;
}

interface OpportunityRowProps extends Omit<OpportunityItem, 'id' | 'image' | 'imageLabel'> {
  ctaFallback: string;
  /** Position in the rendered list — drives the faint ordinal. */
  index: number;
}

/**
 * Editorial ledger row — the awwwards "list as a table" treatment for the Connect
 * listing: an oversized faint ordinal, a quiet type/market kicker, a display-scale
 * title that warms to brand on hover, and an end-aligned deadline + arrow that
 * nudges forward. Borderless; the only line is the row rule supplied by the
 * caller's `<li>`. Token-only, RTL-safe (logical props; arrow nudge mirrors).
 */
export default function OpportunityRow({
  type,
  title,
  meta,
  tags,
  body,
  href,
  ctaLabel,
  ctaFallback,
  index,
}: OpportunityRowProps) {
  return (
    <Wrap
      href={href}
      className="group grid grid-cols-1 items-baseline gap-x-6 gap-y-5 py-8 lg:grid-cols-[5rem_minmax(0,1fr)_auto] lg:gap-x-10 lg:py-10"
    >
      <span className="text-display-3 font-light leading-none tabular-nums text-foreground/15 transition-colors group-hover:text-brand/40">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="default">{type}</Badge>
          {tags && tags.length > 0 && (
            <span className="text-ui-sm text-foreground-subtle">{tags.join(' · ')}</span>
          )}
        </div>

        <h3 className="text-display-3 font-medium leading-tight text-foreground mt-4 transition-colors group-hover:text-brand">
          {title}
        </h3>

        {body && <p className="text-body-md font-light text-foreground-muted mt-3 max-w-2xl">{body}</p>}
      </div>

      <div className="flex items-center justify-between gap-6 lg:flex-col lg:items-end lg:justify-start lg:gap-4 lg:text-end">
        {meta && <span className="text-ui-sm text-foreground-subtle">{meta}</span>}
        {href && (
          <span className="inline-flex items-center gap-1.5 text-body-sm text-brand-accent">
            {ctaLabel ?? ctaFallback}
            <IconArrow
              direction="end"
              size={12}
              className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            />
          </span>
        )}
      </div>
    </Wrap>
  );
}
