import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import {
  IllustrativeNotice,
  OpportunityListing,
  ProcessStepsSection,
  RequestInterestForm,
} from '@/components/blocks';
import type { OpportunityItem } from '@/components/OpportunityCard';

export default async function GlobalTendersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'globalTendersHub' });

  // Illustrative sample tenders — text from i18n, no real feed (HUMAN-TASK).
  const items: OpportunityItem[] = [0, 1, 2, 3, 4, 5].map((i) => ({
    id: `t${i}`,
    type: t(`samples.s${i}Type`),
    title: t(`samples.s${i}Title`),
    meta: t(`samples.s${i}Meta`),
    tags: [t(`samples.s${i}Tag0`), t(`samples.s${i}Tag1`)],
    body: t('listing.sampleBody'),
    category: t(`samples.s${i}Category`),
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
      <IllustrativeNotice ariaLabel={t('notice.aria')}>{t('notice.text')}</IllustrativeNotice>

      <OpportunityListing
        items={items}
        ctaFallback={t('listing.ctaFallback')}
        columns={3}
        allFilterId="all"
        search={{ placeholder: t('listing.searchPlaceholder'), ariaLabel: t('listing.searchAria') }}
        filters={[
          { id: 'all', label: t('listing.filterAll') },
          { id: 'gov', label: t('listing.filterGov') },
          { id: 'soe', label: t('listing.filterSoe') },
          { id: 'corp', label: t('listing.filterCorp') },
        ]}
        filtersAriaLabel={t('listing.filtersAria')}
        empty={{
          title: t('listing.emptyTitle'),
          body: t('listing.emptyBody'),
          cta: { label: t('listing.emptyCta'), href: '#alerts' },
        }}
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
