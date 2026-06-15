import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { HubOfferingsSection, KeyStrengthsSection, StatsBar } from '@/components/blocks';

export default async function ConnectHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'connect' });
  const L = (p: string) => `/${locale}${p}`;

  return (
    <HubPageTemplate
      heroSize="full"
      hero={{
        title: t('hero.title'),
        cta: { label: t('cluster.lead.ctaLabel'), href: L('/grow/connect/matchmaking') },
        imageSrc: '/images/placeholders/membership-hero.png',
        imageLabel: 'Connect and Grow',
        showCrosshair: true,
        crosshairVertical: true,
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.joinCta'), href: L('/membership/join') },
        secondaryCta: { label: t('cta.contactCta'), href: L('/contact') },
      }}
    >
      <HubOfferingsSection
        header={{ eyebrow: t('cluster.eyebrow'), title: t('cluster.title'), body: t('cluster.body') }}
        items={[
          {
            title: t('cluster.lead.title'),
            body: t('cluster.lead.body'),
            features: [t('cluster.lead.f0'), t('cluster.lead.f1'), t('cluster.lead.f2')],
            image: '/images/arbitratead-offerings.png',
            ctaLabel: t('cluster.lead.ctaLabel'),
            ctaHref: L('/grow/connect/matchmaking'),
          },
          {
            title: t('cluster.item0.title'),
            body: t('cluster.item0.body'),
            features: [t('cluster.item0.f0'), t('cluster.item0.f1'), t('cluster.item0.f2')],
            image: '/images/arbitrateAD/arbitrate-about-1.png',
            ctaLabel: t('cluster.item0.ctaLabel'),
            ctaHref: L('/grow/connect/international-opportunities'),
          },
          {
            title: t('cluster.item1.title'),
            body: t('cluster.item1.body'),
            features: [t('cluster.item1.f0'), t('cluster.item1.f1'), t('cluster.item1.f2')],
            image: '/images/arbitrateAD/arbitrate-about-2.png',
            ctaLabel: t('cluster.item1.ctaLabel'),
            ctaHref: L('/grow/connect/global-tenders'),
          },
          {
            title: t('cluster.item2.title'),
            body: t('cluster.item2.body'),
            features: [t('cluster.item2.f0'), t('cluster.item2.f1'), t('cluster.item2.f2')],
            image: '/images/arbitratead-about-right.png',
            ctaLabel: t('cluster.item2.ctaLabel'),
            ctaHref: L('/grow/connect/trade-missions'),
          },
        ]}
      />

      <KeyStrengthsSection
        eyebrow={t('whoFor.eyebrow')}
        title={t('whoFor.title')}
        items={[
          { title: t('whoFor.r0Title'), body: t('whoFor.r0Body'), image: '/images/arbitrateAD/arbitrate-about-1.png' },
          { title: t('whoFor.r1Title'), body: t('whoFor.r1Body'), image: '/images/arbitrateAD/arbitrate-about-2.png' },
          { title: t('whoFor.r2Title'), body: t('whoFor.r2Body'), image: '/images/arbitratead-offerings.png' },
        ]}
      />

      {/* scrim-5 tint: alternates the surface so StatsBar doesn't double up on white with the closing CTA below */}
      <div className="bg-scrim-5">
        <StatsBar
          layout="editorial"
          ariaLabel={t('stats.label')}
          stats={[
            { label: t('stats.s0Label'), value: t('stats.s0Value') },
            { label: t('stats.s1Label'), value: t('stats.s1Value') },
            { label: t('stats.s2Label'), value: t('stats.s2Value') },
            { label: t('stats.s3Label'), value: t('stats.s3Value') },
          ]}
        />
      </div>
    </HubPageTemplate>
  );
}
