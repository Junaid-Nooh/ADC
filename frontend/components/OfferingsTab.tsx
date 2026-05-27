'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function OfferingsTab() {
  const t = useTranslations('arbitratead.offerings');
  const [active, setActive] = useState(0);

  return (
    <section className="relative page-x py-24 border-b border-black/[0.08]">
      {/* Header */}
      <div className="mb-10">
        <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-3">
          {t('eyebrow')}
        </p>
        <h2 className="text-[42px] font-bold leading-tight max-w-130">
          {t('title')}
        </h2>
      </div>

      {/* Two-column: static image left, accordion right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Image — static, full height */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/arbitratead-offerings.png"
          alt=""
          className="w-full rounded-lg object-cover"
          style={{ height: '580px' }}
        />

        {/* Accordion */}
        <div>
          {([0, 1, 2, 3] as const).map((i) => {
            const isOpen = active === i;
            return (
              <div key={i} className="border-b border-black/8">
                {/* Row header — always visible */}
                <button
                  onClick={() => setActive(i)}
                  className="w-full flex items-center justify-between py-5 text-start group"
                >
                  <span
                    className="text-[16px] leading-snug transition-colors duration-200"
                    style={{
                      fontWeight: isOpen ? 700 : 500,
                      color: isOpen ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.55)',
                    }}
                  >
                    {t(`tab${i}`)}
                  </span>
                  <span
                    className="text-[22px] leading-none shrink-0 ms-4 transition-colors duration-200"
                    style={{ color: isOpen ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.3)' }}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {/* Expanded body */}
                {isOpen && (
                  <div className="pb-8">
                    <p className="text-[15px] font-light text-black/60 leading-relaxed mb-6">
                      {t(`panel${i}Body`)}
                    </p>

                    {/* Feature bullets with blue diamond */}
                    <div className="space-y-3 mb-8">
                      {([0, 1, 2] as const).map((f) => (
                        <div key={f} className="flex items-start gap-3">
                          <svg
                            width="12" height="12"
                            viewBox="0 0 12 12"
                            className="shrink-0 mt-0.75"
                            aria-hidden="true"
                          >
                            <path
                              d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z"
                              fill="#0082F0"
                            />
                          </svg>
                          <span className="text-[14px] text-black/60 leading-snug">
                            {t(`panel${i}Feature${f}`)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* CTAs */}
                    <div className="flex items-center gap-5 flex-wrap">
                      <button className="border border-black/20 text-black text-[14px] px-6 py-2.5 rounded-lg hover:bg-black/3 transition-colors">
                        {t(`panel${i}Cta`)}
                      </button>
                      <a
                        href="#"
                        className="text-[14px] text-black/45 hover:text-black transition-colors"
                      >
                        {t('learnMore')}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
