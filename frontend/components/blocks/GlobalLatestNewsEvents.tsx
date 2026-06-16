import { getTranslations } from 'next-intl/server';
import LatestNewsEventsSection from './LatestNewsEventsSection';

// Atmospheric stand-ins — real ADCCI photography to be supplied (HUMAN-TASK).
// Cycled across the cards so adjacent cards don't repeat.
const IMAGES = [
  '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png',
  '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png',
  '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
  '/images/arbitrateAD/events/event-business-connect-london-118928.png',
  '/images/home/event-summit-01.png',
  '/images/home/event-summit-02.png',
  '/images/home/event-summit-03.png',
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
] as const;

/** Cards shown in the homepage rail (matches the carousel's 8-item cap). */
const ITEM_COUNT = 8;

interface GlobalLatestNewsEventsProps {
  locale: string;
  eyebrow?: string;
  /** Optional "View all" link shown at the top-end of the rail (beside the line). */
  viewAllHref?: string;
  viewAllLabel?: string;
}

export default async function GlobalLatestNewsEvents({
  locale,
  eyebrow,
  viewAllHref,
  viewAllLabel,
}: GlobalLatestNewsEventsProps) {
  const t = await getTranslations({ locale, namespace: 'common' });

  return (
    <LatestNewsEventsSection
      eyebrow={eyebrow ?? t('latestEvents.eyebrow')}
      title={t('latestEvents.title')}
      prevAriaLabel={t('carousel.prev')}
      nextAriaLabel={t('carousel.next')}
      viewAllHref={viewAllHref}
      viewAllLabel={viewAllLabel}
      showCrosshair={false}
      fullHeight={false}
      items={Array.from({ length: ITEM_COUNT }, (_, i) => ({
        type: t(`latestEvents.item${i}Type`),
        title: t(`latestEvents.item${i}Title`),
        date: t(`latestEvents.item${i}Date`),
        location: t(`latestEvents.item${i}Location`),
        href: `/${locale}/whats-on/events`,
        imageSrc: IMAGES[i % IMAGES.length],
      }))}
    />
  );
}
