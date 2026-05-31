'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';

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
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden section-h-ks arbitratead-ks-bg">
      <div className="flex items-stretch section-h-ks">
        <div className="flex flex-col justify-center shrink-0 w-full lg:w-2/5 py-18 page-x pe-12">
          <p className="text-body-md font-light text-surface/40 mb-5">
            {t('eyebrow')}
          </p>
          <h2 className="text-display-0 text-surface">{t('title')}</h2>
        </div>

        {/* Float the glass panel — outer wrapper supplies the gap from section edges */}
        <div className="flex-1 py-10 pe-10">
          <div className="bg-glass-30 backdrop-blur-heavy rounded-card px-10 py-10 h-full overflow-hidden">
            {([0, 1, 2, 3, 4] as const).map((i) => {
              const isOpen = active === i;
              return (
                <div
                  key={i}
                  className={`border-b last:border-0 ${isOpen ? 'border-surface/15' : 'border-surface/10'}`}
                >
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={isOpen}
                    aria-controls={`ks-panel-${i}`}
                    className="w-full flex items-center justify-between gap-4 text-start py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <span
                      className={`transition-colors ${
                        isOpen
                          ? 'text-display-1 font-bold text-surface'
                          : 'text-display-2 text-surface/50 hover:text-surface/75'
                      }`}
                    >
                      {t(`item${i}Title`)}
                    </span>
                    {isOpen && (
                      <span className="text-display-3 text-surface shrink-0" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`ks-panel-${i}`}
                        initial={{ height: 0 }}
                        animate={{
                          height: 'auto',
                          transition: shouldReduceMotion ? { duration: 0 } : transitions.accordionSwap,
                        }}
                        exit={{
                          height: 0,
                          transition: shouldReduceMotion ? { duration: 0 } : transitions.accordionSwap,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6">
                          <p className="text-body-md text-surface/70 mb-5">
                            {t(`item${i}Body`)}
                          </p>
                          <Image
                            src={IMAGES[i]}
                            alt=""
                            width={800}
                            height={210}
                            loading="lazy"
                            className="w-full rounded-card object-cover h-panel-image"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
