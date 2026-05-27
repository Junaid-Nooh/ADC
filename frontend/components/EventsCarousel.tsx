'use client';

import { useRef } from 'react';
import { useTranslations } from 'next-intl';

const IMAGES: Record<number, string> = {
  0: '/images/arbitratead-process-02.png',
  1: '/images/arbitrateAD/arbitrate-about-1.png',
  2: '/images/arbitrateAD/arbitrate-about-2.png',
  3: '/images/arbitratead-process-01.png',
};

export default function EventsCarousel() {
  const t = useTranslations('arbitratead.events');
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
  };

  return (
    <section className="py-20 border-b border-black/8">
      {/* Header row */}
      <div className="page-x flex items-end justify-between mb-8">
        <div>
          <p className="text-[13px] text-black/40 mb-2">
            {t('eyebrow')}
          </p>
          <h2 className="text-[32px] font-bold leading-tight text-black">
            {t('title')}
          </h2>
        </div>

        {/* Prev / Next buttons */}
        <div className="flex gap-2 pb-1">
          <button
            onClick={() => scroll('left')}
            aria-label="Previous"
            className="w-9 h-9 rounded-full border border-black/15 flex items-center justify-center text-black/40 hover:border-black/40 hover:text-black transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M9 11L5 7L9 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label="Next"
            className="w-9 h-9 rounded-full border border-black/15 flex items-center justify-center text-black/40 hover:border-black/40 hover:text-black transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M5 3L9 7L5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Scrollable card row */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-2"
        style={{
          paddingInlineStart: 'clamp(32px, 8vw, 120px)',
          paddingInlineEnd: 'clamp(32px, 8vw, 120px)',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {([0, 1, 2, 3] as const).map((i) => (
          <a
            key={i}
            href="#"
            className="group flex flex-col shrink-0"
            style={{ width: '260px', scrollSnapAlign: 'start' }}
          >
            {/* Card image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGES[i]}
              alt=""
              className="w-full rounded-lg object-cover mb-4"
              style={{ height: '168px' }}
            />

            {/* Event title */}
            <h4 className="text-[15px] font-bold text-black leading-snug mb-3 flex-1">
              {t(`event${i}Title`)}
            </h4>

            {/* Date + location + arrow */}
            <div className="flex items-center justify-between">
              <p className="text-[12px] text-black/40 leading-none">
                {t(`event${i}Date`)}
                <span className="mx-1.5">·</span>
                {t(`event${i}Location`)}
              </p>
              <span className="text-[13px] text-black/30 group-hover:text-black transition-colors ms-3">
                →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
