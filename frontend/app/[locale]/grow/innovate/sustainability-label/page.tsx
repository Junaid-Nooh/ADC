import { getTranslations } from 'next-intl/server';
import DetailPageTemplate from '@/components/templates/DetailPageTemplate';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import ProcessStepsSection from '@/components/blocks/ProcessStepsSection';
import SectionHeader from '@/components/SectionHeader';
import LogoMarquee from '@/components/blocks/LogoMarquee';

// Interim atmospheric stand-ins — see HUMAN-TASKS (Sustainability Label imagery).
const BENEFIT_IMAGES = [
  '/images/home/event-summit-01.png',
  '/images/home/event-summit-02.png',
  '/images/home/event-summit-03.png',
  '/images/home/services-bg.png',
  '/images/home/support-bg.png',
];

// Interim stand-in logos for the certified-network strip — real certified-business
// marks pending (see HUMAN-TASKS). Brand names are proper nouns (no i18n key).
// Looped 3× so the marquee fills wide viewports before the component doubles it.
const AFFILIATE_LOGOS = [
  { src: '/images/affiliates/arbitratead.png', label: 'arbitrateAD' },
  { src: '/images/affiliates/adsm.png', label: 'ADSM & UAE Academy' },
  { src: '/images/affiliates/emirates-franchise.png', label: 'Emirates Franchise Association' },
  { src: '/images/affiliates/uae-academy.png', label: 'UAE Academy' },
];
const NETWORK_LOGOS = [0, 1, 2].flatMap((rep) =>
  AFFILIATE_LOGOS.map((logo, i) => ({ id: `cert-${rep}-${i}`, label: logo.label, imageSrc: logo.src })),
);

export default async function SustainabilityLabelPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'sustainabilityLabel' });

  return (
    <DetailPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        // Interim atmospheric stand-in — see HUMAN-TASKS (Sustainability Label hero image).
        imageSrc: '/images/about/about-page-bg.png',
        cta: { label: t('about.cta'), href: '/contact' },
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.applyCta'), href: '/contact' },
        secondaryCta: { label: t('cta.learnCta'), href: '/contact' },
        images: [
          '/images/arbitratead-process-01.png',
          '/images/arbitratead-process-02.png',
          '/images/arbitratead-process-03.png',
        ],
      }}
    >
      {/* White content floor — these card-light editorial sections sit on white,
          not the bg-page grey, matching the sibling member-privileges leaf. */}
      <div className="relative z-[20] bg-surface">
      {/* The label — what it is + who can apply, clubbed into one editorial section */}
      <EditorialAboutSection
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        leftImage="/images/about/about-page-01.png"
        leftBody={t('about.body')}
        leftTags={[t('about.tag0'), t('about.tag1')]}
        rightImage="/images/about/about-page-02.png"
        rightBody={t('eligibility.body')}
      />

      {/* Why get certified — glass accordion differentiators, not a bare list */}
      <KeyStrengthsSection
        eyebrow={t('benefits.eyebrow')}
        title={t('benefits.title')}
        bgImage="/images/home/economic-outlook-bg.png"
        items={([0, 1, 2, 3, 4] as const).map((i) => ({
          title: t(`benefits.b${i}Title`),
          body: t(`benefits.b${i}Body`),
          image: BENEFIT_IMAGES[i],
        }))}
      />

      {/* Certification journey — sequenced steps, not a 6-box grid */}
      <ProcessStepsSection
        eyebrow={t('process.eyebrow')}
        title={t('process.title')}
        steps={([0, 1, 2, 3, 4, 5] as const).map((i) => ({
          title: t(`process.s${i}Title`),
          body: t(`process.s${i}Body`),
        }))}
      />

      {/* Certified network — interim stand-in logos. Real certified-business marks
          are pending (see HUMAN-TASKS); we loop the ADCCI affiliate logos so the
          strip reads as a live network rather than empty hatch tiles. */}
      <section className="page-x section-y-md pb-0">
        {/* no mb-* — the LogoMarquee below owns the header-to-strip gap via its own section-y-sm top padding */}
        <SectionHeader eyebrow={t('network.eyebrow')} title={t('network.title')} body={t('network.body')} />
      </section>
      <LogoMarquee ariaLabel={t('network.title')} items={NETWORK_LOGOS} />
      </div>
    </DetailPageTemplate>
  );
}
