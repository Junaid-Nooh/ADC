import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import Button from '@/components/Button';
import TagPill from '@/components/TagPill';

export default async function SearchPage() {
  const t = await getTranslations('search');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="Search"
      />

      {/* Search */}
      <section className="relative page-x py-16 border-b border-black/8">
        <div className="flex gap-4">
          <input
            type="search"
            placeholder={t('form.placeholder')}
            className="flex-1 border border-black/15 rounded-lg px-5 py-4 text-[17px] focus:outline-none focus:border-black/40"
          />
          <Button variant="solid-dark" size="lg" type="submit">{t('form.submit')}</Button>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-3 mt-6 overflow-x-auto">
          {(['all', 'services', 'events', 'news', 'pages'] as const).map((f) => (
            <button
              key={f}
              className="text-[13px] px-4 py-1.5 rounded-full border border-black/15 text-black/60 hover:text-black whitespace-nowrap transition-colors"
            >
              {t(`filter.${f}`)}
            </button>
          ))}
        </div>
      </section>

      {/* Popular searches */}
      <section className="relative page-x py-16 border-b border-black/8">
        <p className="text-[15px] font-medium mb-4">{t('popular.title')}</p>
        <div className="flex flex-wrap gap-2">
          {(['t0', 't1', 't2', 't3', 't4'] as const).map((key) => (
            <TagPill key={key} label={t(`popular.${key}`)} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
