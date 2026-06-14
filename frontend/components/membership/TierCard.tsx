import Badge from '@/components/Badge';
import Button from '@/components/Button';
import type { MembershipTierId } from '@/lib/membership-tiers';

interface TierCardProps {
  id: MembershipTierId;
  /** Short label above the name, e.g. "Standard". */
  tagline: string;
  /** Full tier name, e.g. "Standard Membership". Rendered as an <h3>. */
  name: string;
  description: string;
  /** Already-translated feature labels. */
  features: string[];
  recommended?: boolean;
  recommendedLabel: string;
  annualFeeLabel: string;
  /** Honest TBC placeholder — never a price number. */
  priceTbcLabel: string;
  priceTbcNote?: string;
  /** Already-translated CTA label (plain text, no arrows). */
  ctaLabel: string;
  ctaHref: string;
}

function Tick() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 mt-0.5 text-brand">
      <path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Membership tier card — consumes a tier from `lib/membership-tiers.ts`. Pricing
 * is shown as an honest "to be confirmed" placeholder, never a number. The
 * recommended tier carries a brand border + badge; the CTA preselects the tier
 * on the Join page via the supplied `?tier=` href.
 */
export default function TierCard({
  tagline,
  name,
  description,
  features,
  recommended = false,
  recommendedLabel,
  annualFeeLabel,
  priceTbcLabel,
  priceTbcNote,
  ctaLabel,
  ctaHref,
}: TierCardProps) {
  return (
    <div
      className={`group relative flex flex-col h-full rounded-card p-8 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-card-hover ${
        recommended
          ? 'bg-surface-raised border border-brand ring-1 ring-brand/20 shadow-card-hover'
          : 'bg-surface shadow-card'
      }`}
    >
      {recommended && (
        <span className="absolute -top-3 start-8">
          <Badge variant="brand">{recommendedLabel}</Badge>
        </span>
      )}

      <p className={`text-ui-md ${recommended ? 'text-brand' : 'text-foreground-subtle'} mb-2`}>{tagline}</p>
      <h3 className="text-display-3 font-medium text-foreground mb-3">{name}</h3>
      <p className="text-body-sm text-foreground-muted mb-6">{description}</p>

      {/* Pricing is deliberately quiet — a caption, not a slab. The tier name and
          feature list lead; accent stays on the Recommended border/badge + CTA. */}
      <p className="text-ui-md text-foreground-subtle mb-6">
        {annualFeeLabel}: <span className="text-foreground-muted">{priceTbcLabel}</span>
        {priceTbcNote && <span className="block mt-1 text-ui-sm">{priceTbcNote}</span>}
      </p>

      <ul className="flex flex-col gap-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-body-sm text-foreground-muted">
            <Tick />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <Button variant={recommended ? 'brand' : 'outline-dark'} size="md" href={ctaHref} className="w-full">
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
