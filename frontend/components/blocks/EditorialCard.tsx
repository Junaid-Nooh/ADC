import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import IconArrow from '@/components/IconArrow';
import Badge from '@/components/Badge';
import type { EditorialCardFields } from '@/lib/editorial-variants';

export interface EditorialCardItem {
  id: string;
  /** Big date kicker, pre-formatted by the page (e.g. "3 Jun 2026"). */
  date?: string;
  /** Type/category → small chip overlaid on the image. */
  type?: string;
  title: string;
  image: string;
  imageAlt?: string;
  /** Attribution name; rendered as "by {author}" when fields.author. */
  author?: string;
  /** Short excerpt / standfirst. */
  excerpt?: string;
  /** e.g. "4 min read", pre-localized. */
  readingTime?: string;
  /** Place line for events. */
  location?: string;
  href: string;
  /** Facet values for live filtering (facetId → values). */
  facets?: Record<string, string[]>;
}

export interface EditorialCardProps {
  item: EditorialCardItem;
  /** From the variant — which metadata fields actually render. */
  fields: EditorialCardFields;
  /** Localized "by" label (i18n resolved in the page). */
  authorLabel: string;
  /** Localized read-link label (e.g. "Read article"). */
  readLinkLabel: string;
  /** 'lg' (two-up) renders display-scale title; 'md' (three-up) is tighter. */
  size?: 'md' | 'lg';
}

/**
 * Editorial listing card — the awwwards-style "broadsheet" treatment: a wide
 * `aspect-[3/2]` image over a big date kicker, a display-scale headline, an
 * optional "by {author}" attribution, a short excerpt, a foot meta row
 * (reading time / location), and a "→ {read}" link. Which fields render is
 * driven entirely by the variant's `fields` map — the same card reads as a
 * news story, a publication, or an event without per-page forking.
 *
 * Borderless by design (lift via image + the type chip's shadow, never a
 * hairline card edge). Server-renderable; the grid owns the entrance motion.
 * Token-only, RTL-safe (logical `start-*`/`gap`, `rtl:` arrow flip).
 */
export default function EditorialCard({
  item,
  fields,
  authorLabel,
  readLinkLabel,
  size = 'lg',
}: EditorialCardProps) {
  const titleClass =
    size === 'lg'
      ? 'text-display-2 lg:text-display-1'
      : 'text-display-3';
  const showFoot =
    (fields.readingTime && item.readingTime) || (fields.location && item.location);

  return (
    <Link
      href={item.href}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-media"
      aria-label={item.title}
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-media">
        <Image
          src={item.image}
          alt={item.imageAlt || item.title}
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover object-center"
        />
        {fields.type && item.type && (
          <span className="absolute top-3 start-3">
            <Badge variant="category" className="shadow-card">{item.type}</Badge>
          </span>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-5">
        {fields.date && item.date && (
          <p className="text-body-sm font-light text-brand">{item.date}</p>
        )}

        <h3 className={`${titleClass} font-medium text-foreground transition-colors group-hover:text-brand`}>
          {item.title}
        </h3>

        {fields.author && item.author && (
          <p className="text-body-sm text-foreground-subtle">
            {authorLabel} <span className="text-foreground-muted">{item.author}</span>
          </p>
        )}

        {fields.excerpt && item.excerpt && (
          <p className="text-body-md font-light leading-relaxed text-foreground-muted line-clamp-2">
            {item.excerpt}
          </p>
        )}

        {showFoot && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-body-sm text-foreground-subtle">
            {fields.location && item.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} strokeWidth={1.5} className="shrink-0" />
                {item.location}
              </span>
            )}
            {fields.readingTime && item.readingTime && <span>{item.readingTime}</span>}
          </div>
        )}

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
