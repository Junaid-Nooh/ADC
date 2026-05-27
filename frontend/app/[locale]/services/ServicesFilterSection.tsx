'use client';

import { useState } from 'react';
import Card from '@/components/Card';

interface Service {
  badge: string;
  title: string;
  body: string;
}

interface Props {
  eyebrow: string;
  title: string;
  cats: string[];
  services: Service[];
}

export default function ServicesFilterSection({ eyebrow, title, cats, services }: Props) {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="relative page-x py-24 border-b border-black/8">
      <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-3">{eyebrow}</p>
      <h2 className="text-[48px] font-medium leading-[1.1] mb-8">{title}</h2>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {cats.map((cat, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`px-5 py-2 rounded-lg text-[13px] transition-colors ${
              active === i
                ? 'bg-black text-white'
                : 'border border-black/15 text-black/60 hover:text-black'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <Card
            key={i}
            badge={s.badge}
            title={s.title}
            body={s.body}
            imageLabel={s.badge}
            href="/services"
            ctaLabel="→"
          />
        ))}
      </div>
    </section>
  );
}
