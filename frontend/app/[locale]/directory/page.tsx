import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import CTABanner from '@/components/blocks/CTABanner';
import DirectorySearch from './DirectorySearch';

export default async function DirectoryPage() {
  const t = await getTranslations('directory');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="Business Directory"
      />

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
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
      />

      <Footer />
    </>
  );
}
