'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';

export interface OurJourneySectionProps {
  eyebrow: string;
  title: string;
  body: string;
  image1Src: string;
  image2Src: string;
}

const SLIDE_RATIO = 0.72; // each slide takes 72% of container width
const GAP = 16; // 1rem gap between slides

export default function OurJourneySection({
  eyebrow,
  title,
  body,
  image1Src,
  image2Src,
}: OurJourneySectionProps) {
  const [active, setActive] = useState(0);
  const [offset, setOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const slides = [image1Src, image2Src, '/images/about/about-page-01.png'];

  // Recalculate pixel offset whenever active slide or container width changes
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const compute = () => {
      const slideWidth = el.offsetWidth * SLIDE_RATIO;
      setOffset(active * (slideWidth + GAP));
    };

    compute();

    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);

  const paragraphs = body.split('\n\n').filter(Boolean);

  return (
    <section
      className="relative overflow-hidden"
      aria-label={eyebrow}
      style={{
        /* background-image via inline style — Next.js <Image> does not support CSS bg images */
        backgroundImage: "url('/images/about/chairman-bg.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
      }}
    >
      <div className="page-x section-y-lg">
        {/* Row 1: eyebrow + title (left) / image slider (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-12 lg:gap-16 items-start mb-12">

          {/* Left: section label + title */}
          <div className="flex flex-col gap-4 lg:pt-2">
            <p className="text-body-md font-light text-surface/60">{eyebrow}</p>
            <h2 className="text-display-1 font-medium text-surface">{title}</h2>
          </div>

          {/* Right: horizontal image carousel with peek */}
          <div className="flex flex-col gap-6">
            <div ref={containerRef} className="overflow-hidden" aria-live="polite" aria-atomic="true">
              <motion.div
                className="flex gap-4"
                animate={{ x: -offset }}
                transition={reduced ? { duration: 0 } : transitions.modal}
              >
                {slides.map((src, i) => (
                  <div
                    key={i}
                    className="flex-none relative rounded-card overflow-hidden aspect-[16/10]"
                    style={{ width: `${SLIDE_RATIO * 100}%` }}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      priority={i === 0}
                      className="object-cover"
                      sizes="(max-width: 1024px) 80vw, 55vw"
                    />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation dots */}
            <div className="flex gap-2" role="tablist" aria-label="Slide navigation">
              {slides.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  type="button"
                  aria-selected={i === active}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setActive(i)}
                  className="flex items-center justify-center min-w-[44px] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-full"
                >
                  <motion.span
                    aria-hidden="true"
                    className={`block h-1.5 rounded-full ${i === active ? 'bg-surface' : 'bg-surface/30'}`}
                    animate={{ width: i === active ? 24 : 6 }}
                    transition={reduced ? { duration: 0 } : transitions.base}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: body text aligned under the slider */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-12 lg:gap-16">
          <div aria-hidden="true" />
          <div className="flex flex-col gap-6">
            {paragraphs.map((para, i) => (
              <p key={i} className="text-body-lg font-light text-surface/80">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
