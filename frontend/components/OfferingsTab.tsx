'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export default function OfferingsTab() {
  const t = useTranslations('arbitratead.offerings');
  const [active, setActive] = useState(0);

  return (
    <section className="relative page-x section-y-md border-b border-divider">
      <div className="mb-10">
        <p className="text-ui-md uppercase tracking-[.14em] text-foreground-subtle mb-3">
          {t('eyebrow')}
        </p>
        <h2 className="text-display-1 max-w-[520px]">{t('title')}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/arbitratead-offerings.png"
          alt=""
          className="w-full rounded-card object-cover h-[580px]"
        />

        <div>
          {([0, 1, 2, 3] as const).map((i) => {
            const isOpen = active === i;
            return (
              <div key={i} className="border-b border-divider">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between py-5 text-start"
                >
                  <span
                    className={`text-heading-1 transition-colors ${isOpen ? 'font-bold text-foreground' : 'font-medium text-foreground-muted'}`}
                  >
                    {t(`tab${i}`)}
                  </span>
                  <span
                    className={`text-display-3 ms-4 transition-colors ${isOpen ? 'text-foreground-muted' : 'text-foreground-subtle'}`}
                    aria-hidden="true"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-8">
                    <p className="text-body-lg text-foreground-muted mb-6">{t(`panel${i}Body`)}</p>

                    <div className="space-y-3 mb-8">
                      {([0, 1, 2] as const).map((f) => (
                        <div key={f} className="flex items-start gap-3">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            className="shrink-0 mt-1 text-brand"
                            aria-hidden="true"
                          >
                            <path
                              d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z"
                              fill="currentColor"
                            />
                          </svg>
                          <span className="text-body-md text-foreground-muted">
                            {t(`panel${i}Feature${f}`)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-5 flex-wrap">
                      <button className="border border-foreground/20 text-foreground text-body-md px-6 py-2.5 rounded-btn hover:bg-scrim-5 transition-colors">
                        {t(`panel${i}Cta`)}
                      </button>
                      <a href="#" className="text-body-md text-foreground-subtle hover:text-foreground transition-colors">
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
