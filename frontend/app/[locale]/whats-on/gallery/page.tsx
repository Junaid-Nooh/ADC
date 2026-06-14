import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import ImagePlaceholder from '@/components/ImagePlaceholder';

const FILTERS = ['all', 'events', 'leadership', 'milestones', 'programmes'] as const;

export default async function GalleryPage() {
  const t = await getTranslations('gallery');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="Gallery"
      />

      {/* Filter tabs */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-black/8 page-x">
        <div className="flex gap-0 overflow-x-auto">
          {FILTERS.map((f) => (
            <button
              key={f}
              className="text-[13px] text-black/50 hover:text-black px-5 py-4 whitespace-nowrap transition-colors"
            >
              {t(`filter.${f}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery grid */}
      <section className="relative page-x py-16">
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          {[220, 280, 180, 240, 300, 200, 260, 220, 280, 190, 240, 200].map((h, i) => (
            <div key={i} className="break-inside-avoid">
              <ImagePlaceholder className={`w-full rounded-lg`} style={{ height: h }} label={`Gallery ${i + 1}`} />
            </div>
          ))}
        </div>
      </section>

      <ClosingCTASection
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
        secondaryCta={{ label: t('cta.contactCta'), href: '/contact' }}
      />

      <Footer />
    </>
  );
}
