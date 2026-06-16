import { getTranslations } from 'next-intl/server';
import {
  FileBadge,
  Stamp,
  FileCheck2,
  IdCard,
  LayoutGrid,
  Scale,
  Lightbulb,
  Leaf,
  Globe,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ServiceCardGrid from '@/components/blocks/ServiceCardGrid';
import ProcessStepsSection from '@/components/blocks/ProcessStepsSection';
import TestimonialSpotlight from '@/components/blocks/TestimonialSpotlight';
import FAQSection from '@/components/blocks/FAQSection';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';

/**
 * Service catalogue — index per service. Icon (decorative, lucide), category
 * (= filter facet value via `s{i}Cat`), and an external portal `href`.
 * `href`s point at the best-known public destinations; exact deep links are a
 * HUMAN-TASK (see HUMAN-TASKS.md). Icons are chosen here, not in i18n.
 */
const SERVICES = [
  { key: 0, icon: <FileBadge />, href: 'https://www.adcci.gov.ae' },
  { key: 1, icon: <Stamp />, href: 'https://www.adcci.gov.ae' },
  { key: 2, icon: <FileCheck2 />, href: 'https://www.adcci.gov.ae' },
  { key: 3, icon: <IdCard />, href: 'https://www.adcci.gov.ae' },
  { key: 4, icon: <LayoutGrid />, href: 'https://www.tamm.abudhabi' },
  { key: 5, icon: <Scale />, href: 'https://www.arbitratead.ae' },
  { key: 6, icon: <Lightbulb />, href: 'https://www.adcci.gov.ae' },
  { key: 7, icon: <Leaf />, href: 'https://www.adcci.gov.ae' },
  { key: 8, icon: <Globe />, href: 'https://www.adcci.gov.ae' },
] as const;

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'services' });
  const tc = await getTranslations({ locale, namespace: 'common' });

  const serviceItems = SERVICES.map((s) => ({
    icon: s.icon,
    category: t(`catalogue.s${s.key}Cat` as Parameters<typeof t>[0]),
    title: t(`catalogue.s${s.key}Title` as Parameters<typeof t>[0]),
    body: t(`catalogue.s${s.key}Body` as Parameters<typeof t>[0]),
    href: s.href,
  }));

  // Placeholder step imagery (arbitrateAD process shots) — real services-process
  // images are a HUMAN-TASK. Text + image cards read identically in the block.
  const processImages = [
    '/images/arbitratead-process-01.png',
    '/images/arbitratead-process-02.png',
    '/images/arbitratead-process-03.png',
  ] as const;
  const processItems = ([0, 1, 2] as const).map((i) => ({
    image: processImages[i],
    title: t(`howItWorks.s${i}Title`),
    body: t(`howItWorks.s${i}Body`),
  }));

  const testimonialItems = ([0, 1, 2] as const).map((i) => ({
    quote: t(`testimonials.t${i}Quote`),
    name: t(`testimonials.t${i}Name`),
    role: t(`testimonials.t${i}Title`),
  }));

  const faqItems = ([0, 1, 2, 3, 4] as const).map((i) => ({
    question: t(`faqs.q${i}`),
    answer: t(`faqs.a${i}`),
  }));

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="full"
        imageSrc="/images/home/services-bg.png"
        imageLabel={t('hero.title')}
        locale={locale}
      />

      {/* Post-hero: bg-surface + z-[20] paints over the global line track (depth rule). */}
      <div className="relative z-[20] bg-surface">
        <ServiceCardGrid
          id="services"
          header={{ eyebrow: t('catalogue.eyebrow'), title: t('catalogue.title') }}
          allLabel={t('catalogue.catAll')}
          categoryLabel={t('catalogue.categoryLabel')}
          newTabLabel={tc('opensNewTab')}
          items={serviceItems}
        />

        <ProcessStepsSection
          eyebrow={t('howItWorks.eyebrow')}
          title={t('howItWorks.title')}
          steps={processItems}
        />

        <TestimonialSpotlight
          eyebrow={t('testimonials.eyebrow')}
          title={t('testimonials.title')}
          body={t('testimonials.body')}
          items={testimonialItems}
          prevAriaLabel={tc('carousel.prev')}
          nextAriaLabel={tc('carousel.next')}
        />

        <FAQSection eyebrow={t('faqs.eyebrow')} title={t('faqs.title')} items={faqItems} />

        <ClosingCTASection
          eyebrow={t('cta.eyebrow')}
          title={t('cta.title')}
          body={t('cta.body')}
          primaryCta={{ label: t('cta.joinCta'), href: `/${locale}/membership` }}
          secondaryCta={{ label: t('cta.catalogueCta'), href: '#services' }}
        />

        <Footer />
      </div>
    </>
  );
}
