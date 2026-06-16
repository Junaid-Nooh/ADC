'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';

export interface AffiliateSlide {
  id: string;
  bgImage: string;
  logoSrc?: string;
  logoAlt?: string;
  eyebrow: string;
  title: string;
  body: string;
  tags: string[];
  learnMoreHref: string;
  learnMoreLabel: string;
  websiteHref?: string;
  websiteLabel?: string;
}

interface AffiliateShowcaseSectionProps {
  slides: AffiliateSlide[];
  ariaLabel: string;
}

const AUTO_ADVANCE_MS = 6000;
const PAUSE_AFTER_CLICK_MS = 8000;

export default function AffiliateShowcaseSection({ slides, ariaLabel }: AffiliateShowcaseSectionProps) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const pauseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((i: number) => {
    setActive(i);
    setPaused(true);
    if (pauseTimer.current) clearTimeout(pauseTimer.current);
    pauseTimer.current = setTimeout(() => setPaused(false), PAUSE_AFTER_CLICK_MS);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const id = setInterval(() => {
      setActive(prev => (prev + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, reduced, slides.length]);

  useEffect(() => () => { if (pauseTimer.current) clearTimeout(pauseTimer.current); }, []);

  const slide = slides[active];

  return (
    <section className="relative overflow-hidden min-h-screen" aria-label={ariaLabel}>
      {/* Background images — all mounted, crossfade via opacity */}
      {slides.map((s, i) => (
        <motion.div
          key={s.id}
          className="absolute inset-0"
          animate={{ opacity: active === i ? 1 : 0 }}
          transition={reduced ? { duration: 0 } : { ...transitions.dissolve, duration: 0.7 }}
        >
          <Image
            src={s.bgImage}
            alt=""
            fill
            className="object-cover object-center"
            aria-hidden="true"
            priority={i === 0}
          />
        </motion.div>
      ))}

      {/* Uniform dark overlay — gives pagination numbers legibility */}
      <div className="absolute inset-0 bg-foreground/35 pointer-events-none" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 min-h-screen page-x flex items-center py-24">
        {/*
          Card shell is always mounted — backdrop-blur-heavy must never leave the DOM
          mid-transition or the glass effect disappears. Only the inner content fades.
        */}
        <div className="rounded-card overflow-hidden w-full max-w-md min-h-[560px] shrink-0 flex flex-col">
          {/* Logo zone — always mounted, content fades inside */}
          <div className="backdrop-blur-heavy bg-glass-35 p-8 shrink-0 min-h-[220px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id + '-logo'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reduced ? { duration: 0 } : { ...transitions.modal, duration: 0.18 }}
              >
                {slide.logoSrc ? (
                  <Image
                    src={slide.logoSrc}
                    alt={slide.logoAlt ?? slide.title}
                    width={200}
                    height={80}
                    className="h-16 w-auto object-contain object-start"
                  />
                ) : (
                  <p className="text-heading-1 font-semibold text-foreground">{slide.title}</p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Content zone — always mounted, content fades inside */}
          <div className="backdrop-blur-heavy bg-foreground/10 p-8 pt-6 flex flex-col gap-6 flex-1 justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id + '-content'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={reduced ? { duration: 0 } : transitions.modal}
                className="flex flex-col gap-6 flex-1 justify-between"
              >
                <div className="flex flex-col gap-4">
                  <p className="text-body-md font-light text-surface/70">{slide.eyebrow}</p>
                  <h2 className="text-display-1 text-surface">{slide.title}</h2>
                  <p className="text-body-lg font-light text-surface/75">{slide.body}</p>

                  {slide.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {slide.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-badge border border-surface/20 rounded-full px-3 py-1 text-surface/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-4 flex-wrap">
                  <Button variant="outline-light" size="sm" href={slide.learnMoreHref}>
                    {slide.learnMoreLabel}
                  </Button>
                  {slide.websiteHref && slide.websiteLabel && (
                    <TextLink href={slide.websiteHref} size="sm" direction="northeast" tone="light">
                      {slide.websiteLabel}
                    </TextLink>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile dot indicators — bottom center */}
      <div className="lg:hidden absolute bottom-8 start-0 end-0 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            aria-label={s.title}
            aria-current={active === i ? 'true' : undefined}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <span className={`block rounded-full transition-all duration-200 ${
              active === i ? 'w-6 h-1.5 bg-surface' : 'w-1.5 h-1.5 bg-surface/40'
            }`} />
          </button>
        ))}
      </div>

      {/* Pagination container — line spans only the nav height, numbers hang to inline-start */}
      <div className="hidden lg:block absolute z-20 end-[15%] top-1/2 -translate-y-1/2">
        {/* Static track — height is bounded by this container, not full-bleed */}
        <div
          className="absolute end-0 inset-y-0 w-0.5 bg-surface/15 pointer-events-none"
          aria-hidden="true"
        />

        {/* Timer fill — same bounds as track */}
        {!reduced && (
          <motion.div
            key={`${active}-${paused}`}
            className="absolute end-0 inset-y-0 w-0.5 pointer-events-none bg-surface/75 origin-top"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: paused ? 0 : 1 }}
            transition={{ duration: paused ? 0 : AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
            aria-hidden="true"
          />
        )}

        <nav className="relative flex flex-col gap-6 pe-5" aria-label={ariaLabel}>
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              aria-label={s.title}
              aria-current={active === i ? 'true' : undefined}
              className="flex items-center min-h-[44px] group"
            >
              <span
                className={`text-display-1 tabular-nums transition-[color,font-weight] duration-200 ${
                  active === i
                    ? 'text-surface font-semibold'
                    : 'text-surface/30 font-light group-hover:text-surface/60'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
