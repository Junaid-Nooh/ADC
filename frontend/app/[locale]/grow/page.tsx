import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { ProgrammeCluster, EditorialIndex, StatsBar } from '@/components/blocks';

export default async function GrowPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'grow' });
  const L = (p: string) => `/${locale}${p}`;

  return (
    <HubPageTemplate
      heroSize="full"
      hero={{
        title: t('hero.title'),
        cta: { label: t('cta.joinCta'), href: L('/membership/join') },
        imageSrc: '/images/placeholders/membership-hero.png',
        imageLabel: 'Grow Your Business',
      }}
      closingCta={{
        title: t('cta.title'),
        primaryCta: { label: t('cta.joinCta'), href: L('/membership/join') },
        secondaryCta: { label: t('cta.contactCta'), href: L('/contact') },
      }}
    >
      <ProgrammeCluster
        header={{ eyebrow: t('pillars.eyebrow'), title: t('pillars.title'), body: t('pillars.body') }}
        lead={{
          id: 'connect',
          eyebrow: t('pillars.lead.eyebrow'),
          title: t('pillars.lead.title'),
          body: t('pillars.lead.body'),
          ctaLabel: t('pillars.lead.ctaLabel'),
          href: L('/grow/connect'),
          imageSrc: '/images/arbitratead-bg.png',
          imageLabel: t('pillars.lead.title'),
        }}
        items={[
          { id: 'innovate', eyebrow: t('pillars.item0.eyebrow'), title: t('pillars.item0.title'), body: t('pillars.item0.body'), href: L('/grow/innovate') },
          { id: 'shape-policy', eyebrow: t('pillars.item1.eyebrow'), title: t('pillars.item1.title'), body: t('pillars.item1.body'), href: L('/grow/shape-policy') },
          { id: 'insights', eyebrow: t('pillars.item2.eyebrow'), title: t('pillars.item2.title'), body: t('pillars.item2.body'), href: L('/grow/insights') },
        ]}
      />

      <div className="bg-scrim-5">
        <EditorialIndex
          header={{ eyebrow: t('whyGrow.eyebrow'), title: t('whyGrow.title') }}
          items={[
            { title: t('whyGrow.r0Title'), body: t('whyGrow.r0Body') },
            { title: t('whyGrow.r1Title'), body: t('whyGrow.r1Body') },
            { title: t('whyGrow.r2Title'), body: t('whyGrow.r2Body') },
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
