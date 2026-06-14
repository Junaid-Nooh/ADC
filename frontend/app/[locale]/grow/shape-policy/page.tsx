import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { ProgrammeCluster, EditorialIndex } from '@/components/blocks';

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
        primaryCta: { label: t('cta.applyCta'), href: L('/membership/join') },
        secondaryCta: { label: t('cta.contactCta'), href: L('/contact') },
      }}
    >
      <ProgrammeCluster
        header={{ eyebrow: t('cluster.eyebrow'), title: t('cluster.title'), body: t('cluster.body') }}
        lead={{
          id: 'agenda',
          eyebrow: t('cluster.lead.eyebrow'),
          title: t('cluster.lead.title'),
          body: t('cluster.lead.body'),
          ctaLabel: t('cluster.lead.ctaLabel'),
          href: L('/grow/shape-policy/agenda'),
          imageSrc: '/images/arbitratead-about-right.png',
          imageLabel: t('cluster.lead.title'),
        }}
        items={[
          { id: 'working-groups', eyebrow: t('cluster.item0.eyebrow'), title: t('cluster.item0.title'), body: t('cluster.item0.body'), href: L('/grow/shape-policy/working-groups') },
          { id: 'business-councils', eyebrow: t('cluster.item1.eyebrow'), title: t('cluster.item1.title'), body: t('cluster.item1.body'), href: L('/grow/ecosystem/business-councils') },
        ]}
      />

      <div className="bg-scrim-5">
        <EditorialIndex
          header={{ eyebrow: t('role.eyebrow'), title: t('role.title') }}
          items={[
            { title: t('role.r0Title'), body: t('role.r0Body') },
            { title: t('role.r1Title'), body: t('role.r1Body') },
            { title: t('role.r2Title'), body: t('role.r2Body') },
          ]}
        />
      </div>
    </HubPageTemplate>
  );
}
