import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import StatsBar from '@/components/blocks/StatsBar';
import CTABanner from '@/components/blocks/CTABanner';
import Button from '@/components/Button';
import Link from 'next/link';

export default async function EfaPage() {
  const t = await getTranslations('efa');
  return (
    <>
      <Navbar />
      <div className="page-x pt-28 pb-6 flex gap-2 text-[13px] text-black/40">
        <Link href="/home" className="hover:text-black">{t('breadcrumb.home')}</Link>
        <span>/</span><Link href="/network" className="hover:text-black">{t('breadcrumb.network')}</Link>
        <span>/</span><span className="text-black">{t('breadcrumb.current')}</span>
      </div>
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.description')} size="sm" imageLabel="EFA" cta={{ label: t('hero.learnCta'), href: '/contact' }} />
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} />
            <p className="text-[17px] font-light text-black/60 leading-relaxed mt-4">{t('about.body1')}</p>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mt-4">{t('about.body2')}</p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              {['forFranchisors', 'forFranchisees'].map((key) => (
                <div key={key} className="border border-black/8 rounded-lg p-4 text-center">
                  <p className="text-[11px] uppercase tracking-widest text-black/35 mb-1">{t('about.forFranchisors').includes(key) ? t('about.forFranchisors') : t('about.forFranchisees')}</p>
                </div>
              ))}
            </div>
            <Button variant="outline-dark" size="md" href="/contact" className="mt-8">{t('about.joinCta')}</Button>
          </div>
          <div className="h-[420px] img-ph rounded-lg" />
        </div>
      </section>
      <StatsBar variant="dark" stats={[
        { label: t('stats.s0Label'), value: t('stats.s0Value') },
        { label: t('stats.s1Label'), value: t('stats.s1Value') },
        { label: t('stats.s2Label'), value: t('stats.s2Value') },
        { label: t('stats.s3Label'), value: t('stats.s3Value') },
      ]} />
      <CTABanner title={t('cta.title')} primaryCta={{ label: t('cta.joinCta'), href: '/contact' }} secondaryCta={{ label: t('cta.backCta'), href: '/network' }} />
      <Footer />
    </>
  );
}
