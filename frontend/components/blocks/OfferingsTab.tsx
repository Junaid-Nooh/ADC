'use client';

import { useTranslations } from 'next-intl';
import SectionHeader from '../SectionHeader';
import ImageAccordion from './ImageAccordion';

const IMAGES: Record<number, string> = {
  0: '/images/arbitratead-offerings.png',
  1: '/images/arbitrateAD/arbitrate-about-1.png',
  2: '/images/arbitrateAD/arbitrate-about-2.png',
  3: '/images/arbitratead-about-right.png',
};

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

  return (
    <section className="relative page-x section-y-md border-b border-divider">
      <SectionHeader
        eyebrow={t('eyebrow')}
        title={t('title')}
        size="xl"
        titleClassName="max-w-[520px]"
        className="mb-10"
      />
      <ImageAccordion items={items} />
    </section>
  );
}
