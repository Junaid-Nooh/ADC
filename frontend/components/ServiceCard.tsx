import type { ReactNode } from 'react';
import IconArrow from '@/components/IconArrow';
import SpotlightCard from '@/components/primitives/SpotlightCard';

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' } as const;

export interface ServiceCardItem {
  /** Lucide (or system) icon node — sized by the card, so pass it without a size. Decorative. */
  icon: ReactNode;
  /** Category label — doubles as the single filter facet value in the grid. */
  category: string;
  title: string;
  body: string;
  /** External destination — opens in a new tab. */
  href: string;
}

interface ServiceCardProps extends ServiceCardItem {
  /** sr-only suffix announcing the link opens externally. */
  newTabLabel: string;
}

/**
 * Icon-led service tile — a single external click target: icon chip → category →
 * title → description → trailing arrow, on a lifted surface (no hairline edge, the
 * anti-grey-box treatment). Presentational only; the grid owns layout + stagger
 * motion. Token-only, RTL-safe.
 */
export default function ServiceCard({ icon, category, title, body, href, newTabLabel }: ServiceCardProps) {
  return (
    <SpotlightCard
      spotlightColor="rgba(0,130,240,0.08)"
      className="rounded-card bg-surface shadow-card transition-shadow hover:shadow-card-hover"
    >
      <a
        href={href}
        {...EXTERNAL}
        className="group relative z-[2] flex w-full flex-col p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        <span
          aria-hidden="true"
          className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-card bg-scrim-5 text-foreground-subtle [&>svg]:h-6 [&>svg]:w-6"
        >
          {icon}
        </span>
        <p className="mb-2 text-ui-md text-foreground-subtle">{category}</p>
        <h3 className="mb-3 text-heading-1 font-medium text-foreground">{title}</h3>
        <p className="mb-6 text-body-sm text-foreground-muted">{body}</p>
        <span className="mt-auto inline-flex items-center text-foreground-subtle transition-colors group-hover:text-brand">
          <IconArrow
            direction="northeast"
            size={14}
            className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
          />
        </span>
        <span className="sr-only">{newTabLabel}</span>
      </a>
    </SpotlightCard>
  );
}
