import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { ProgrammeCluster, EditorialIndex, StatsBar, CardGrid } from '@/components/blocks';

export default async function GrowPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'grow' });
  const L = (p: string) => `/${locale}${p}`;

  return (
    <HubPageTemplate
      heroSize="full"
      hero={{
        title: t('hero.title'),
        cta: { label: t('cluster.lead.ctaLabel'), href: L('/grow/connect/matchmaking') },
        imageSrc: '/images/placeholders/membership-hero.png',
        imageLabel: 'Grow Your Business',
        showCrosshair: true,
        crosshairVertical: true,
      }}
      closingCta={{
        title: t('cta.title'),
        primaryCta: { label: t('cta.joinCta'), href: L('/membership/join') },
        secondaryCta: { label: t('cta.contactCta'), href: L('/contact') },
      }}
    >
      <ProgrammeCluster
        header={{ eyebrow: t('cluster.eyebrow'), title: t('cluster.title'), body: t('cluster.body') }}
        lead={{
          id: 'matchmaking',
          eyebrow: t('cluster.lead.eyebrow'),
          title: t('cluster.lead.title'),
          body: t('cluster.lead.body'),
          ctaLabel: t('cluster.lead.ctaLabel'),
          href: L('/grow/connect/matchmaking'),
          imageSrc: '/images/arbitratead-offerings.png',
          imageLabel: t('cluster.lead.title'),
        }}
        items={[
          { id: 'international-opportunities', eyebrow: t('cluster.item0.eyebrow'), title: t('cluster.item0.title'), body: t('cluster.item0.body'), href: L('/grow/connect/international-opportunities') },
          { id: 'global-tenders', eyebrow: t('cluster.item1.eyebrow'), title: t('cluster.item1.title'), body: t('cluster.item1.body'), href: L('/grow/connect/global-tenders') },
          { id: 'trade-missions', eyebrow: t('cluster.item2.eyebrow'), title: t('cluster.item2.title'), body: t('cluster.item2.body'), href: L('/grow/connect/trade-missions') },
        ]}
      />

      <div className="bg-scrim-5">
        <EditorialIndex
          header={{ eyebrow: t('whoFor.eyebrow'), title: t('whoFor.title') }}
          items={[
            { title: t('whoFor.r0Title'), body: t('whoFor.r0Body') },
            { title: t('whoFor.r1Title'), body: t('whoFor.r1Body') },
            { title: t('whoFor.r2Title'), body: t('whoFor.r2Body') },
          ]}
        />
      </div>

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

      <div className="bg-scrim-5">
        <CardGrid
          header={{ eyebrow: t('pathways.eyebrow'), title: t('pathways.title') }}
          variant="service"
          columns={3}
          items={[
            { id: 'innovate', title: t('pathways.p0Title'), body: t('pathways.p0Body'), ctaLabel: t('pathways.p0Cta'), href: L('/grow/innovate'), imageSrc: '/images/arbitratead-process-02.png', imageLabel: t('pathways.p0Title') },
            { id: 'shape-policy', title: t('pathways.p1Title'), body: t('pathways.p1Body'), ctaLabel: t('pathways.p1Cta'), href: L('/grow/shape-policy'), imageSrc: '/images/arbitratead-about-left.png', imageLabel: t('pathways.p1Title') },
            { id: 'insights', title: t('pathways.p2Title'), body: t('pathways.p2Body'), ctaLabel: t('pathways.p2Cta'), href: L('/grow/insights'), imageSrc: '/images/arbitratead-process-03.png', imageLabel: t('pathways.p2Title') },
          ]}
        />
      </div>
    </HubPageTemplate>
  );
}
