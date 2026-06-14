import { getTranslations } from 'next-intl/server';
import HubPageTemplate from '@/components/templates/HubPageTemplate';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import ProcessStepsSection from '@/components/blocks/ProcessStepsSection';
import TestimonialSpotlight from '@/components/blocks/TestimonialSpotlight';
import MembershipComparison from '@/components/blocks/MembershipComparison';
import { MEMBERSHIP_TIERS, MEMBERSHIP_FEATURES, FEATURE_GROUPS, tierIncludesFeature } from '@/lib/membership-tiers';

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function MembershipOverviewPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'membership' });

  const joinHref = `/${locale}/membership/join`;

  // Placeholder imagery — curated set in /images/placeholders; see HUMAN-TASKS for real photography
  const outcomeImages = [
    '/images/placeholders/membership-outcome-2.png',
    '/images/placeholders/membership-step-2.png',
    '/images/placeholders/membership-step-3.png',
    '/images/placeholders/membership-outcome-3.png',
    '/images/placeholders/membership-outcome-1.png',
  ];

  const outcomes = [0, 1, 2, 3, 4].map((i) => ({
    title: t(`overview.outcomes.o${i}Title`),
    body: t(`overview.outcomes.o${i}Body`),
    image: outcomeImages[i],
  }));

  const testimonials = [0, 1, 2].map((i) => ({
    quote: t(`overview.testimonials.t${i}Quote`),
    name: t(`overview.testimonials.t${i}Name`),
    role: t(`overview.testimonials.t${i}Role`),
    sector: t(`overview.testimonials.t${i}Sector`),
  }));

  const steps = [0, 1, 2, 3].map((i) => ({
    title: t(`overview.howItWorks.s${i}Title`),
    body: t(`overview.howItWorks.s${i}Body`),
    image: `/images/placeholders/membership-step-${i + 1}.png`,
  }));

  // Comparison matrix: tier columns + capability rows grouped by theme.
  const comparisonTiers = MEMBERSHIP_TIERS.map((tier) => ({
    id: tier.id,
    tagline: t(`tiers.${tier.id}.tagline`),
    name: t(`tiers.${tier.id}.name`),
    description: t(`tiers.${tier.id}.description`),
    recommended: tier.recommended,
    ctaLabel: t('tiers.applyCta', { tier: t(`tiers.${tier.id}.tagline`) }),
    ctaHref: `${joinHref}?tier=${tier.id}`,
  }));

  const comparisonGroups = FEATURE_GROUPS.map((groupKey) => ({
    label: t(`tiers.groups.${groupKey}`),
    features: MEMBERSHIP_FEATURES.filter((f) => f.group === groupKey).map((feature) => ({
      label: t(`tiers.features.${feature.key}`),
      included: {
        standard: tierIncludesFeature('standard', feature),
        advanced: tierIncludesFeature('advanced', feature),
        corporate: tierIncludesFeature('corporate', feature),
      },
    })),
  }));

  return (
    <HubPageTemplate
      heroSize="full"
      hero={{
        showCrosshair: true,
        title: t('overview.hero.title'),
        cta: { label: t('overview.hero.joinCta'), href: joinHref },
        imageLabel: t('overview.hero.imageLabel'),
        // Placeholder — curated set; see HUMAN-TASKS for real membership photography
        imageSrc: '/images/placeholders/membership-hero.png',
      }}
      closingCta={{
        eyebrow: t('cta.eyebrow'),
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.primaryCta'), href: joinHref },
        secondaryCta: { label: t('cta.secondaryCta'), href: `/${locale}/contact` },
        images: [
          '/images/placeholders/membership-closing-1.png',
          '/images/placeholders/membership-closing-2.png',
          '/images/placeholders/membership-closing-3.png',
        ],
      }}
    >
      {/* Leads the page: member voices as a type-led editorial spotlight.
          Replaces the old vanity stat strip (which duplicated the hero copy). */}
      <TestimonialSpotlight
        title={t('overview.testimonials.title')}
        body={t('overview.testimonials.body')}
        items={testimonials}
        prevAriaLabel={t('overview.testimonials.prevAria')}
        nextAriaLabel={t('overview.testimonials.nextAria')}
      />

      <KeyStrengthsSection
        eyebrow={t('overview.outcomes.eyebrow')}
        title={t('overview.outcomes.title')}
        items={outcomes}
      />

      {/* Membership tiers — signature section. An editorial comparison matrix
          (feature rows × tier columns); the recommended tier reads through a
          quiet brand-tinted column + badge, never a SaaS-style bordered box. */}
      <MembershipComparison
        id="tiers"
        eyebrow={t('overview.tiersSection.eyebrow')}
        title={t('overview.tiersSection.title')}
        body={t('overview.tiersSection.body')}
        recommendedLabel={t('tiers.recommendedBadge')}
        includedAria={t('tiers.includedAria')}
        notIncludedAria={t('tiers.notIncludedAria')}
        caption={t('tiers.comparisonCaption')}
        tiers={comparisonTiers}
        groups={comparisonGroups}
      />

      <ProcessStepsSection
        eyebrow={t('overview.howItWorks.eyebrow')}
        title={t('overview.howItWorks.title')}
        steps={steps}
      />
    </HubPageTemplate>
  );
}
