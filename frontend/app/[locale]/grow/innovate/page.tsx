import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { ProgrammeCluster, EditorialIndex } from '@/components/blocks';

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
        primaryCta: { label: t('cta.applyCta'), href: L('/contact') },
        secondaryCta: { label: t('cta.contactCta'), href: L('/membership/join') },
      }}
    >
      <ProgrammeCluster
        header={{ eyebrow: t('cluster.eyebrow'), title: t('cluster.title'), body: t('cluster.body') }}
        lead={{
          id: 'member-privileges',
          eyebrow: t('cluster.lead.eyebrow'),
          title: t('cluster.lead.title'),
          body: t('cluster.lead.body'),
          ctaLabel: t('cluster.lead.ctaLabel'),
          href: L('/grow/innovate/member-privileges'),
          imageSrc: '/images/arbitratead-process-01.png',
          imageLabel: t('cluster.lead.title'),
        }}
        items={[
          { id: 'sustainability-label', eyebrow: t('cluster.item0.eyebrow'), title: t('cluster.item0.title'), body: t('cluster.item0.body'), href: L('/grow/innovate/sustainability-label') },
          { id: 'upskilling', eyebrow: t('cluster.item1.eyebrow'), title: t('cluster.item1.title'), body: t('cluster.item1.body'), href: L('/contact') },
          { id: 'advisory', eyebrow: t('cluster.item2.eyebrow'), title: t('cluster.item2.title'), body: t('cluster.item2.body'), href: L('/contact') },
        ]}
      />

      <div className="bg-scrim-5">
        <EditorialIndex
          header={{ eyebrow: t('businessCase.eyebrow'), title: t('businessCase.title'), body: t('businessCase.body') }}
          items={[
            { title: t('businessCase.r0Title'), body: t('businessCase.r0Body') },
            { title: t('businessCase.r1Title'), body: t('businessCase.r1Body') },
            { title: t('businessCase.r2Title'), body: t('businessCase.r2Body') },
          ]}
        />
      </div>
    </HubPageTemplate>
  );
}
