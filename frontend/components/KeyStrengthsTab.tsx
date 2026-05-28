'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

const IMAGES: Record<number, string> = {
  0: '/images/arbitrateAD/arbitrate-about-1.png',
  1: '/images/arbitratead-about-right.png',
  2: '/images/arbitratead-process-02.png',
  3: '/images/arbitrateAD/arbitrate-about-2.png',
  4: '/images/arbitratead-process-03.png',
};

export default function KeyStrengthsTab() {
  const t = useTranslations('arbitratead.strengths');
  const [active, setActive] = useState(0);

  return (
    <section
      className="relative overflow-hidden border-b border-surface/10 min-h-[620px]"
      style={{
        background:
          "url('/images/arbitrateAD/why-arbitrate-bg.png') center / cover no-repeat",
      }}
    >
      <div className="flex items-stretch min-h-[620px]">
        <div
          className="flex flex-col justify-center shrink-0 w-[38%] py-18 page-x pe-12"
        >
          <p className="text-ui-md uppercase tracking-[.2em] text-surface/45 mb-5">
            {t('eyebrow')}
          </p>
          <h2 className="text-display-1 text-surface">{t('title')}</h2>
        </div>

        <div className="flex-1 bg-glass-22 page-x py-10 px-12">
          {([0, 1, 2, 3, 4] as const).map((i) => {
            const isOpen = active === i;
            return (
              <div
                key={i}
                className={`border-b last:border-0 ${isOpen ? 'border-surface/15' : 'border-surface/10'}`}
              >
                {isOpen ? (
                  <div className="py-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-display-3 font-bold text-surface">{t(`item${i}Title`)}</h3>
                      <span className="text-body-sm text-surface/30 shrink-0 ms-6 mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-body-sm text-surface/55 mb-5">{t(`item${i}Body`)}</p>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={IMAGES[i]}
                      alt=""
                      className="w-full rounded-card object-cover h-[210px]"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className="w-full text-start py-4 text-heading-1 text-surface/45 hover:text-surface/75 transition-colors"
                  >
                    {t(`item${i}Title`)}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
