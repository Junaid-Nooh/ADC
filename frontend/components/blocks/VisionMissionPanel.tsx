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

interface ValueItem {
  label: string;
  body: string;
}

interface ValuesContent {
  intro: string;
  items: ValueItem[];
}

export interface VisionMissionPanelProps {
  vision: Statement;
  mission: Statement;
  /** When provided, a third "Values" tab is added. Backwards-compatible — omit to keep 2-tab behaviour. */
  values?: ValuesContent;
  visionLabel: string;
  missionLabel: string;
  /** Required when `values` is provided. */
  valuesLabel?: string;
  eyebrow?: string;
  bgImage?: string;
}

type TabKey = 'vision' | 'mission' | 'values';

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
  values,
  visionLabel,
  missionLabel,
  valuesLabel,
  eyebrow,
  bgImage = '/images/arbitrateAD/background.png',
}: VisionMissionPanelProps) {
  const [active, setActive] = useState<TabKey>('vision');
  const [direction, setDirection] = useState(0);
  const reduced = useReducedMotion();

  const tabs: { id: TabKey; label: string }[] = [
    { id: 'vision', label: visionLabel },
    { id: 'mission', label: missionLabel },
    ...(values && valuesLabel ? [{ id: 'values' as const, label: valuesLabel }] : []),
  ];

  const tabIndex = (id: TabKey) => tabs.findIndex((t) => t.id === id);

  const handleSelect = (id: TabKey) => {
    setDirection(tabIndex(id) - tabIndex(active));
    setActive(id);
  };

  const current = active === 'vision' ? vision : active === 'mission' ? mission : null;
  const variants = reduced ? fadeVariants : slideVariants;

  return (
    <section className="relative overflow-hidden section-h-vm">
      <Image
        src={bgImage}
        alt=""
        fill
        className="object-cover object-center"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/60 pointer-events-none" aria-hidden="true" />

      {/* Content — full height flex column, tabs top, content bottom */}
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
              {tabs.map(({ id }) => (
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
              {tabs.map(({ id, label }) => (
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
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM: statement layout (vision/mission) or values grid */}
        <AnimatePresence mode="wait" custom={direction}>
          {current !== null ? (
            /* Vision / Mission — large title left, body right */
            <motion.div
              key={active}
              custom={direction}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={reduced ? { duration: 0 } : transitions.modal}
              className="flex items-end justify-between gap-12"
            >
              <div className="max-w-[50%] overflow-hidden">
                <h2 className="text-display-0 font-bold text-surface">{current.title}</h2>
              </div>
              <div className="max-w-[36%] pb-1 overflow-hidden">
                <p className="text-body-md text-surface">{current.body}</p>
              </div>
            </motion.div>
          ) : (
            /* Values — intro headline left, 2×2 value grid right */
            <motion.div
              key="values"
              custom={direction}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={reduced ? { duration: 0 } : transitions.modal}
              className="flex items-end gap-12"
            >
              <div className="max-w-[44%] flex-shrink-0 overflow-hidden">
                <h2 className="text-display-0 font-bold text-surface">{values?.intro}</h2>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-6">
                {values?.items.map((item) => (
                  <div key={item.label} className="flex flex-col gap-2">
                    <p className="text-display-2 font-bold text-surface">{item.label}</p>
                    <p className="text-body-sm text-surface/70 font-light">{item.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
