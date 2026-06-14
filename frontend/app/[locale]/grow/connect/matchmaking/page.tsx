import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

export default async function BusinessMatchmakingPage() {
  const t = await getTranslations('businessMatchmaking');

  return (
    <>
      <Navbar />
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.body')} size="md" imageLabel="Business Matchmaking" />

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
        <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-8">{t('how.eyebrow')}</p>
        <h2 className="text-[42px] font-medium leading-[1.1] mb-12">{t('how.title')}</h2>
        <div className="space-y-6">
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i} className="flex gap-6 items-start">
              <div className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center text-[13px] text-black/40 shrink-0">{i + 1}</div>
              <p className="text-[17px] font-light text-black/60 leading-relaxed pt-0.5">{t(`how.s${i}`)}</p>
            </div>
          ))}
        </div>
      </section>

      <ClosingCTASection title={t('cta.title')} primaryCta={{ label: t('cta.applyCta'), href: '/membership/join' }} secondaryCta={{ label: t('cta.contactCta'), href: '/contact' }} />
      <Footer />
    </>
  );
}
