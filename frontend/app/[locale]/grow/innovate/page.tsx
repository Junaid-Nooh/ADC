import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { HubOfferingsSection, KeyStrengthsSection } from '@/components/blocks';

export default async function InnovateHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'innovate' });
  const L = (p: string) => `/${locale}${p}`;

  return (
    <HubPageTemplate
      heroSize="full"
      hero={{
        title: t('hero.title'),
        cta: { label: t('cta.applyCta'), href: L('/contact') },
        imageSrc: '/images/placeholders/membership-hero.png',
        imageLabel: 'Innovate and Accelerate',
        showCrosshair: true,
        crosshairVertical: true,
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.applyCta'), href: L('/contact') },
        secondaryCta: { label: t('cta.contactCta'), href: L('/membership/join') },
      }}
    >
      <HubOfferingsSection
        header={{ eyebrow: t('cluster.eyebrow'), title: t('cluster.title'), body: t('cluster.body') }}
        items={[
          {
            title: t('cluster.lead.title'),
            body: t('cluster.lead.body'),
            features: [t('cluster.lead.f0'), t('cluster.lead.f1'), t('cluster.lead.f2')],
            image: '/images/arbitratead-process-01.png',
            ctaLabel: t('cluster.lead.ctaLabel'),
            ctaHref: L('/grow/innovate/member-privileges'),
          },
          {
            title: t('cluster.item0.title'),
            body: t('cluster.item0.body'),
            features: [t('cluster.item0.f0'), t('cluster.item0.f1'), t('cluster.item0.f2')],
            image: '/images/arbitratead-offerings.png',
            ctaLabel: t('cluster.item0.ctaLabel'),
            ctaHref: L('/grow/innovate/sustainability-label'),
          },
          {
            title: t('cluster.item1.title'),
            body: t('cluster.item1.body'),
            features: [t('cluster.item1.f0'), t('cluster.item1.f1'), t('cluster.item1.f2')],
            image: '/images/arbitrateAD/arbitrate-about-1.png',
            ctaLabel: t('cluster.item1.ctaLabel'),
            ctaHref: L('/contact'),
          },
          {
            title: t('cluster.item2.title'),
            body: t('cluster.item2.body'),
            features: [t('cluster.item2.f0'), t('cluster.item2.f1'), t('cluster.item2.f2')],
            image: '/images/arbitrateAD/arbitrate-about-2.png',
            ctaLabel: t('cluster.item2.ctaLabel'),
            ctaHref: L('/contact'),
          },
        ]}
      />

      <KeyStrengthsSection
        eyebrow={t('businessCase.eyebrow')}
        title={t('businessCase.title')}
        items={[
          { title: t('businessCase.r0Title'), body: t('businessCase.r0Body'), image: '/images/arbitrateAD/arbitrate-about-1.png' },
          { title: t('businessCase.r1Title'), body: t('businessCase.r1Body'), image: '/images/arbitrateAD/arbitrate-about-2.png' },
          { title: t('businessCase.r2Title'), body: t('businessCase.r2Body'), image: '/images/arbitratead-offerings.png' },
        ]}
      />
    </HubPageTemplate>
  );
}
