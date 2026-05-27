'use client';

import { useState } from 'react';
import Accordion from '@/components/Accordion';

interface FaqItem {
  question: string;
  answer: string;
}

interface Props {
  cats: Record<string, string>;
  allFaqs: Record<string, FaqItem[]>;
  searchEyebrow: string;
  searchPlaceholder: string;
  searchHint: string;
}

export default function FaqsSection({ cats, allFaqs, searchEyebrow, searchPlaceholder, searchHint }: Props) {
  const [active, setActive] = useState<string>('all');

  const displayed =
    active === 'all'
      ? Object.values(allFaqs).flat()
      : allFaqs[active] ?? [];

  const catKeys = Object.keys(cats);

  return (
    <>
      {/* Search bar */}
      <section className="relative page-x py-10 border-b border-black/8 bg-black/[0.02]">
        <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-3">{searchEyebrow}</p>
        <input
          type="search"
          placeholder={searchPlaceholder}
          className="w-full max-w-[600px] border border-black/15 rounded-lg px-5 py-3 text-[15px] focus:outline-none focus:border-black/40"
        />
        <p className="text-[12px] text-black/30 mt-3">{searchHint}</p>
      </section>

      {/* Category tabs + accordion */}
      <section className="relative page-x py-16 border-b border-black/8">
        {/* Tabs */}
        <div className="flex border-b border-black/10 mb-10 overflow-x-auto">
          {catKeys.map((key) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`px-6 py-3 text-[14px] border-b-2 -mb-px transition-colors whitespace-nowrap ${
                active === key
                  ? 'font-medium text-black border-black'
                  : 'font-normal text-black/40 border-transparent hover:text-black/70'
              }`}
            >
              {cats[key]}
            </button>
          ))}
        </div>

        <Accordion items={displayed} />
      </section>
    </>
  );
}
