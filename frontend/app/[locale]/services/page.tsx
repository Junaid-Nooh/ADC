import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTABanner from '@/components/blocks/CTABanner';
import Card from '@/components/Card';
import Accordion from '@/components/Accordion';
import Button from '@/components/Button';
import ServicesFilterSection from './ServicesFilterSection';

export default async function ServicesPage() {
  const t = await getTranslations('services');

  const faqItems = [
    { question: t('faqs.q0'), answer: t('faqs.a0') },
    { question: t('faqs.q1'), answer: t('faqs.a1') },
    { question: t('faqs.q2'), answer: t('faqs.a2') },
    { question: t('faqs.q3'), answer: t('faqs.a3') },
    { question: t('faqs.q4'), answer: t('faqs.a4') },
  ];

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="ADCCI Services"
      />

      {/* Services catalogue */}
      <ServicesFilterSection
        eyebrow={t('catalogue.eyebrow')}
        title={t('catalogue.title')}
        cats={[
          t('catalogue.catAll'),
          t('catalogue.catTrade'),
          t('catalogue.catMembership'),
          t('catalogue.catLegal'),
          t('catalogue.catBusiness'),
        ]}
        services={[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({
          badge: t(`catalogue.s${i}Badge` as Parameters<typeof t>[0]),
          title: t(`catalogue.s${i}Title` as Parameters<typeof t>[0]),
          body: t(`catalogue.s${i}Body` as Parameters<typeof t>[0]),
        }))}
      />

      {/* How it works */}
      <section className="relative page-x py-24 border-t border-black/8 bg-black/[0.02]">
        <SectionHeader
          eyebrow={t('howItWorks.eyebrow')}
          title={t('howItWorks.title')}
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {([0, 1, 2] as const).map((i) => (
            <div key={i}>
              <div className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center text-[14px] text-black/40 mb-5">
                {i + 1}
              </div>
              <h3 className="text-[22px] font-medium mb-3">{t(`howItWorks.s${i}Title`)}</h3>
              <p className="text-[16px] font-light text-black/55 leading-relaxed">{t(`howItWorks.s${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative page-x py-24 border-t border-black/8">
        <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-10">
          {t('testimonials.eyebrow')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {([0, 1, 2] as const).map((i) => (
            <blockquote key={i} className="border border-black/8 rounded-lg p-6">
              <p className="text-[15px] font-light text-black/70 leading-relaxed mb-6">
                &ldquo;{t(`testimonials.t${i}Quote`)}&rdquo;
              </p>
              <footer>
                <p className="text-[15px] font-medium">{t(`testimonials.t${i}Name`)}</p>
                <p className="text-[13px] text-black/40">{t(`testimonials.t${i}Title`)}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="relative page-x py-24 border-t border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-[360px_1fr] gap-20">
          <div>
            <SectionHeader
              eyebrow={t('faqs.eyebrow')}
              title={t('faqs.title')}
            />
          </div>
          <Accordion items={faqItems} />
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        eyebrow={t('cta.eyebrow')}
        title={t('cta.title')}
        body={t('cta.body')}
        variant="light"
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
        secondaryCta={{ label: t('cta.catalogueCta'), href: '#services' }}
      />

      <Footer />
    </>
  );
}
