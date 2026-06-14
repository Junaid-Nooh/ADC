import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import {
  IllustrativeNotice,
  OpportunityListing,
  ProcessFlow,
  RequestInterestForm,
} from '@/components/blocks';
import type { OpportunityItem } from '@/components/OpportunityCard';

export default async function InternationalOpportunitiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'internationalOpportunities' });

  // Illustrative sample opportunities — text from i18n, no real feed (HUMAN-TASK).
  const items: OpportunityItem[] = [0, 1, 2, 3, 4, 5].map((i) => ({
    id: `o${i}`,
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
        imageSrc: '/images/placeholders/membership-apply-hero.png',
        imageLabel: 'International opportunities',
        cta: { label: t('register.title'), href: '#register' },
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
          { id: 'jv', label: t('listing.filterJv') },
          { id: 'partner', label: t('listing.filterPartner') },
          { id: 'entry', label: t('listing.filterEntry') },
        ]}
        filtersAriaLabel={t('listing.filtersAria')}
        empty={{
          title: t('listing.emptyTitle'),
          body: t('listing.emptyBody'),
          cta: { label: t('listing.emptyCta'), href: '#register' },
        }}
      />

      <ProcessFlow
        eyebrow={t('how.eyebrow')}
        title={t('how.title')}
        steps={[0, 1, 2].map((i) => ({ title: t(`how.s${i}Title`), body: t(`how.s${i}Body`) }))}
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
            id: 'market',
            label: t('register.market'),
            type: 'select',
            required: true,
            placeholder: t('register.marketPlaceholder'),
            options: [
              { value: 'india', label: t('register.marketIndia') },
              { value: 'china', label: t('register.marketChina') },
              { value: 'europe', label: t('register.marketEurope') },
              { value: 'gcc', label: t('register.marketGcc') },
              { value: 'other', label: t('register.marketOther') },
            ],
          },
          { id: 'objectives', label: t('register.objectives'), type: 'textarea', hint: t('register.objectivesHint'), placeholder: t('register.objectivesPlaceholder') },
        ]}
      />
    </ListingPageTemplate>
  );
}
