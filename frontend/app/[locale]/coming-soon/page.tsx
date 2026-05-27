import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export default async function ComingSoonPage() {
  const t = await getTranslations('comingSoon');

  return (
    <>
      <Navbar />
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <ImagePlaceholder className="h-full w-full" label="Coming Soon" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 page-x text-white max-w-[680px]">
          <p className="text-[13px] uppercase tracking-[.14em] text-white/60 mb-4">{t('eyebrow')}</p>
          <h1 className="text-[64px] font-medium leading-[1.05] mb-6">{t('title')}</h1>
          <p className="text-[18px] font-light text-white/70 leading-relaxed mb-10">{t('body')}</p>
          <form className="flex gap-3 mb-8">
            <input
              type="email"
              placeholder={t('emailPlaceholder')}
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-5 py-3 text-[15px] text-white placeholder-white/40 focus:outline-none focus:border-white/50"
            />
            <Button variant="solid-light" size="md" type="submit">
              {t('notifyLabel')}
            </Button>
          </form>
          <Button variant="outline-light" size="sm" href="/home">{t('backCta')}</Button>
        </div>
      </section>
      <Footer />
    </>
  );
}
