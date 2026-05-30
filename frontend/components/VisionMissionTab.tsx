'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function VisionMissionTab() {
  const t = useTranslations('arbitratead.visionMission');
  const [active, setActive] = useState<'vision' | 'mission'>('vision');

  const title = active === 'vision' ? t('visionTitle') : t('missionTitle');
  const body = active === 'vision' ? t('visionBody') : t('missionBody');

  return (
    <section className="relative page-x overflow-hidden flex flex-col justify-between h-[800px] py-18 vm-bg">
      {/* World map decoration */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 inset-e-0 w-[60%] pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, white 32%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, white 32%)',
        }}
      >
        <Image
          src="/images/arbitrateAD/world-map.png"
          alt=""
          width={900}
          height={500}
          loading="lazy"
          className="w-full object-cover"
        />
      </div>

      <div className="relative z-10">
        <p className="text-ui-md uppercase tracking-[.2em] text-white/45 mb-4">
          {t('eyebrow')}
        </p>

        {/* Indicator track */}
        <div className="flex mb-5 w-72">
          <div className={`h-0.5 flex-1 transition-colors duration-300 ${active === 'vision' ? 'bg-white' : 'bg-glass-22'}`} />
          <div className={`h-0.5 flex-1 transition-colors duration-300 ${active === 'mission' ? 'bg-white' : 'bg-glass-22'}`} />
        </div>

        <div className="flex gap-8">
          {(['vision', 'mission'] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setActive(id)}
              className={`text-display-3 font-bold transition-colors duration-300 appearance-none border-0 bg-transparent p-0 cursor-pointer outline-none ${active === id ? 'text-white' : 'text-white/30'}`}
            >
              {id === 'vision' ? t('visionLabel') : t('missionLabel')}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-12">
        <div className="max-w-[50%]">
          <h2 key={active} className="text-white font-bold leading-tight text-display-0">
            {title}
          </h2>
        </div>
        <div className="max-w-[36%] pb-1">
          <p key={`${active}-body`} className="text-white/60 text-body-md">{body}</p>
        </div>
      </div>
    </section>
  );
}
