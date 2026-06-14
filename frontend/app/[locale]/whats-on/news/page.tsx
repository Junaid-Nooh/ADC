import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Card from '@/components/Card';
import Button from '@/components/Button';

export default async function NewsPage() {
  const t = await getTranslations('news');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="News & Insights"
      />

      {/* Filter */}
      <div className="page-x py-6 border-b border-black/8 flex gap-3 overflow-x-auto">
        {(['all', 'news', 'insights', 'pressReleases', 'memberStories'] as const).map((f) => (
          <button
            key={f}
            className="text-[13px] px-4 py-1.5 rounded-full border border-black/15 text-black/60 hover:text-black whitespace-nowrap transition-colors"
          >
            {t(`filter.${f}`)}
          </button>
        ))}
      </div>

      {/* Featured */}
      <section className="relative page-x py-16 border-b border-black/8">
        <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-6">{t('featured.eyebrow')}</p>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-10 items-center">
          <div>
            <p className="text-[12px] text-black/40 mb-2">{t('n0Type')} · {t('n0Date')}</p>
            <h2 className="text-[36px] font-medium leading-tight mb-4">{t('n0Title')}</h2>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mb-6">{t('n0Body')}</p>
            <Button variant="outline-dark" size="md" href="/whats-on/news">
              {t('featured.eyebrow')} →
            </Button>
          </div>
          <div className="h-[300px] img-ph rounded-lg" />
        </div>
      </section>

      {/* News grid */}
      <section className="relative page-x py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {([1, 2, 3] as const).map((i) => (
            <Card
              key={i}
              variant="news"
              badge={t(`n${i}Type` as Parameters<typeof t>[0])}
              title={t(`n${i}Title` as Parameters<typeof t>[0])}
              body={t(`n${i}Body` as Parameters<typeof t>[0])}
              date={t(`n${i}Date` as Parameters<typeof t>[0])}
              imageLabel="News"
              href="/whats-on/news"
            />
          ))}
        </div>
      </section>

      <ClosingCTASection
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
        secondaryCta={{ label: t('cta.pressEmail'), href: '/contact' }}
      />

      <Footer />
    </>
  );
}
