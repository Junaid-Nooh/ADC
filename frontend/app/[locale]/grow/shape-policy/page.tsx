import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { HubOfferingsSection, KeyStrengthsSection } from '@/components/blocks';

export default async function ShapePolicyHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'shapePolicy' });
  const L = (p: string) => `/${locale}${p}`;

  return (
    <HubPageTemplate
      heroSize="full"
      hero={{
        title: t('hero.title'),
        cta: { label: t('cta.applyCta'), href: L('/membership/join') },
        imageSrc: '/images/placeholders/membership-hero.png',
        imageLabel: 'Shape Policy',
        showCrosshair: true,
        crosshairVertical: true,
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.applyCta'), href: L('/membership/join') },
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
            image: '/images/arbitratead-about-right.png',
            ctaLabel: t('cluster.lead.ctaLabel'),
            ctaHref: L('/grow/shape-policy/agenda'),
          },
          {
            title: t('cluster.item0.title'),
            body: t('cluster.item0.body'),
            features: [t('cluster.item0.f0'), t('cluster.item0.f1'), t('cluster.item0.f2')],
            image: '/images/arbitratead-offerings.png',
            ctaLabel: t('cluster.item0.ctaLabel'),
            ctaHref: L('/grow/shape-policy/working-groups'),
          },
          {
            title: t('cluster.item1.title'),
            body: t('cluster.item1.body'),
            features: [t('cluster.item1.f0'), t('cluster.item1.f1'), t('cluster.item1.f2')],
            image: '/images/arbitrateAD/arbitrate-about-1.png',
            ctaLabel: t('cluster.item1.ctaLabel'),
            ctaHref: L('/grow/ecosystem/business-councils'),
          },
        ]}
      />

      <KeyStrengthsSection
        eyebrow={t('role.eyebrow')}
        title={t('role.title')}
        items={[
          { title: t('role.r0Title'), body: t('role.r0Body'), image: '/images/arbitrateAD/arbitrate-about-1.png' },
          { title: t('role.r1Title'), body: t('role.r1Body'), image: '/images/arbitrateAD/arbitrate-about-2.png' },
          { title: t('role.r2Title'), body: t('role.r2Body'), image: '/images/arbitratead-offerings.png' },
        ]}
      />
    </HubPageTemplate>
  );
}
