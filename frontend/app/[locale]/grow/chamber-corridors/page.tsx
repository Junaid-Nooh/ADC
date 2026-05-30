import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTABanner from '@/components/blocks/CTABanner';
import Button from '@/components/Button';

export default async function ChamberCorridorsPage() {
  const t = await getTranslations('chamberCorridors');
  return (
    <>
      <Navbar />
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.body')} size="md" imageLabel="Chamber Corridors" />
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-16 items-center">
          <div>
            <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} body={t('about.body')} />
            <Button variant="outline-dark" size="md" href="/contact" className="mt-8">{t('about.cta')}</Button>
          </div>
          <div className="h-[360px] img-ph rounded-lg" />
        </div>
      </section>
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <SectionHeader eyebrow={t('corridors.eyebrow')} title={t('corridors.title')} className="mb-10" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {(['c0','c1','c2','c3','c4','c5'] as const).map((k) => (
            <div key={k} className="border border-black/8 rounded-lg p-5 bg-white text-[15px] font-medium">
              {t(`corridors.${k}`)}
            </div>
          ))}
        </div>
      </section>
      <CTABanner title={t('cta.title')} primaryCta={{ label: t('cta.applyCta'), href: '/join/apply' }} secondaryCta={{ label: t('cta.contactCta'), href: '/contact' }} />
      <Footer />
    </>
  );
}
