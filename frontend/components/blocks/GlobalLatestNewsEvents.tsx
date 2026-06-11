import { getTranslations } from 'next-intl/server';
import LatestNewsEventsSection from './LatestNewsEventsSection';

const IMAGES = [
  '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png',
  '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png',
  '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
  '/images/arbitrateAD/events/event-business-connect-london-118928.png',
  // '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png',
  // '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png',
  // '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
  // '/images/arbitrateAD/events/event-business-connect-london-118928.png',
] as const;

interface GlobalLatestNewsEventsProps {
  locale: string;
  eyebrow?: string;
}

export default async function GlobalLatestNewsEvents({
  locale,
  eyebrow,
}: GlobalLatestNewsEventsProps) {
  const t = await getTranslations({ locale, namespace: 'common' });

  return (
    <LatestNewsEventsSection
      eyebrow={eyebrow ?? t('latestEvents.eyebrow')}
      title={t('latestEvents.title')}
      prevAriaLabel={t('carousel.prev')}
      nextAriaLabel={t('carousel.next')}
      items={IMAGES.map((img, i) => ({
        type: t(`latestEvents.item${i}Type`),
        title: t(`latestEvents.item${i}Title`),
        date: t(`latestEvents.item${i}Date`),
        location: t(`latestEvents.item${i}Location`),
        href: `/${locale}/whats-on/events`,
        imageSrc: img,
      }))}
    />
  );
}
