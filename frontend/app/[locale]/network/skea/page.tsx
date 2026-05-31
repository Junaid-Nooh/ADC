import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import StatsBar from '@/components/blocks/StatsBar';
import CTABanner from '@/components/blocks/CTABanner';
import TagPill from '@/components/TagPill';
import Button from '@/components/Button';
import Link from 'next/link';

export default async function SkeaPage() {
  const t = await getTranslations('skea');

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="page-x pt-28 pb-6 flex gap-2 text-[13px] text-black/40">
        <Link href="/home" className="hover:text-black">{t('breadcrumb.home')}</Link>
        <span>/</span>
        <Link href="/network" className="hover:text-black">{t('breadcrumb.network')}</Link>
        <span>/</span>
        <span className="text-black">{t('breadcrumb.current')}</span>
      </div>

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.description')}
        size="sm"
        imageLabel="SKEA"
        cta={{ label: t('hero.learnCta'), href: '/contact' }}
      />

      {/* About */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} />
            <p className="text-[17px] font-light text-black/60 leading-relaxed mt-4">{t('about.body1')}</p>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mt-4">{t('about.body2')}</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {(['tag0', 'tag1', 'tag2'] as const).map((k) => (
                <TagPill key={k} label={t(`about.${k}`)} />
              ))}
            </div>
            <div className="flex gap-4 mt-8">
              <Button variant="outline-dark" size="md" href="/contact">{t('about.visitCta')}</Button>
            </div>
          </div>
          <div className="h-[420px] img-ph rounded-lg" />
        </div>
      </section>

      {/* Assessment */}
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <SectionHeader eyebrow={t('assessment.eyebrow')} title={t('assessment.title')} body={t('assessment.body')} className="mb-10" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {([0,1,2,3,4,5,6,7,8] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-4 text-center bg-white">
              <span className="text-[13px] font-medium">{t(`assessment.c${i}Title`)}</span>
            </div>
          ))}
        </div>
      </section>

      <StatsBar
        variant="dark"
        stats={[
          { label: t('stats.s0Label'), value: t('stats.s0Value') },
          { label: t('stats.s1Label'), value: t('stats.s1Value') },
          { label: t('stats.s2Label'), value: t('stats.s2Value') },
          { label: t('stats.s3Label'), value: t('stats.s3Value') },
        ]}
      />

      <CTABanner
        title={t('cta.title')}
        primaryCta={{ label: t('cta.applyCta'), href: '/contact' }}
        secondaryCta={{ label: t('cta.backCta'), href: '/network' }}
      />

      <Footer />
    </>
  );
}
