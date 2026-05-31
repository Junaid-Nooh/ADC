'use client';

import Image from 'next/image';
import Carousel from '../Carousel';
import Badge from '../Badge';
import Button from '../Button';
import IconArrow from '../IconArrow';
import ImagePlaceholder from '../ImagePlaceholder';

export interface NewsEventItem {
  type: string;
  title: string;
  date: string;
  location: string;
  href?: string;
  imageSrc?: string;
}

interface LatestNewsEventsSectionProps {
  eyebrow: string;
  title: string;
  prevAriaLabel: string;
  nextAriaLabel: string;
  viewAllHref?: string;
  viewAllLabel?: string;  // must be i18n string; no default — caller must provide
  items: NewsEventItem[];
}

export default function LatestNewsEventsSection({
  eyebrow,
  title,
  prevAriaLabel,
  nextAriaLabel,
  viewAllHref,
  viewAllLabel,
  items,
}: LatestNewsEventsSectionProps) {
  return (
    <section className="section-y-md page-x overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-body-sm font-light text-foreground-subtle mb-2">{eyebrow}</p>
          <h2 className="text-display-1 font-normal">{title}</h2>
        </div>
        {viewAllHref && (
          <Button variant="outline-dark" size="sm" href={viewAllHref}>
            {viewAllLabel}
          </Button>
        )}
      </div>

      <Carousel ariaLabel={title} prevAriaLabel={prevAriaLabel} nextAriaLabel={nextAriaLabel} itemWidth={280}>
        {items.map((item, i) => (
          <a
            key={i}
            href={item.href ?? '#'}
            className="group flex flex-col shrink-0 w-[260px] snap-start"
          >
            <div className="relative overflow-hidden rounded-card mb-4 h-card-md">
              {item.imageSrc ? (
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="260px"
                />
              ) : (
                <ImagePlaceholder className="w-full h-full" label={item.type} />
              )}
              <Badge variant="glass-light" className="absolute top-3 start-3">
                {item.type}
              </Badge>
            </div>

            <h3 className="text-heading-1 font-bold text-foreground leading-snug flex-1 mb-4">
              {item.title}
            </h3>

            <div className="border-t border-divider pt-3 flex items-start justify-between">
              <div className="text-ui-md text-foreground-subtle leading-snug">
                <p>{item.date}</p>
                <p>{item.location}</p>
              </div>
              <span className="text-foreground-subtle group-hover:text-foreground transition-colors ms-3 mt-0.5 shrink-0">
                <IconArrow direction="end" size={12} />
              </span>
            </div>
          </a>
        ))}
      </Carousel>
    </section>
  );
}
