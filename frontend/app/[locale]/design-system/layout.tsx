import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import LocaleSwitch from './_LocaleSwitch';

export const dynamic = 'force-dynamic';

const NAV = [
  { href: '/design-system', label: 'Overview' },
  { href: '/design-system/tokens', label: 'Tokens' },
  { href: '/design-system/motion', label: 'Motion' },
  { href: '/design-system/primitives', label: 'Primitives' },
  { href: '/design-system/components', label: 'Components' },
  { href: '/design-system/blocks', label: 'Blocks' },
  { href: '/design-system/templates', label: 'Templates' },
];

export default async function DesignSystemLayout({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }
  const locale = await getLocale();

  return (
    <div className="min-h-screen bg-surface text-foreground">
      <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-section border-b border-divider">
        <div className="page-x py-4 flex flex-wrap items-center justify-between gap-4">
          <Link href={`/${locale}/design-system`} className="text-heading-1 font-semibold">
            ADC Design System <span className="text-foreground-subtle">— dev</span>
          </Link>
          <nav className="flex flex-wrap gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={`/${locale}${item.href}`}
                className="text-body-sm px-3 py-1.5 rounded-pill text-foreground-muted hover:bg-scrim-5"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <LocaleSwitch />
        </div>
      </header>
      <main className="pb-24">{children}</main>
    </div>
  );
}
