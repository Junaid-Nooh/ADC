import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTABanner from '@/components/blocks/CTABanner';
import PersonCard from '@/components/PersonCard';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export default async function LeadershipPage() {
  const t = await getTranslations('leadership');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="Leadership"
      />

      {/* Board of Directors */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader
          eyebrow={t('board.eyebrow')}
          title={t('board.title')}
          body={t('board.body')}
          className="mb-12"
        />
        {/* Chairman */}
        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 items-start mb-12">
          <div className="border border-black/8 rounded-lg overflow-hidden">
            <ImagePlaceholder className="h-[320px]" label={t('board.chairmanName')} />
            <div className="p-5">
              <p className="text-[12px] uppercase tracking-widest text-black/40 mb-1">{t('board.chairmanRole')}</p>
              <h3 className="text-[20px] font-medium">{t('board.chairmanName')}</h3>
            </div>
          </div>
          <p className="text-[14px] text-black/45 italic mt-4">{t('board.pending')}</p>
        </div>
        {/* Board grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="border border-black/8 rounded-lg overflow-hidden">
              <ImagePlaceholder className="h-[180px]" label={`Board Member ${i + 1}`} />
              <div className="p-3">
                <p className="text-[11px] uppercase tracking-widest text-black/25">{t('board.boardMemberRole')}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Executive Team */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader
          eyebrow={t('executive.eyebrow')}
          title={t('executive.title')}
          body={t('executive.body')}
          className="mb-4"
        />
        <p className="text-[14px] text-black/45 italic mb-12">{t('executive.pending')}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <PersonCard
              key={i}
              name={i === 0 ? t('executive.dgRole') : `Director ${i}`}
              role={i === 0 ? t('executive.dgRole') : t('executive.directorRole')}
            />
          ))}
        </div>
      </section>

      {/* Governance */}
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <SectionHeader
          eyebrow={t('governance.eyebrow')}
          title={t('governance.title')}
          body={t('governance.body')}
          className="mb-10"
        />
        <p className="text-[15px] text-black/50 mb-6">{t('governance.committeesTitle')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {([0, 1, 2, 3, 4] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-6 bg-white">
              <h3 className="text-[16px] font-semibold mb-2">{t(`governance.c${i}Title`)}</h3>
              <p className="text-[14px] text-black/55 leading-relaxed">{t(`governance.c${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/join' }}
        secondaryCta={{ label: t('cta.contactCta'), href: '/contact' }}
      />

      <Footer />
    </>
  );
}
