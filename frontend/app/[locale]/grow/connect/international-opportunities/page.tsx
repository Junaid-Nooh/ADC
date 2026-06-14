import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

export default async function InternationalOpportunitiesPage() {
  const t = await getTranslations('internationalOpportunities');
  return (
    <>
      <Navbar />
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.body')} size="md" imageLabel="International Opportunities" />
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-16 items-center">
          <div>
            <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} body={t('about.body')} />
            <Button variant="outline-dark" size="md" href="/grow/connect" className="mt-8">{t('about.cta')}</Button>
          </div>
          <div className="h-[360px] img-ph rounded-lg" />
        </div>
      </section>
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <SectionHeader eyebrow={t('markets.eyebrow')} title={t('markets.title')} className="mb-10" />
        <div className="flex flex-wrap gap-3">
          {(['m0','m1','m2','m3','m4','m5','m6','m7'] as const).map((k) => (
            <span key={k} className="px-5 py-2.5 border border-black/15 rounded-lg text-[14px] text-black/60">{t(`markets.${k}`)}</span>
          ))}
        </div>
      </section>
      <ClosingCTASection title={t('cta.title')} primaryCta={{ label: t('cta.joinCta'), href: '/membership' }} secondaryCta={{ label: t('cta.missionsCta'), href: '/grow/connect/trade-missions' }} />
      <Footer />
    </>
  );
}
