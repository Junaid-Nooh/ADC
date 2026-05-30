'use client';

import { useTranslations } from 'next-intl';
import Carousel from '../Carousel';
import Badge from '../Badge';
import Button from '../Button';
import IconArrow from '../IconArrow';
import ImagePlaceholder from '../ImagePlaceholder';

interface EventsCarouselProps {
  viewAllHref?: string;
}

export default function EventsCarousel({ viewAllHref }: EventsCarouselProps) {
  const t = useTranslations('arbitratead.events');

  return (
    <section className="section-y-md border-b border-divider">
      <div className="page-x flex items-end justify-between mb-8">
        <div>
          <p className="text-body-sm text-foreground-subtle mb-2">{t('eyebrow')}</p>
          <h2 className="text-display-1">{t('title')}</h2>
        </div>
        {viewAllHref && (
          <Button variant="outline-dark" size="sm" href={viewAllHref}>
            {t('viewAll')}
          </Button>
        )}
      </div>

      <Carousel ariaLabel={t('title')} itemWidth={280}>
        {([0, 1, 2, 3] as const).map((i) => (
          <a
            key={i}
            href="/"
            className="group flex flex-col shrink-0 w-[260px] snap-start"
          >
            <div className="relative overflow-hidden rounded-card mb-4 h-[168px]">
              <ImagePlaceholder
                className="w-full h-full"
                label={t(`event${i}Type`)}
              />
              <Badge variant="glass-light" className="absolute bottom-3 start-3">
                {t(`event${i}Type`)}
              </Badge>
            </div>

            <h4 className="text-heading-1 font-bold text-foreground leading-snug mb-3 flex-1">
              {t(`event${i}Title`)}
            </h4>

            <div className="flex items-center justify-between">
              <p className="text-ui-md text-foreground-subtle leading-none">
                {t(`event${i}Date`)}
                <span className="mx-1.5">·</span>
                {t(`event${i}Location`)}
              </p>
              <span className="text-foreground-subtle group-hover:text-foreground transition-colors ms-3">
                <IconArrow direction="end" size={12} />
              </span>
            </div>
          </a>
        ))}
      </Carousel>
    </section>
  );
}
