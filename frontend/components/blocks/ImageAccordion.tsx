'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions, staggerContainer, staggerItem, STAGGER, STAGGER_DELAY } from '@/lib/motion';
import IconStar from '../IconStar';
import FadeUp from '@/components/primitives/FadeUp';
import AccordionItem from '@/components/primitives/AccordionItem';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

// Mount-based stagger for feature bullets inside an open panel — y:8 has no token equivalent
const featureItemV = { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface ImageAccordionItem {
  title: string;
  body: string;
  features?: string[];
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

interface ImageAccordionProps {
  items: ImageAccordionItem[];
  imageHeight?: string;
  className?: string;
}

export default function ImageAccordion({
  items,
  imageHeight = 'h-image-accordion',
  className,
}: ImageAccordionProps) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-16 items-start${className ? ` ${className}` : ''}`}>
      {/* Image panel */}
      <FadeUp as="div" className={`relative overflow-hidden rounded-card ${imageHeight}`}>
        <AnimatePresence>
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: reduced ? { duration: 0 } : transitions.modal }}
            exit={{ opacity: 0, transition: reduced ? { duration: 0 } : transitions.dissolve }}
            className="absolute inset-0"
          >
            <Image
              src={items[active].image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              aria-hidden="true"
            />
          </motion.div>
        </AnimatePresence>
      </FadeUp>

      {/* Accordion */}
      <motion.div
        className="flex flex-col gap-6"
        variants={staggerContainer.dense}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {items.map((item, i) => (
          <motion.div key={i} variants={reduced ? {} : staggerItem.item} className="border-b border-divider">
            <AccordionItem
              id={`ia-panel-${i}`}
              title={item.title}
              isOpen={active === i}
              onToggle={() => setActive(i)}
              triggerPadding="pb-4"
            >
              <div className="pb-8">
                <p className="text-body-lg text-foreground-muted mb-6">{item.body}</p>

                {item.features && item.features.length > 0 && (
                  <motion.div
                    className="space-y-3 mb-8"
                    variants={reduced ? {} : { hidden: {}, visible: { transition: { staggerChildren: STAGGER.grid, delayChildren: STAGGER_DELAY.panel } } }}
                    initial="hidden"
                    animate="visible"
                  >
                    {item.features.map((feature, f) => (
                      <motion.div
                        key={f}
                        variants={reduced ? {} : featureItemV}
                        className="flex items-start gap-3"
                      >
                        <IconStar size={12} className="shrink-0 mt-1 text-brand" />
                        <span className="text-body-md text-foreground-muted">{feature}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {(item.ctaLabel || item.secondaryLabel) && (
                  <div className="flex items-center gap-4 flex-wrap">
                    {item.ctaLabel && (
                      <Button
                        variant="outline-dark"
                        size="sm"
                        {...(item.ctaHref ? { href: item.ctaHref } : {})}
                      >
                        {item.ctaLabel}
                      </Button>
                    )}
                    {item.secondaryLabel && (
                      <TextLink href={item.secondaryHref ?? '#'} size="md">
                        {item.secondaryLabel}
                      </TextLink>
                    )}
                  </div>
                )}
              </div>
            </AccordionItem>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
