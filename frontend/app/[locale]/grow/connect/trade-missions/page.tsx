import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import { Handshake, Users, LineChart } from 'lucide-react';
import {
  ImageAccordion,
  MasonryCardGrid,
  ProcessStepsSection,
  RequestInterestForm,
  SectorReportsSection,
} from '@/components/blocks';
import type { MasonryCard } from '@/components/blocks';
import SectionHeader from '@/components/SectionHeader';

// Placeholder mission imagery — real photography to be supplied (HUMAN-TASK).
const MISSION_IMAGES = [
  '/images/arbitratead-about-left.png',
  '/images/arbitratead-about-right.png',
  '/images/arbitrateAD/arbitrate-about-1.png',
  '/images/arbitrateAD/arbitrate-about-2.png',
];

export default async function TradeMissionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'tradeMissions' });

  // Interim Lucide icons per highlight — HUMAN-TASK: replace with bespoke set / real photography.
  const highlightIcons = [
    <Handshake key="handshake" strokeWidth={1.25} />,
    <Users key="users" strokeWidth={1.25} />,
    <LineChart key="linechart" strokeWidth={1.25} />,
  ];

  // 2026 destinations — China, Korea, US, UK (per Business Connect content brief).
  // Minimal: "Dates TBC" chip + country + register CTA (no description, no location).
  const missions: MasonryCard[] = [0, 1, 2, 3].map((i) => ({
    id: `m${i}`,
    badge: t('calendar.datesTbc'),
    title: t(`markets.m${i}Title`),
    image: MISSION_IMAGES[i],
    imageAlt: t(`markets.m${i}Title`),
    ctaLabel: t('calendar.ctaFallback'),
    href: '#register',
  }));

  return (
    <ListingPageTemplate
      hero={{
        title: t('hero.title'),
        imageSrc: '/images/arbitrateAD/why-arbitrate-bg.png',
        imageLabel: 'Trade missions',
        cta: { label: t('register.title'), href: '#register' },
      }}
    >
      {/* Chamber Corridors — intro + "What You Get" (Business Connect content brief, page 5) */}
      <section className="page-x section-y-md">
        <SectionHeader
          eyebrow={t('corridors.eyebrow')}
          title={t('corridors.title')}
          body={t('corridors.body')}
          className="mb-12"
        />
        <ImageAccordion
          items={[0, 1, 2, 3].map((i) => ({
            title: t(`corridors.c${i}Title`),
            body: t(`corridors.c${i}Body`),
            features: [0, 1, 2].map((f) => t(`corridors.c${i}Feature${f}`)),
            image: MISSION_IMAGES[i],
            ctaLabel: t('corridors.cta'),
            ctaHref: '#register',
          }))}
        />
      </section>

      <MasonryCardGrid
        header={{ eyebrow: t('calendar.eyebrow'), title: t('calendar.title'), body: t('calendar.body') }}
        items={missions}
      />

      <ProcessStepsSection
        eyebrow={t('expect.eyebrow')}
        title={t('expect.title')}
        steps={[0, 1, 2, 3].map((i) => ({ title: t(`expect.s${i}Title`), body: t(`expect.s${i}Body`), image: `/images/arbitratead-process-0${i + 1}.png` }))}
      />

      {/* Past Mission Highlights (Business Connect content brief, page 8 §5) */}
      <SectorReportsSection
        locale={locale}
        ctaArrow
        hideCustomLine
        eyebrow={t('highlights.eyebrow')}
        sectionTitle={t('highlights.title')}
        sectionBody={t('highlights.body')}
        readCtaLabel={t('highlights.readCta')}
        prevAriaLabel={t('highlights.prevAria')}
        nextAriaLabel={t('highlights.nextAria')}
        slides={[0, 1, 2].map((i) => ({
          id: `h${i}`,
          title: t(`highlights.h${i}Title`),
          body: t(`highlights.h${i}Body`),
          meta: t(`highlights.h${i}Date`),
          icon: highlightIcons[i],
        }))}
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
            id: 'mission',
            label: t('register.mission'),
            type: 'select',
            required: true,
            placeholder: t('register.missionPlaceholder'),
            options: [
              { value: 'china', label: t('register.missionChina') },
              { value: 'korea', label: t('register.missionKorea') },
              { value: 'us', label: t('register.missionUS') },
              { value: 'uk', label: t('register.missionUK') },
              { value: 'other', label: t('register.missionOther') },
            ],
          },
          { id: 'objectives', label: t('register.objectives'), type: 'textarea', hint: t('register.objectivesHint'), placeholder: t('register.objectivesPlaceholder') },
        ]}
      />
    </ListingPageTemplate>
  );
}
