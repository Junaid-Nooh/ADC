'use client';

import { useTranslations } from 'next-intl';
import Carousel from './Carousel';

const IMAGES: Record<number, string> = {
  0: '/images/arbitratead-process-02.png',
  1: '/images/arbitrateAD/arbitrate-about-1.png',
  2: '/images/arbitrateAD/arbitrate-about-2.png',
  3: '/images/arbitratead-process-01.png',
};

export default function EventsCarousel() {
  const t = useTranslations('arbitratead.events');

  return (
    <section className="section-y-md border-b border-divider">
      <div className="page-x flex items-end justify-between mb-8">
        <div>
          <p className="text-body-sm text-foreground-subtle mb-2">{t('eyebrow')}</p>
          <h2 className="text-display-1">{t('title')}</h2>
        </div>
      </div>

      <Carousel ariaLabel={t('title')} itemWidth={280}>
        {([0, 1, 2, 3] as const).map((i) => (
          <a
            key={i}
            href="#"
            className="group flex flex-col shrink-0 w-[260px] snap-start"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGES[i]}
              alt=""
              className="w-full rounded-card object-cover mb-4 h-[168px]"
            />

            <h4 className="text-heading-1 font-bold text-foreground leading-snug mb-3 flex-1">
              {t(`event${i}Title`)}
            </h4>

            <div className="flex items-center justify-between">
              <p className="text-ui-md text-foreground-subtle leading-none">
                {t(`event${i}Date`)}
                <span className="mx-1.5">·</span>
                {t(`event${i}Location`)}
              </p>
              <span className="text-body-sm text-foreground-subtle group-hover:text-foreground transition-colors ms-3" aria-hidden="true">
                →
              </span>
            </div>
          </a>
        ))}
      </Carousel>
    </section>
  );
}
