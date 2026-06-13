import { getTranslations } from 'next-intl/server';
import HubPageTemplate from '@/components/templates/HubPageTemplate';
import StatsBar from '@/components/blocks/StatsBar';
import FeatureGrid from '@/components/blocks/FeatureGrid';
import CardGrid from '@/components/blocks/CardGrid';
import TestimonialGrid from '@/components/blocks/TestimonialGrid';
import SectionHeader from '@/components/SectionHeader';
import TierCard from '@/components/membership/TierCard';
import { MEMBERSHIP_TIERS } from '@/lib/membership-tiers';

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function MembershipOverviewPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'membership' });

  const joinHref = `/${locale}/membership/join`;

  const stats = [0, 1, 2].map((i) => ({
    label: t(`overview.stats.s${i}Label`),
    value: t(`overview.stats.s${i}Value`),
  }));

  const benefits = [0, 1, 2, 3].map((i) => ({
    title: t(`overview.benefits.b${i}Title`),
    body: t(`overview.benefits.b${i}Body`),
  }));

  const outcomes = [0, 1, 2].map((i) => ({
    id: `o${i}`,
    title: t(`overview.outcomes.o${i}Title`),
    body: t(`overview.outcomes.o${i}Body`),
    imageLabel: t(`overview.outcomes.o${i}ImageLabel`),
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
  }));

  return (
    <HubPageTemplate
      hero={{
        eyebrow: t('overview.hero.eyebrow'),
        title: t('overview.hero.title'),
        body: t('overview.hero.body'),
        cta: { label: t('overview.hero.joinCta'), href: joinHref },
        secondaryCta: { label: t('overview.hero.learnCta'), href: '#tiers' },
        imageLabel: t('overview.hero.imageLabel'),
      }}
      closingCta={{
        eyebrow: t('cta.eyebrow'),
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.primaryCta'), href: joinHref },
        secondaryCta: { label: t('cta.secondaryCta'), href: `/${locale}/contact` },
        variant: 'dark',
      }}
    >
      <StatsBar stats={stats} layout="grid" variant="light" ariaLabel={t('overview.stats.ariaLabel')} />

      <FeatureGrid
        header={{ eyebrow: t('overview.benefits.eyebrow'), title: t('overview.benefits.title') }}
        items={benefits}
        columns={4}
      />

      <CardGrid
        header={{ eyebrow: t('overview.outcomes.eyebrow'), title: t('overview.outcomes.title') }}
        items={outcomes}
        variant="news"
        columns={3}
      />

      {/* Membership tiers — signature section; tinted so the white cards lift */}
      <section id="tiers" className="page-x section-y-md bg-scrim-5">
        <SectionHeader
          eyebrow={t('overview.tiersSection.eyebrow')}
          title={t('overview.tiersSection.title')}
          body={t('overview.tiersSection.body')}
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MEMBERSHIP_TIERS.map((tier) => (
            <TierCard
              key={tier.id}
              id={tier.id}
              tagline={t(`tiers.${tier.id}.tagline`)}
              name={t(`tiers.${tier.id}.name`)}
              description={t(`tiers.${tier.id}.description`)}
              features={tier.featureKeys.map((k) => t(`tiers.${tier.id}.features.${k}`))}
              recommended={tier.recommended}
              recommendedLabel={t('tiers.recommendedBadge')}
              annualFeeLabel={t('tiers.annualFeeLabel')}
              priceTbcLabel={t('tiers.priceTbc')}
              priceTbcNote={t('tiers.priceTbcNote')}
              ctaLabel={t('tiers.applyCta', { tier: t(`tiers.${tier.id}.tagline`) })}
              ctaHref={`${joinHref}?tier=${tier.id}`}
            />
          ))}
        </div>
      </section>

      <TestimonialGrid
        header={{ eyebrow: t('overview.testimonials.eyebrow'), title: t('overview.testimonials.title') }}
        note={t('overview.testimonials.note')}
        items={testimonials}
      />

      <FeatureGrid
        header={{ eyebrow: t('overview.howItWorks.eyebrow'), title: t('overview.howItWorks.title') }}
        items={steps}
        columns={4}
        numbered
      />
    </HubPageTemplate>
  );
}
