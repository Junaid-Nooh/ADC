import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';

export default async function NotFound() {
  const t = await getTranslations('notFound');

  return (
    <>
      <Navbar />
      <section className="relative min-h-screen flex flex-col items-center justify-center page-x text-center">
        <p className="text-[120px] font-medium text-black/8 leading-none mb-4">{t('eyebrow')}</p>
        <h1 className="text-[48px] font-medium leading-tight mb-4 -mt-8">{t('title')}</h1>
        <p className="text-[18px] font-light text-black/55 mb-10 max-w-[480px]">{t('body')}</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Button variant="solid-dark" size="lg" href="/home">{t('homeCta')}</Button>
          <Button variant="outline-dark" size="lg" href="/contact">{t('contactCta')}</Button>
        </div>
      </section>
      <Footer />
    </>
  );
}
