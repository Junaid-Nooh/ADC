import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTABanner from '@/components/blocks/CTABanner';
import TagPill from '@/components/TagPill';
import Button from '@/components/Button';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export default async function TradeMissionsPage() {
  const t = await getTranslations('tradeMissions');

  return (
    <>
      <Navbar />
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.body')} size="md" imageLabel="Trade Missions" />

      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-16 items-center">
          <div>
            <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} body={t('about.body')} />
            <Button variant="outline-dark" size="md" href="/contact" className="mt-8">{t('about.cta')}</Button>
          </div>
          <ImagePlaceholder className="h-[360px] rounded-lg" label="Trade Mission" />
        </div>
      </section>

      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <SectionHeader eyebrow={t('upcoming.eyebrow')} title={t('upcoming.title')} className="mb-12" />
        <div className="space-y-0">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="border-t border-black/8 py-6 flex flex-wrap items-center gap-6">
              <div className="flex-1 min-w-[240px]">
                <h3 className="text-[22px] font-medium mb-1">{t(`upcoming.m${i}Destination`)}</h3>
                <p className="text-[14px] text-black/50">{t(`upcoming.m${i}Date`)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {t(`upcoming.m${i}Sector`).split(' · ').map((sector) => (
                  <TagPill key={sector} label={sector} />
                ))}
              </div>
              <Button variant="outline-dark" size="sm" href="/contact">Apply →</Button>
            </div>
          ))}
        </div>
      </section>

      <CTABanner title={t('cta.title')} primaryCta={{ label: t('cta.applyCta'), href: '/join/apply' }} secondaryCta={{ label: t('cta.calendarCta'), href: '/events' }} />
      <Footer />
    </>
  );
}
