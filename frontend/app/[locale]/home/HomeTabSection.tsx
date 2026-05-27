'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Button from '@/components/Button';

const TABS = [0, 1, 2, 3, 4, 5] as const;

const HREFS = ['/services', '/grow/policy-agenda', '/grow/market-intelligence', '/grow/market-expansion', '/join', '/grow/innovate'];

export default function HomeTabSection() {
  const t = useTranslations('home.support');
  const [active, setActive] = useState(0);

  return (
    <section className="relative page-x py-24 border-t border-black/8 border-b border-black/8">
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-16 items-start">
        {/* Tab list */}
        <div className="flex flex-col gap-1 pt-2">
          <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-6">{t('eyebrow')}</p>
          {TABS.map((i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`text-start text-[28px] py-2 border-s-2 ps-4 leading-tight transition-colors ${
                active === i
                  ? 'font-semibold text-black border-brand-blue'
                  : 'font-normal text-black/30 border-transparent hover:text-black/60'
              }`}
            >
              {t(`tab${i}`)}
            </button>
          ))}
        </div>

        {/* Panel */}
        {TABS.map((i) =>
          active === i ? (
            <div key={i} className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-10 items-center">
              <div>
                <h3 className="text-[36px] font-medium leading-tight mb-4">{t(`panel${i}Title`)}</h3>
                <p className="text-[17px] font-light text-black/60 leading-relaxed mb-6">{t(`panel${i}Body`)}</p>
                <Button variant="outline-dark" size="md" href={HREFS[i]}>
                  {t(`panel${i}Cta`)}
                </Button>
              </div>
              <ImagePlaceholder className="h-[360px] rounded-lg" label={t(`tab${i}`)} />
            </div>
          ) : null
        )}
      </div>
    </section>
  );
}
