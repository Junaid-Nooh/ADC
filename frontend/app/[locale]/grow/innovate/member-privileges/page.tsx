import { getTranslations } from 'next-intl/server';
import DetailPageTemplate from '@/components/templates/DetailPageTemplate';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import ProcessStepsSection from '@/components/blocks/ProcessStepsSection';

// Interim atmospheric stand-ins — see HUMAN-TASKS (Member Privileges imagery).
const CATALOGUE_IMAGES = [
  '/images/placeholders/membership-step-1.png',
  '/images/placeholders/membership-step-2.png',
  '/images/placeholders/membership-step-3.png',
  '/images/placeholders/membership-step-4.png',
  '/images/placeholders/membership-outcome-3.png',
];

export default async function MemberPrivilegesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'memberPrivileges' });

  return (
    <DetailPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        // Interim atmospheric stand-in — see HUMAN-TASKS (Member Privileges hero image).
        imageSrc: '/images/placeholders/membership-hero.png',
        cta: { label: t('intro.browseCta'), href: '/membership' },
      }}
      // Partner With Us — the "value-prop + delivers checklist" expanded view, set
      // as the right column of the closing image-collage CTA.
      closingCta={{
        eyebrow: t('partner.eyebrow'),
        title: t('partner.title'),
        body: t('partner.body'),
        checklistTitle: t('partner.deliversTitle'),
        checklist: ([0, 1, 2, 3, 4] as const).map((i) => t(`partner.d${i}`)),
        primaryCta: { label: t('partner.cta'), href: '/contact' },
        // Interim atmospheric stand-ins — see HUMAN-TASKS (Member Privileges imagery).
        images: [
          '/images/placeholders/membership-outcome-3.png',
          '/images/placeholders/membership-step-1.png',
          '/images/placeholders/membership-step-4.png',
        ],
      }}
    >
      {/* White content floor — these card-light editorial sections sit on white,
          not the bg-page grey, matching the sibling sustainability-label leaf. */}
      <div className="relative z-[20] bg-surface">
      {/* The programme — rich editorial about: two images, lead + detail */}
      <EditorialAboutSection
        eyebrow={t('intro.eyebrow')}
        title={t('intro.title')}
        leftImage="/images/placeholders/membership-outcome-1.png"
        leftBody={t('intro.lead')}
        rightImage="/images/placeholders/membership-outcome-2.png"
        rightBody={t('intro.body')}
      />

      {/* Partner offers catalogue — glass accordion (not a bare list); one item
          per partner category until the full benefits table is finalised */}
      <KeyStrengthsSection
        eyebrow={t('catalogue.eyebrow')}
        title={t('catalogue.title')}
        bgImage="/images/placeholders/membership-apply-hero.png"
        items={([0, 1, 2, 3, 4] as const).map((i) => ({
          title: t(`catalogue.cat${i}Label`),
          body: t(`catalogue.cat${i}Desc`),
          image: CATALOGUE_IMAGES[i],
        }))}
      />

      {/* Accessing your benefits — sequenced steps, not a numbered card grid */}
      <ProcessStepsSection
        eyebrow={t('steps.eyebrow')}
        title={t('steps.title')}
        steps={([0, 1, 2] as const).map((i) => ({
          title: t(`steps.s${i}Title`),
          body: t(`steps.s${i}Body`),
        }))}
      />
      </div>
    </DetailPageTemplate>
  );
}
