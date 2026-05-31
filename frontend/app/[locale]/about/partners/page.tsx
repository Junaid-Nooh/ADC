import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTABanner from '@/components/blocks/CTABanner';

export default async function PartnersPage() {
  const t = await getTranslations('partners');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="sm"
        imageLabel="Partners"
      />

      {/* Local partners */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader
          eyebrow={t('local.eyebrow')}
          title={t('local.title')}
          body={t('local.body')}
          className="mb-12"
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-20 border border-black/8 rounded-lg bg-black/[0.02] flex items-center justify-center"
            >
              <span className="text-[10px] uppercase tracking-widest text-black/20">Partner</span>
            </div>
          ))}
        </div>
      </section>

      {/* International partners */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader
          eyebrow={t('international.eyebrow')}
          title={t('international.title')}
          body={t('international.body')}
          className="mb-12"
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="h-20 border border-black/8 rounded-lg bg-black/[0.02] flex items-center justify-center"
            >
              <span className="text-[10px] uppercase tracking-widest text-black/20">Partner</span>
            </div>
          ))}
        </div>
      </section>

      <CTABanner
        title={t('cta.title')}
        primaryCta={{ label: t('cta.partnerCta'), href: '/contact' }}
        secondaryCta={{ label: t('cta.memberCta'), href: '/join' }}
      />

      <Footer />
    </>
  );
}
