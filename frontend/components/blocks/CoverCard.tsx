import Image from 'next/image';
import Link from 'next/link';
import IconArrow from '@/components/IconArrow';
import Badge from '@/components/Badge';

export interface CoverCardItem {
  id: string;
  title: string;
  /** Type/category tag (e.g. "Economic Bulletin", "Annual Report"). */
  type?: string;
  /** Pre-formatted date (e.g. "May 2025"). */
  date?: string;
  /** Pre-localized page count (e.g. "48 pages"). */
  pageCount?: string;
  /** Portrait cover artwork. */
  image: string;
  imageAlt?: string;
  href: string;
  /** Facet values for live filtering (facetId → values). */
  facets?: Record<string, string[]>;
}

interface CoverCardProps {
  item: CoverCardItem;
  /** Localized read-link label (e.g. "View publication"). */
  readLinkLabel: string;
}

/**
 * Cover card — the portrait "publication/report" treatment: a tall `aspect-[3/4]`
 * cover, a type tag, the title, and a `date · {n} pages` meta line, linking to the
 * item page (download lives there). Borderless (lift via the cover + the tag's
 * shadow, never a hairline edge). Server-renderable; `CoverCardGrid` owns motion.
 * Token-only, RTL-safe.
 */
export default function CoverCard({ item, readLinkLabel }: CoverCardProps) {
  const meta = [item.date, item.pageCount].filter(Boolean).join(' · ');

  return (
    <Link
      href={item.href}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-media"
      aria-label={item.title}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-media shadow-card transition-shadow group-hover:shadow-card-hover">
        <Image
          src={item.image}
          alt={item.imageAlt || item.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover object-center"
        />
        {item.type && (
          <span className="absolute top-3 start-3">
            <Badge variant="category" className="shadow-card">{item.type}</Badge>
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2 pt-5">
        <h3 className="text-heading-1 font-medium text-foreground transition-colors group-hover:text-brand">
          {item.title}
        </h3>
        {meta && <p className="text-body-sm text-foreground-subtle">{meta}</p>}
        <span className="mt-1 inline-flex items-center gap-1.5 text-body-sm font-medium text-brand-accent">
          {readLinkLabel}
          <IconArrow
            direction="end"
            size={12}
            className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
