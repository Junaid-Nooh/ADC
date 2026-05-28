'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';

export default function LocaleSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const otherLocale = locale === 'ar' ? 'en' : 'ar';
  // pathname is e.g. /en/design-system/tokens — swap the leading locale segment.
  const otherHref = pathname.replace(new RegExp(`^/${locale}(/|$)`), `/${otherLocale}$1`);

  return (
    <Link
      href={otherHref}
      className="text-body-sm px-3 py-1.5 rounded-pill border border-divider hover:border-foreground"
    >
      {locale === 'ar' ? 'EN — English' : 'AR — العربية'}
    </Link>
  );
}
