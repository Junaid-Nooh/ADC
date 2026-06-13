'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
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
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const itemV = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};

export default function TimelineSection({ eyebrow, title, items }: TimelineSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="page-x section-y-md" aria-label={eyebrow ?? title}>
      {(eyebrow || title) && (
        <SectionHeader eyebrow={eyebrow} title={title} className="mb-12" />
      )}

      <motion.ol
        className="relative"
        variants={reduced ? undefined : listV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {/* Vertical track: start edge on mobile, centered on desktop.
            ms-[-0.5px] centers the 1px line on the inset point; logical so it mirrors in RTL. */}
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-px bg-divider ms-[-0.5px] start-2 lg:start-1/2"
        />

        {items.map((item, i) => {
          const flipped = i % 2 === 1; // alternate sides on desktop
          return (
            <motion.li
              key={`${item.year}-${i}`}
              variants={reduced ? undefined : itemV}
              className="relative ps-10 pb-16 last:pb-0 lg:ps-0 lg:grid lg:grid-cols-2 lg:gap-16"
            >
              {/* Dot marker centered on the track. ms-[-7px] pulls the 14px dot back to
                  centre it on the inset point; logical margin so it mirrors in RTL. */}
              <span
                aria-hidden="true"
                className="absolute top-1.5 h-3.5 w-3.5 rounded-full bg-brand ring-4 ring-surface ms-[-7px] start-2 lg:start-1/2"
              />

              {/* Year — sits opposite the content on desktop */}
              <div className={flipped ? 'lg:order-2 lg:ps-16' : 'lg:order-1 lg:text-end lg:pe-16'}>
                <p className="text-display-0 font-light text-foreground-muted tabular-nums leading-none">
                  {item.year}
                </p>
              </div>

              {/* Content */}
              <div className={flipped ? 'lg:order-1 lg:text-end lg:pe-16' : 'lg:order-2 lg:ps-16'}>
                {item.image && (
                  <div className="aspect-video rounded-card overflow-hidden relative mb-4 bg-scrim-5">
                    <Image
                      src={item.image}
                      alt={item.imageAlt ?? item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                )}
                <h3 className="text-heading-1 font-medium text-foreground mb-2">{item.title}</h3>
                <p className="text-body-lg font-light text-foreground-muted">{item.body}</p>
              </div>
            </motion.li>
          );
        })}
      </motion.ol>
    </section>
  );
}
