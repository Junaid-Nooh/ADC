'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions, staggerContainer, staggerItem } from '@/lib/motion';
import FadeUp from '@/components/primitives/FadeUp';
import SpotlightCard from '@/components/primitives/SpotlightCard';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

export interface KeyStrengthItem {
  title: string;
  body: string;
  image: string;
  tag?: string;
}

export interface KeyStrengthsSectionProps {
  eyebrow: string;
  title: string;
  items: KeyStrengthItem[];
  bgImage?: string;
}

export default function KeyStrengthsSection({
  eyebrow,
  title,
  items,
  bgImage = '/images/arbitrateAD/why-arbitrate-bg.png',
}: KeyStrengthsSectionProps) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden section-h-ks">
      <Image
        src={bgImage}
        alt=""
        fill
        className="object-cover object-center"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-stretch section-h-ks">
        {/* Left column: eyebrow + title on dark background */}
        <FadeUp
          as="div"
          className="flex flex-col justify-center shrink-0 w-full lg:w-2/5 py-16 page-x pe-12"
          delay={0}
        >
          <p className="text-body-md font-light text-surface/40 mb-5">{eyebrow}</p>
          <h2 className="text-display-0 text-surface">{title}</h2>
        </FadeUp>

        {/* Right column: glassmorphic accordion panel with spotlight hover */}
        <div className="flex-1 py-10 pe-10">
          <SpotlightCard className="bg-glass-30 backdrop-blur-heavy rounded-card px-10 py-10 h-full overflow-hidden">
            <motion.div
              className="relative z-[2]"
              variants={staggerContainer.grid}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
            >
            {items.map((item, i) => {
              const isOpen = active === i;
              return (
                <motion.div
                  key={i}
                  variants={reduced ? {} : staggerItem.card}
                  className={`border-b last:border-0 ${isOpen ? 'border-surface/15' : 'border-surface/10'}`}
                >
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={isOpen}
                    aria-controls={`ks-item-${i}`}
                    className="w-full flex items-center justify-between gap-4 text-start py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                  >
                    <span
                      className={`transition-colors ${
                        isOpen
                          ? 'text-display-1 font-bold text-surface'
                          : 'text-display-2 text-surface/50 hover:text-surface/75'
                      }`}
                    >
                      {item.title}
                    </span>
                    {isOpen && (item.tag ? (
                      <span className="text-badge font-medium text-surface/80 bg-surface/10 border border-surface/20 rounded-sm px-2 py-1 shrink-0">
                        {item.tag}
                      </span>
                    ) : (
                      <span className="text-display-3 text-surface shrink-0" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    ))}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`ks-item-${i}`}
                        initial={{ height: 0 }}
                        animate={{
                          height: 'auto',
                          transition: reduced ? { duration: 0 } : transitions.accordionSwap,
                        }}
                        exit={{
                          height: 0,
                          transition: reduced ? { duration: 0 } : transitions.accordionSwap,
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6">
                          <p className="text-body-md text-surface/70 mb-5">{item.body}</p>
                          <div className="relative w-full h-panel-image rounded-card overflow-hidden">
                            <Image
                              src={item.image}
                              alt=""
                              fill
                              sizes="(max-width: 768px) 100vw, 40vw"
                              className="object-cover"
                              loading="lazy"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
            </motion.div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
