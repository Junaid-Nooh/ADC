import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

export default async function SustainabilityLabelPage() {
  const t = await getTranslations('sustainabilityLabel');
  return (
    <>
      <Navbar />
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.body')} size="md" imageLabel="Sustainability Label" />
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-16 items-center">
          <div>
            <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} body={t('about.body')} />
            <Button variant="brand" size="md" href="/contact" className="mt-8">{t('about.cta')}</Button>
          </div>
          <div className="h-[360px] img-ph rounded-lg" />
        </div>
      </section>
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-6 bg-white">
              <h3 className="text-[18px] font-medium mb-2">{t(`benefits.b${i}Title`)}</h3>
              <p className="text-[14px] font-light text-black/55 leading-relaxed">{t(`benefits.b${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader eyebrow={t('process.eyebrow')} title={t('process.title')} className="mb-10" />
        <div className="space-y-4">
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i} className="flex gap-5 items-center">
              <div className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center text-[13px] text-black/40 shrink-0">{i + 1}</div>
              <p className="text-[16px] font-light text-black/60">{t(`process.s${i}`)}</p>
            </div>
          ))}
        </div>
      </section>
      <ClosingCTASection title={t('cta.title')} primaryCta={{ label: t('cta.applyCta'), href: '/contact' }} secondaryCta={{ label: t('cta.learnCta'), href: '/whats-on/resources' }} />
      <Footer />
    </>
  );
}
