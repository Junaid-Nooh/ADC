'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import FadeUp from '../primitives/FadeUp';
import CarouselRail from '../primitives/CarouselRail';
import Monogram from '../primitives/Monogram';

export interface SpotlightTestimonial {
  quote: string;
  name: string;
  role: string;
  sector?: string;
}

interface TestimonialSpotlightProps {
  /** Kicker above the title (e.g. "Member Experience"). */
  eyebrow?: string;
  title: string;
  /** Supporting line under the title that frames the quotes. */
  body?: string;
  items: SpotlightTestimonial[];
  prevAriaLabel: string;
  nextAriaLabel: string;
  className?: string;
}

/**
 * Editorial testimonial spotlight — the quote IS the visual. A framing rail
 * (hanging counter + title + nav) sits beside an oversized, type-led featured
 * quote that rotates through `items`. No faces — attribution uses an honest
 * monogram. Token-only, RTL-safe (logical props + a logical column rule),
 * reduced-motion guarded.
 */
export default function TestimonialSpotlight({
  eyebrow,
  title,
  body,
  items,
  prevAriaLabel,
  nextAriaLabel,
  className = '',
}: TestimonialSpotlightProps) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  // +1 = next (exit right, enter from left) · -1 = prev (exit left, enter from right)
  const [direction, setDirection] = useState<1 | -1>(1);
  const total = items.length;

  if (total === 0) return null;

  const current = items[Math.min(active, total - 1)]!;
  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setActive((i) => (i + dir + total) % total);
  };

  // Horizontal slide+fade keyed to nav direction. mode="wait" keeps it sequential
  // (old leaves before new arrives) so the motion always reads predictably.
  const offset = reduced ? 0 : 40;
  const slideV = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? -offset : offset }),
    center: { opacity: 1, x: 0, transition: reduced ? { duration: 0 } : transitions.modal },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? offset : -offset,
      transition: reduced ? { duration: 0 } : transitions.exit,
    }),
  };

  return (
    <section className={`page-x section-y-lg ${className}`.trim()} aria-roledescription="carousel">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Rail — counter hangs in the gutter; title, desc and nav share one stack */}
        <div className="lg:col-span-4">
          <FadeUp as="div">
            <CarouselRail
              eyebrow={eyebrow}
              title={title}
              body={body}
              titleSize="lg"
              counter={total > 1 ? { current: active + 1, total } : undefined}
              onPrev={() => go(-1)}
              onNext={() => go(1)}
              prevAriaLabel={prevAriaLabel}
              nextAriaLabel={nextAriaLabel}
            />
          </FadeUp>
        </div>

        {/* Stage — the featured quote (internal logical rule separates rail from stage on lg) */}
        <div className="lg:col-span-8 lg:ps-16 lg:border-s lg:border-divider" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={active}
              custom={direction}
              variants={slideV}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <span aria-hidden="true" className="block text-display-jumbo leading-none text-scrim-20 mb-2">
                &ldquo;
              </span>
              <blockquote className="text-display-1 md:text-display-0 font-light leading-snug text-foreground text-balance">
                {current.quote}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <Monogram name={current.name} size="md" tone="neutral" />
                <span className="flex flex-col">
                  <span className="text-body-md font-medium text-foreground">{current.name}</span>
                  <span className="text-body-sm text-foreground-subtle">{current.role}</span>
                  {current.sector && <span className="text-ui-md text-foreground-subtle mt-0.5">{current.sector}</span>}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
