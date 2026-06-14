import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { Cpu, Factory, Truck, Leaf, Ship, HeartPulse } from 'lucide-react';
import AffiliateSpotlightSection from '@/components/blocks/AffiliateSpotlightSection';
import {
  SectorReportsSection,
  ProcessStepsSection,
  TestimonialSpotlight,
  RequestInterestForm,
} from '@/components/blocks';

export default async function InternationalOpportunitiesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'internationalOpportunities' });
  const L = (p: string) => `/${locale}${p}`;

  // Interim Lucide icons (flat) per opportunity — HUMAN-TASK: replace with the bespoke isometric set.
  const oppIcons = [
    <Cpu key="cpu" strokeWidth={1.25} />,
    <Factory key="factory" strokeWidth={1.25} />,
    <Truck key="truck" strokeWidth={1.25} />,
    <Leaf key="leaf" strokeWidth={1.25} />,
    <Ship key="ship" strokeWidth={1.25} />,
    <HeartPulse key="heart" strokeWidth={1.25} />,
  ];

  return (
    <HubPageTemplate
      heroSize="full"
      hero={{
        title: t('hero.title'),
        imageSrc: '/images/placeholders/membership-apply-hero.png',
        imageLabel: 'International opportunities',
        cta: { label: t('register.title'), href: '#register' },
        showCrosshair: true,
        crosshairVertical: true,
      }}
      closingCta={{
        eyebrow: t('contact.eyebrow'),
        title: t('contact.title'),
        body: t('contact.body'),
        primaryCta: { label: t('contact.contactCta'), href: L('/contact') },
        secondaryCta: { label: t('contact.registerCta'), href: '#register' },
      }}
    >
      <section id="explore" className="page-x section-y-lg bg-surface">
        <div className="flex flex-col gap-16 lg:gap-24">
          <AffiliateSpotlightSection
            embedded
            variant="light-editorial"
            bgImage="/images/arbitrateAD/arbitrate-about-2.png"
            eyebrow={t('spotlights.s0Eyebrow')}
            title={t('spotlights.s0Title')}
            subtitle={t('spotlights.s0Subtitle')}
            description={t('spotlights.s0Body')}
            tags={[t('spotlights.s0Tag0'), t('spotlights.s0Tag1'), t('spotlights.s0Tag2')]}
            learnMoreLabel={t('spotlights.s0Cta')}
            learnMoreHref={L('/grow/connect/trade-missions')}
            panelSide="end"
          />

          <AffiliateSpotlightSection
            embedded
            variant="light-editorial"
            bgImage="/images/arbitratead-offerings.png"
            eyebrow={t('spotlights.s1Eyebrow')}
            title={t('spotlights.s1Title')}
            subtitle={t('spotlights.s1Subtitle')}
            description={t('spotlights.s1Body')}
            tags={[t('spotlights.s1Tag0'), t('spotlights.s1Tag1'), t('spotlights.s1Tag2')]}
            learnMoreLabel={t('spotlights.s1Cta')}
            learnMoreHref={L('/grow/connect/global-tenders')}
            panelSide="start"
          />
        </div>
      </section>

      <SectorReportsSection
        locale={locale}
        ctaArrow
        hideCustomLine
        eyebrow={t('intro.eyebrow')}
        sectionTitle={t('intro.title')}
        sectionBody={t('intro.body')}
        readCtaLabel={t('listing.readCta')}
        prevAriaLabel={t('listing.prevAria')}
        nextAriaLabel={t('listing.nextAria')}
        slides={[0, 1, 2, 3, 4, 5].map((i) => ({
          id: `o${i}`,
          title: t(`samples.s${i}Title`),
          body: t(`samples.s${i}Body`),
          meta: t(`samples.s${i}Meta`),
          href: '#register',
          icon: oppIcons[i],
        }))}
      />

      <ProcessStepsSection
        eyebrow={t('how.eyebrow')}
        title={t('how.title')}
        steps={[0, 1, 2].map((i) => ({ title: t(`how.s${i}Title`), body: t(`how.s${i}Body`), image: `/images/arbitratead-process-0${i + 1}.png` }))}
      />

      <TestimonialSpotlight
        title={t('story.title')}
        body={t('story.body')}
        items={[{ quote: t('story.quote'), name: t('story.name'), role: t('story.role') }]}
        prevAriaLabel={t('story.prevAria')}
        nextAriaLabel={t('story.nextAria')}
      />

      <RequestInterestForm
        id="register"
        eyebrow={t('register.eyebrow')}
        title={t('register.title')}
        body={t('register.body')}
        aside={{
          points: [0, 1, 2].map((i) => t(`register.point${i}`)),
          assurance: t('register.assurance'),
        }}
        submitLabel={t('register.submit')}
        success={{ title: t('register.successTitle'), body: t('register.successBody') }}
        requiredMsg={t('form.required')}
        invalidEmailMsg={t('form.invalidEmail')}
        fields={[
          { id: 'company', label: t('register.company'), required: true, autoComplete: 'organization' },
          { id: 'email', label: t('register.email'), type: 'email', required: true, autoComplete: 'email' },
          {
            id: 'market',
            label: t('register.market'),
            type: 'select',
            required: true,
            placeholder: t('register.marketPlaceholder'),
            options: [
              { value: 'india', label: t('register.marketIndia') },
              { value: 'china', label: t('register.marketChina') },
              { value: 'europe', label: t('register.marketEurope') },
              { value: 'gcc', label: t('register.marketGcc') },
              { value: 'other', label: t('register.marketOther') },
            ],
          },
          { id: 'objectives', label: t('register.objectives'), type: 'textarea', hint: t('register.objectivesHint'), placeholder: t('register.objectivesPlaceholder') },
        ]}
      />
    </HubPageTemplate>
  );
}
