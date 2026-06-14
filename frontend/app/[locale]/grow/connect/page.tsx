import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { ProgrammeCluster, EditorialIndex, StatsBar } from '@/components/blocks';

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
    </HubPageTemplate>
  );
}
