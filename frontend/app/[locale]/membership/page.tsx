import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTABanner from '@/components/blocks/CTABanner';
import Accordion from '@/components/Accordion';
import Button from '@/components/Button';

export default async function JoinPage() {
  const t = await getTranslations('join');

  const faqItems = [
    { question: t('faqs.q0'), answer: t('faqs.a0') },
    { question: t('faqs.q1'), answer: t('faqs.a1') },
    { question: t('faqs.q2'), answer: t('faqs.a2') },
    { question: t('faqs.q3'), answer: t('faqs.a3') },
  ];

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="Join ADCCI"
      />

      {/* Benefits */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader eyebrow={t('benefits.eyebrow')} title={t('benefits.title')} className="mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {([0, 1, 2, 3, 4, 5] as const).map((i) => (
            <div key={i} className="border-t border-black/10 pt-6">
              <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center mb-4">
                <span className="text-[13px] font-semibold text-brand-blue">{i + 1}</span>
              </div>
              <h3 className="text-[18px] font-medium mb-2">{t(`benefits.b${i}Title`)}</h3>
              <p className="text-[14px] font-light text-black/55 leading-relaxed">{t(`benefits.b${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Membership tiers */}
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <SectionHeader eyebrow={t('tiers.eyebrow')} title={t('tiers.title')} className="mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className={`border rounded-lg p-8 bg-white relative ${i === 1 ? 'border-brand-blue shadow-sm' : 'border-black/8'}`}>
              {i === 1 && (
                <span className="absolute -top-3 start-8 bg-brand-blue text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                  {t('tiers.t1Badge')}
                </span>
              )}
              <h3 className="text-[20px] font-medium mb-2">{t(`tiers.t${i}Name`)}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-[36px] font-medium">{t(`tiers.t${i}Price`)}</span>
                <span className="text-[14px] text-black/40">{t(`tiers.t${i}Period`)}</span>
              </div>
              <p className="text-[14px] font-light text-black/55 leading-relaxed mb-6">
                {t(`tiers.t${i}Desc`)}
              </p>
              <Button variant="outline-dark" size="md" href="/membership/join" className="w-full justify-center">
                {t('tiers.applyLabel')}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Application process */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader eyebrow={t('process.eyebrow')} title={t('process.title')} className="mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {([0, 1, 2] as const).map((i) => (
            <div key={i}>
              <div className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center text-[14px] text-black/40 mb-5">
                {i + 1}
              </div>
              <h3 className="text-[22px] font-medium mb-3">{t(`process.s${i}Title`)}</h3>
              <p className="text-[16px] font-light text-black/55 leading-relaxed">{t(`process.s${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-[360px_1fr] gap-20">
          <SectionHeader eyebrow={t('faqs.eyebrow')} title={t('faqs.title')} />
          <Accordion items={faqItems} />
        </div>
      </section>

      <CTABanner
        title={t('cta.title')}
        body={t('cta.body')}
        primaryCta={{ label: t('cta.applyCta'), href: '/membership/join' }}
        secondaryCta={{ label: t('cta.contactCta'), href: '/contact' }}
      />

      <Footer />
    </>
  );
}
