'use client';

import { useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import FadeUp from '@/components/primitives/FadeUp';
import StarMotif from '@/components/primitives/StarMotif';
import { transitions } from '@/lib/motion';

export interface TimelineItem {
  year: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
}

export interface TimelineSectionProps {
  eyebrow?: string;
  title?: string;
  items: TimelineItem[];
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

export default function TimelineSection({ eyebrow, title, items }: TimelineSectionProps) {
  const reduced = useReducedMotion();

  // ── Scroll-linked rail ─────────────────────────────────────────────────────
  // The brand fill cascades down the far-edge rail as the list scrolls through the
  // viewport, and the star motif rides its leading edge. 0 → 1 as the list travels
  // from (top at viewport centre) to (bottom at viewport centre).
  const olRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: olRef,
    offset: ['start center', 'end center'],
  });
  // Gentle trailing weight. Rule-compliant: stiffness ≥ 300, damping ≥ 20 → overdamped, no overshoot.
  const fill = useSpring(scrollYProgress, { stiffness: 300, damping: 44, restDelta: 0.001 });
  const starTop = useTransform(fill, [0, 1], ['0%', '100%']);

  return (
    <section className="page-x section-y-md" aria-label={eyebrow ?? title}>
      {(eyebrow || title) && (
        <SectionHeader eyebrow={eyebrow} title={title} className="mb-12" />
      )}

      <ol ref={olRef} className="relative ps-8 lg:ps-12">
        {/* Far-edge rail: faint base track + brand fill that cascades with scroll (origin top).
            ms-[-0.5px] centres the 1px line on the start edge; logical so it mirrors in RTL. */}
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-px bg-divider start-0 ms-[-0.5px]"
        />
        <motion.span
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-px bg-brand start-0 ms-[-0.5px] origin-top"
          style={{ scaleY: reduced ? 1 : fill }}
        />
        {/* Star motif riding the fill head — flows down the rail as you scroll. */}
        {!reduced && (
          <motion.span
            aria-hidden="true"
            style={{ top: starTop }}
            className="absolute z-10 -translate-y-1/2 start-0 -ms-4"
          >
            <StarMotif size={32} stroke="var(--color-brand-accent)" strokeOpacity={1} />
          </motion.span>
        )}

        {items.map((item, i) => (
          <li
            key={`${item.year}-${i}`}
            className="relative py-10 lg:py-12 first:pt-0 lg:grid lg:grid-cols-[minmax(7rem,11rem)_1fr] lg:gap-12 lg:items-start"
          >
            {/* Row separator — hairline that fades in with the row. Internal list divider
                (not a section divider), drawn as its own element. */}
            {i > 0 && (
              <motion.span
                aria-hidden="true"
                initial={reduced ? false : { opacity: 0 }}
                whileInView={reduced ? undefined : { opacity: 1 }}
                viewport={VIEWPORT}
                transition={reduced ? undefined : transitions.modal}
                className="absolute top-0 start-0 end-0 h-px bg-divider/60"
              />
            )}

            {/* Year — the row's hero. Editorial slow rise. */}
            <FadeUp
              as="span"
              speed="slow"
              distance={40}
              delay={0.04}
              className="block text-display-0 font-light text-foreground tabular-nums leading-none mb-4 lg:mb-0"
            >
              {item.year}
            </FadeUp>

            {/* Content */}
            <div className="min-w-0">
              {item.image && (
                <FadeUp
                  as="span"
                  speed="slow"
                  delay={0.1}
                  className="block aspect-video relative overflow-hidden rounded-card bg-scrim-5 mb-4"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt ?? item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </FadeUp>
              )}

              <FadeUp
                as="h3"
                speed="slow"
                distance={28}
                delay={0.14}
                className="text-heading-1 font-medium text-foreground"
              >
                {item.title}
              </FadeUp>

              <FadeUp
                as="p"
                speed="slow"
                distance={20}
                delay={0.24}
                className="text-body-lg font-light text-foreground-muted mt-2 max-w-2xl"
              >
                {item.body}
              </FadeUp>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
