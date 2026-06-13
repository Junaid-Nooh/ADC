'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';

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
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`grid grid-cols-1 md:grid-cols-2 gap-16 items-start${className ? ` ${className}` : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={shouldReduceMotion ? { duration: 0 } : transitions.modal}
      viewport={VIEWPORT}
    >
      {/* Image panel — simultaneous crossfade; both divs are absolute so they overlap cleanly */}
      <div className={`relative overflow-hidden rounded-card ${imageHeight}`}>
        <AnimatePresence>
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: shouldReduceMotion ? { duration: 0 } : transitions.reveal }}
            exit={{ opacity: 0, transition: shouldReduceMotion ? { duration: 0 } : transitions.dissolve }}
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
      </div>

      {/* Accordion */}
      <div className='flex justify-between flex-col h-full'  >
        {items.map((item, i) => {
          const isOpen = active === i;
          return (
            <div key={i} className="border-b border-divider">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={isOpen}
                aria-controls={`ia-panel-${i}`}
                className="w-full flex items-center justify-between pb-5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <span
                  className={`text-heading-1 transition-colors ${
                    isOpen ? 'font-bold text-foreground' : 'font-medium text-foreground-muted'
                  }`}
                >
                  {item.title}
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isOpen ? 'open' : 'closed'}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={shouldReduceMotion ? { duration: 0 } : transitions.hover}
                    aria-hidden="true"
                    className={`text-display-3 ms-4 shrink-0 ${
                      isOpen ? 'text-foreground-muted' : 'text-foreground-subtle'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </motion.span>
                </AnimatePresence>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`ia-panel-${i}`}
                    initial={{ height: 0 }}
                    animate={{ height: 'auto', transition: shouldReduceMotion ? { duration: 0 } : transitions.accordionSwap }}
                    exit={{ height: 0, transition: shouldReduceMotion ? { duration: 0 } : transitions.accordionSwap }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8">
                      <p className="text-body-lg text-foreground-muted mb-6">{item.body}</p>

                      {item.features && item.features.length > 0 && (
                        <div className="space-y-3 mb-8">
                          {item.features.map((feature, f) => (
                            <div key={f} className="flex items-start gap-3">
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 12 12"
                                className="shrink-0 mt-1 text-brand"
                                aria-hidden="true"
                              >
                                <path
                                  d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z"
                                  fill="currentColor"
                                />
                              </svg>
                              <span className="text-body-md text-foreground-muted">{feature}</span>
                            </div>
                          ))}
                        </div>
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
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
