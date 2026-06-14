import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import {
  IllustrativeNotice,
  OpportunityListing,
  ProcessStepsSection,
  RequestInterestForm,
} from '@/components/blocks';
import type { OpportunityItem } from '@/components/OpportunityCard';

// Placeholder mission imagery — real photography to be supplied (HUMAN-TASK).
const MISSION_IMAGES = [
  '/images/arbitratead-about-left.png',
  '/images/arbitratead-about-right.png',
  '/images/arbitrateAD/arbitrate-about-1.png',
  '/images/arbitrateAD/arbitrate-about-2.png',
];

export default async function TradeMissionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'tradeMissions' });

  // Illustrative sample missions — text from i18n, no confirmed calendar (HUMAN-TASK).
  const items: OpportunityItem[] = [0, 1, 2, 3].map((i) => ({
    id: `m${i}`,
    type: t(`samples.s${i}Type`),
    title: t(`samples.s${i}Title`),
    meta: t(`samples.s${i}Meta`),
    tags: [t(`samples.s${i}Tag0`), t(`samples.s${i}Tag1`)],
    body: t('calendar.sampleBody'),
    category: t(`samples.s${i}Category`),
    image: MISSION_IMAGES[i],
    imageLabel: t(`samples.s${i}Title`),
  }));

  return (
    <ListingPageTemplate
      hero={{
        title: t('hero.title'),
        imageSrc: '/images/arbitrateAD/why-arbitrate-bg.png',
        imageLabel: 'Trade missions',
        cta: { label: t('register.title'), href: '#register' },
      }}
    >
      <IllustrativeNotice ariaLabel={t('notice.aria')}>{t('notice.text')}</IllustrativeNotice>

      <OpportunityListing
        items={items}
        ctaFallback={t('calendar.ctaFallback')}
        columns={3}
        allFilterId="all"
        filters={[
          { id: 'all', label: t('calendar.filterAll') },
          { id: 'confirmed', label: t('calendar.filterConfirmed') },
          { id: 'planned', label: t('calendar.filterPlanned') },
        ]}
        filtersAriaLabel={t('calendar.filtersAria')}
        empty={{
          title: t('calendar.emptyTitle'),
          body: t('calendar.emptyBody'),
          cta: { label: t('calendar.emptyCta'), href: '#register' },
        }}
      />

      <ProcessStepsSection
        eyebrow={t('expect.eyebrow')}
        title={t('expect.title')}
        steps={[0, 1, 2, 3].map((i) => ({ title: t(`expect.s${i}Title`), body: t(`expect.s${i}Body`), image: `/images/arbitratead-process-0${i + 1}.png` }))}
      />

      <RequestInterestForm
        id="register"
        eyebrow={t('register.eyebrow')}
        title={t('register.title')}
        body={t('register.body')}
        aside={{
          points: [0, 1, 2].map((i) => t(`register.point${i}`)),
          assurance: t('register.assurance'),
        }}
        submitLabel={t('register.submit')}
        success={{ title: t('register.successTitle'), body: t('register.successBody') }}
        requiredMsg={t('form.required')}
        invalidEmailMsg={t('form.invalidEmail')}
        fields={[
          { id: 'company', label: t('register.company'), required: true, autoComplete: 'organization' },
          { id: 'email', label: t('register.email'), type: 'email', required: true, autoComplete: 'email' },
          {
            id: 'mission',
            label: t('register.mission'),
            type: 'select',
            required: true,
            placeholder: t('register.missionPlaceholder'),
            options: [
              { value: 'germany', label: t('register.missionGermany') },
              { value: 'singapore', label: t('register.missionSingapore') },
              { value: 'india', label: t('register.missionIndia') },
              { value: 'china', label: t('register.missionChina') },
              { value: 'other', label: t('register.missionOther') },
            ],
          },
          { id: 'objectives', label: t('register.objectives'), type: 'textarea', hint: t('register.objectivesHint'), placeholder: t('register.objectivesPlaceholder') },
        ]}
      />
    </ListingPageTemplate>
  );
}
