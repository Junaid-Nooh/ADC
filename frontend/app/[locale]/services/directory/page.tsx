import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import CTABanner from '@/components/blocks/CTABanner';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';
import DirectorySearch from './DirectorySearch';

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function DirectoryPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'directory' });

  return (
    <div className="relative overflow-x-clip">
      <GlobalLineTrack />
      <GlobalLineBeam />
      <Navbar />

      <PageHero
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel={t('hero.imageLabel')}
      />

      {/* Post-hero: bg-surface + z-[20] makes this layer opaque, covering the global line (z-[15]) */}
      <div className="relative z-[20] bg-surface">
        <DirectorySearch
          searchPlaceholder={t('search.placeholder')}
          filterSector={t('search.filterSector')}
          filterSize={t('search.filterSize')}
          filterArea={t('search.filterArea')}
          submitLabel={t('search.submit')}
          viewProfile={t('results.viewProfile')}
        />

        <CTABanner
          title={t('cta.title')}
          body={t('cta.body')}
          variant="light"
          primaryCta={{ label: t('cta.joinCta'), href: `/${locale}/membership` }}
        />

        <Footer />
      </div>
    </div>
  );
}
