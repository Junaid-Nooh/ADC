'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions, spring } from '@/lib/motion';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

interface Statement {
  title: string;
  body: string;
}

export interface VisionMissionPanelProps {
  vision: Statement;
  mission: Statement;
  visionLabel: string;
  missionLabel: string;
  eyebrow?: string;
  bgImage?: string;
}

const TAB_ORDER = { vision: 0, mission: 1 } as const;

const slideVariants = {
  initial: (dir: number) => ({ opacity: 0, x: dir * -8 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * 4 }),
};
const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export default function VisionMissionPanel({
  vision,
  mission,
  visionLabel,
  missionLabel,
  eyebrow,
  bgImage = '/images/arbitrateAD/background.png',
}: VisionMissionPanelProps) {
  const [active, setActive] = useState<'vision' | 'mission'>('vision');
  const [direction, setDirection] = useState(0);
  const reduced = useReducedMotion();

  const current = active === 'vision' ? vision : mission;
  const variants = reduced ? fadeVariants : slideVariants;

  const handleSelect = (id: 'vision' | 'mission') => {
    setDirection(TAB_ORDER[id] - TAB_ORDER[active]);
    setActive(id);
  };

  return (
    <section className="relative overflow-hidden section-h-vm">
      <Image
        src={bgImage}
        alt=""
        fill
        className="object-cover object-center"
        aria-hidden="true"
      />

      {/* Content — full height flex column, tabs top, title+body bottom */}
      <motion.div
        className="relative z-10 page-x h-full flex flex-col justify-between py-20 section-h-vm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={reduced ? { duration: 0 } : transitions.modal}
        viewport={VIEWPORT}
      >

        {/* TOP: eyebrow + animated tab switcher */}
        <div>
          {eyebrow && (
            <p className="text-body-md font-light text-surface/70 mb-3">{eyebrow}</p>
          )}
          <div className="inline-flex flex-col">
            {/* Sliding indicator bar above tab labels */}
            <div className="flex mb-2" aria-hidden="true">
              {(['vision', 'mission'] as const).map((id) => (
                <div key={id} className="relative flex-1 h-0.5">
                  <div className="absolute inset-0 bg-glass-22" />
                  {active === id && (
                    <motion.div
                      layoutId="vm-panel-indicator"
                      className="absolute inset-0 bg-surface"
                      transition={reduced ? { duration: 0 } : spring}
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
                  {id === 'vision' ? visionLabel : missionLabel}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM: large title (left ~50%) + body paragraph (right ~36%) */}
        <div className="flex items-end justify-between gap-12">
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
                className="text-display-0 font-bold text-surface"
              >
                {current.title}
              </motion.h2>
            </AnimatePresence>
          </div>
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
                className="text-body-md text-surface"
              >
                {current.body}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
