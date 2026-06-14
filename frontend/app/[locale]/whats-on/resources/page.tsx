import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Card from '@/components/Card';
import Button from '@/components/Button';

export default async function ResourcesPage() {
  const t = await getTranslations('resources');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="sm"
        imageLabel="Resources"
      />

      {/* Types */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader eyebrow={t('types.eyebrow')} title={t('types.title')} className="mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-6">
              <h3 className="text-[18px] font-medium mb-2">{t(`types.t${i}Title`)}</h3>
              <p className="text-[14px] font-light text-black/55 leading-relaxed">{t(`types.t${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured resources */}
      <section className="relative page-x py-24 border-b border-black/8">
        <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-8">{t('featured.eyebrow')}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="news" badge="Report" title="ADCCI Annual Report 2024"
            body="Comprehensive review of ADCCI's programmes and impact in 2024." href="/whats-on/reports" imageLabel="Report" />
          <Card variant="news" badge="Publication" title="Abu Dhabi Economic Bulletin Q1 2025"
            body="Quarterly economic performance analysis across key sectors." href="/whats-on/publications" imageLabel="Publication" />
          <Card variant="news" badge="Guide" title="Membership Guide 2025"
            body="Everything you need to know about ADCCI membership." href="/membership" imageLabel="Guide" />
        </div>
      </section>

      <ClosingCTASection
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
        secondaryCta={{ label: t('cta.browseCta'), href: '/whats-on/publications' }}
      />

      <Footer />
    </>
  );
}
