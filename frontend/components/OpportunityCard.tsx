import Image from 'next/image';
import Link from 'next/link';
import ImagePlaceholder from './ImagePlaceholder';
import Badge from './Badge';
import IconArrow from './IconArrow';

/**
 * One listing item shape for tenders, opportunities, and trade missions.
 * `image` is optional: present → calendar/mission card (media-led); absent →
 * text-led opportunity/tender row. `category` is the facet the filter bar toggles on.
 */
export interface OpportunityItem {
  id: string;
  /** Badge label — tender type / opportunity type / mission status. */
  type: string;
  title: string;
  /** Right-aligned meta on the top row (e.g. "Deadline 30 Jun 2026"). */
  meta?: string;
  /** Region / sector / market chips. */
  tags?: string[];
  body?: string;
  href?: string;
  ctaLabel?: string;
  /** Optional media — turns the row into a mission/calendar card. */
  image?: string;
  imageLabel?: string;
  /** Filter facet the chip row matches against. */
  category?: string;
}

function Wrap({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) {
  if (href) return <Link href={href} className={className}>{children}</Link>;
  return <div className={className}>{children}</div>;
}

interface OpportunityCardProps extends Omit<OpportunityItem, 'id'> {
  ctaFallback: string;
}

export default function OpportunityCard({
  type,
  title,
  meta,
  tags,
  body,
  href,
  ctaLabel,
  image,
  imageLabel,
  ctaFallback,
}: OpportunityCardProps) {
  return (
    <Wrap
      href={href}
      className="group flex h-full flex-col rounded-card overflow-hidden bg-surface shadow-card hover:shadow-card-hover transition-shadow"
    >
      {image && (
        <div className="h-card-md relative shrink-0">
          <Image src={image} alt={imageLabel ?? title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        </div>
      )}
      {!image && imageLabel && (
        <div className="h-card-sm relative shrink-0">
          <ImagePlaceholder className="h-full" label={imageLabel} />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <Badge variant="default">{type}</Badge>
          {meta && <span className="text-ui-sm text-foreground-subtle text-end shrink-0">{meta}</span>}
        </div>

        <h3 className="text-heading-1 font-medium leading-snug text-foreground group-hover:text-brand transition-colors">
          {title}
        </h3>

        {tags && tags.length > 0 && (
          <ul className="flex flex-wrap gap-2 mt-4">
            {tags.map((tag) => (
              <li key={tag} className="text-badge text-foreground-muted bg-scrim-5 rounded-pill px-2.5 py-1">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {body && <p className="text-body-md font-light text-foreground-muted mt-4">{body}</p>}

        {href && (
          <span className="inline-flex items-center gap-1.5 text-body-sm text-brand-accent mt-auto pt-6">
            {ctaLabel ?? ctaFallback}
            <IconArrow direction="end" size={12} />
          </span>
        )}
      </div>
    </Wrap>
  );
}
