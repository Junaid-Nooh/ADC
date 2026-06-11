'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

interface Props {
  locale: string;
}

export default function ExploreSubNav({ locale }: Props) {
  const pathname = usePathname();
  const t = useTranslations('nav.panels.explore');

  const items = [
    { key: 'about', href: `/${locale}/about`, label: t('about') },
    { key: 'chairmansMessage', href: `/${locale}/about/chairmans-message`, label: t('chairmansMessage') },
    { key: 'visionMission', href: `/${locale}/about/vision-and-mission`, label: t('visionMission') },
    { key: 'ourHistory', href: `/${locale}/about/our-history`, label: t('ourHistory') },
    { key: 'leadership', href: `/${locale}/about/leadership`, label: t('leadership') },
    { key: 'partners', href: `/${locale}/about/partners`, label: t('partners') },
  ];

  return (
    <div className="relative bg-surface border-b border-divider">
      <nav
        aria-label={t('subNavAriaLabel')}
        className="overflow-x-auto scrollbar-none"
      >
        <div className="page-x flex items-stretch gap-0 min-w-max">
          {items.map((item) => {
            const isActive = pathname === item.href || pathname === `${item.href}/`;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`
                  flex items-center h-12 px-4 text-body-sm whitespace-nowrap border-b-2 transition-colors
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset
                  ${isActive
                    ? 'border-brand text-foreground font-medium'
                    : 'border-transparent text-foreground-muted hover:text-foreground hover:border-divider'
                  }
                `}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
      {/* Fade signals horizontal overflow on narrow viewports — direction flips in RTL */}
      <div
        className="absolute inset-y-0 end-0 w-8 ltr:bg-gradient-to-l rtl:bg-gradient-to-r from-surface to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}
