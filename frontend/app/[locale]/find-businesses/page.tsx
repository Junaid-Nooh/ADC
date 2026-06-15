import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';

// TODO: Find Businesses — member business directory stub.
// Real content, search integration, and TAMM gateway pending.
// See HUMAN-TASKS.md for details.

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function FindBusinessesPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'findBusinesses' });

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
        imageSrc="/images/about/about-page-bg.png"
        locale={locale}
      />

      <div className="relative z-[20] bg-surface">
        {/* TODO: Business directory search and listing — content pending */}
        <section className="page-x section-y-md">
          <p className="text-body-lg text-foreground-muted">
            {t('placeholder.body')}
          </p>
        </section>

        <Footer />
      </div>
    </div>
  );
}
