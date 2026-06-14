import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

export default async function InnovatePage() {
  const t = await getTranslations('innovate');
  return (
    <>
      <Navbar />
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.body')} size="md" imageLabel="Innovate" />
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="max-w-[680px]">
          <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} body={t('about.body')} />
          <Button variant="outline-dark" size="md" href="/contact" className="mt-8">{t('about.cta')}</Button>
        </div>
      </section>
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-6 bg-white">
              <h3 className="text-[18px] font-medium mb-2">{t(`offerings.o${i}Title`)}</h3>
              <p className="text-[14px] font-light text-black/55 leading-relaxed mb-4">{t(`offerings.o${i}Body`)}</p>
              <Button variant="outline-dark" size="sm" href={['/grow/innovate/member-privileges', '/grow/innovate/sustainability-label', '/affiliates/adsm'][i]}>{t(`offerings.o${i}Cta`)}</Button>
            </div>
          ))}
        </div>
      </section>
      <ClosingCTASection title={t('cta.title')} primaryCta={{ label: t('cta.applyCta'), href: '/membership/join' }} secondaryCta={{ label: t('cta.contactCta'), href: '/contact' }} />
      <Footer />
    </>
  );
}
