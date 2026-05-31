'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions, spring } from '@/lib/motion';

const TAB_ORDER = { vision: 0, mission: 1 } as const;

// direction +1 = going right (vision→mission), -1 = going left (mission→vision)
// x distances are intentionally small (8/4px) — opacity carries the transition
const slideVariants = {
  initial: (dir: number) => ({ opacity: 0, x: dir * -8 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * 4 }),
};
const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit:    { opacity: 0 },
};

export default function VisionMissionTab() {
  const t = useTranslations('arbitratead.visionMission');
  const [active, setActive]       = useState<'vision' | 'mission'>('vision');
  const [direction, setDirection] = useState(0);
  const reduced = useReducedMotion();

  const title = active === 'vision' ? t('visionTitle') : t('missionTitle');
  const body   = active === 'vision' ? t('visionBody')  : t('missionBody');

  const variants = reduced ? fadeVariants : slideVariants;

  const handleSelect = (id: 'vision' | 'mission') => {
    setDirection(TAB_ORDER[id] - TAB_ORDER[active]);
    setActive(id);
  };

  const springTransition = reduced ? { duration: 0 } : spring;

  return (
    <section className="relative page-x overflow-hidden flex flex-col justify-between section-h-vm py-20 arbitratead-vm-bg">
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
        <p className="text-body-md font-light text-surface mb-3">
          {t('eyebrow')}
        </p>

        {/*
          inline-flex flex-col: container shrinks to button-row width.
          Indicator track fills that same width as two connected flex-1 halves.
        */}
        <div className="inline-flex flex-col mb-4">
          <div className="flex mb-2" aria-hidden="true">
            {(['vision', 'mission'] as const).map((id) => (
              <div key={id} className="relative flex-1 h-0.5">
                <div className="absolute inset-0 bg-glass-22" />
                {active === id && (
                  <motion.div
                    layoutId="vm-tab-indicator"
                    className="absolute inset-0 bg-surface"
                    transition={springTransition}
                  />
                )}
              </div>
            ))}
          </div>
          <div role="tablist" className="flex gap-8">
            {(['vision', 'mission'] as const).map((id) => (
              <button
                key={id}
                role="tab"
                aria-selected={active === id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`text-display-1 transition-colors duration-300 appearance-none border-0 bg-transparent p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                  active === id ? 'text-surface font-bold' : 'text-surface/30 font-medium'
                }`}
              >
                {id === 'vision' ? t('visionLabel') : t('missionLabel')}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-12">
        {/* Title — clips the horizontal slide */}
        <div className="max-w-[50%] overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.h2
              key={active}
              custom={direction}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={reduced ? { duration: 0 } : transitions.modal}
              className="text-surface font-bold text-display-0"
            >
              {title}
            </motion.h2>
          </AnimatePresence>
        </div>
        {/* Body — slight delay for stagger feel */}
        <div className="max-w-[36%] pb-1 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.p
              key={`${active}-body`}
              custom={direction}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={reduced ? { duration: 0 } : { ...transitions.modal, delay: 0.05 }}
              className="text-surface text-body-md"
            >
              {body}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
