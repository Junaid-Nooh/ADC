import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import {
  MasonryCardGrid,
  ProcessStepsSection,
  RequestInterestForm,
} from '@/components/blocks';
import type { MasonryCard } from '@/components/blocks';

// Placeholder tender imagery — real photography to be supplied (HUMAN-TASK).
const TENDER_IMAGES = [
  '/images/arbitratead-about-left.png',
  '/images/arbitratead-about-right.png',
  '/images/arbitrateAD/arbitrate-about-1.png',
  '/images/arbitrateAD/arbitrate-about-2.png',
  '/images/arbitratead-offerings.png',
  '/images/arbitrateAD/ab-role-bg.png',
];

export default async function GlobalTendersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'globalTendersHub' });

  // Illustrative sample tenders — text from i18n, no real feed (HUMAN-TASK).
  const items: MasonryCard[] = [0, 1, 2, 3, 4, 5].map((i) => ({
    id: `t${i}`,
    badge: t(`samples.s${i}Meta`),       // closing date → chip
    title: t(`samples.s${i}Title`),
    location: t(`samples.s${i}Tag0`),    // issuer region → pin
    image: TENDER_IMAGES[i],
    imageAlt: t(`samples.s${i}Title`),
    ctaLabel: t('listing.ctaFallback'),
    href: '#alerts',
  }));

  return (
    <ListingPageTemplate
      hero={{
        title: t('hero.title'),
        imageSrc: '/images/arbitratead-bg.png',
        imageLabel: 'Global tenders',
        cta: { label: t('alerts.title'), href: '#alerts' },
      }}
    >
      <MasonryCardGrid
        header={{ eyebrow: t('listing.eyebrow'), title: t('listing.title') }}
        items={items}
      />

      <ProcessStepsSection
        eyebrow={t('how.eyebrow')}
        title={t('how.title')}
        steps={[0, 1, 2].map((i) => ({ title: t(`how.s${i}Title`), body: t(`how.s${i}Body`), image: `/images/arbitratead-process-0${i + 1}.png` }))}
      />

      <RequestInterestForm
        id="alerts"
        eyebrow={t('alerts.eyebrow')}
        title={t('alerts.title')}
        body={t('alerts.body')}
        aside={{
          points: [0, 1, 2].map((i) => t(`alerts.point${i}`)),
          assurance: t('alerts.assurance'),
        }}
        submitLabel={t('alerts.submit')}
        success={{ title: t('alerts.successTitle'), body: t('alerts.successBody') }}
        requiredMsg={t('form.required')}
        invalidEmailMsg={t('form.invalidEmail')}
        fields={[
          { id: 'company', label: t('alerts.company'), required: true, autoComplete: 'organization' },
          { id: 'email', label: t('alerts.email'), type: 'email', required: true, autoComplete: 'email' },
          { id: 'sectors', label: t('alerts.sectors'), hint: t('alerts.sectorsHint'), placeholder: t('alerts.sectorsPlaceholder') },
        ]}
      />
    </ListingPageTemplate>
  );
}
