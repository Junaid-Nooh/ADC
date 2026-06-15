import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Sora, Alexandria } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import '../globals.css';

const sora = Sora({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ADCCI — Abu Dhabi Chamber of Commerce & Industry',
  description:
    'The Abu Dhabi Chamber of Commerce and Industry — supporting business growth through its network of affiliated institutions.',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const isRTL = locale === 'ar';

  return (
    <html
      lang={locale}
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`${sora.variable} ${alexandria.variable}`}
    >
      <body className="bg-white text-black antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
