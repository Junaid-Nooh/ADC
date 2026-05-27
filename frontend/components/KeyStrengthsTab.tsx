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
      className="relative overflow-hidden border-b border-white/10"
      style={{
        background:
          "url('/images/arbitrateAD/why-arbitrate-bg.png') center / cover no-repeat",
        minHeight: '620px',
      }}
    >
      <div className="flex items-stretch" style={{ minHeight: '620px' }}>

        {/* ── Left: eyebrow + title ── */}
        <div
          className="flex flex-col justify-center shrink-0"
          style={{
            width: '38%',
            paddingTop: '72px',
            paddingBottom: '72px',
            paddingInlineStart: 'clamp(32px, 8vw, 120px)',
            paddingInlineEnd: '48px',
          }}
        >
          <p className="text-[11px] uppercase tracking-[.2em] text-white/45 mb-5">
            {t('eyebrow')}
          </p>
          <h2 className="text-[38px] font-bold leading-tight text-white">
            {t('title')}
          </h2>
        </div>

        {/* ── Right: accordion panel ── */}
        <div
          className="flex-1"
          style={{
            backgroundColor: 'rgba(255,255,255,0.07)',
            padding: '40px 48px',
            paddingInlineEnd: 'clamp(32px, 8vw, 120px)',
          }}
        >
          {([0, 1, 2, 3, 4] as const).map((i) => {
            const isOpen = active === i;
            return (
              <div
                key={i}
                className={`border-b last:border-0 ${
                  isOpen ? 'border-white/15' : 'border-white/10'
                }`}
              >
                {isOpen ? (
                  /* Expanded state */
                  <div className="py-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-[22px] font-bold text-white leading-snug">
                        {t(`item${i}Title`)}
                      </h3>
                      <span className="text-[13px] text-white/30 shrink-0 ms-6 mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-[13px] text-white/55 leading-relaxed mb-5">
                      {t(`item${i}Body`)}
                    </p>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={IMAGES[i]}
                      alt=""
                      className="w-full rounded-lg object-cover"
                      style={{ height: '210px' }}
                    />
                  </div>
                ) : (
                  /* Collapsed state */
                  <button
                    onClick={() => setActive(i)}
                    className="w-full text-start py-4 text-[16px] text-white/45 hover:text-white/75 transition-colors duration-200"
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
