'use client';

import { useTranslations } from 'next-intl';
import HubOfferingsSection from './HubOfferingsSection';

const IMAGES: Record<number, string> = {
  0: '/images/arbitratead-offerings.png',
  1: '/images/arbitrateAD/arbitrate-about-1.png',
  2: '/images/arbitrateAD/arbitrate-about-2.png',
  3: '/images/arbitratead-about-right.png',
};

/**
 * arbitrateAD's offerings section — a thin namespace wrapper over the generalised
 * `HubOfferingsSection`. Maps the `arbitratead.offerings` keys; the layout lives in
 * the shared block (see PATTERN-LEDGER: OfferingsTab → HubOfferingsSection).
 */
export default function OfferingsTab() {
  const t = useTranslations('arbitratead.offerings');

  const items = ([0, 1, 2, 3] as const).map((i) => ({
    title: t(`tab${i}`),
    body: t(`panel${i}Body`),
    features: [t(`panel${i}Feature0`), t(`panel${i}Feature1`), t(`panel${i}Feature2`)],
    image: IMAGES[i],
    ctaLabel: t(`panel${i}Cta`),
    secondaryLabel: t('learnMore'),
  }));

  return <HubOfferingsSection header={{ eyebrow: t('eyebrow'), title: t('title') }} items={items} />;
}
