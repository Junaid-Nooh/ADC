'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions, STAGGER, STAGGER_DELAY } from '@/lib/motion';
import Image from 'next/image';
import Button from '@/components/Button';
import IconArrow from '@/components/IconArrow';

export interface FullBleedGlassSectionProps {
  bgImage: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaHref: string;
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const panelV = {
  hidden:  { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: transitions.modal },
};
const containerV = {
  hidden:  {},
  visible: { transition: { staggerChildren: STAGGER.type, delayChildren: STAGGER_DELAY.enter } },
};
const itemV = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};

/**
 * Full-bleed background image with a flush-start glass panel.
 * Used for "role in ecosystem / network context" sections on affiliate pages.
 */
export default function FullBleedGlassSection({
  bgImage,
  eyebrow,
  title,
  paragraphs,
  ctaLabel,
  ctaHref,
}: FullBleedGlassSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden section-h-bleed">
      <Image
        src={bgImage}
        alt=""
        fill
        className="object-cover object-center"
        aria-hidden="true"
      />

      <div className="relative z-10 page-x flex section-h-bleed">
        <motion.div
          className="bg-glass-35 backdrop-blur-overlay self-stretch shrink-0 flex flex-col justify-center p-8"
          variants={reduced ? {} : panelV}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <motion.div
            className="max-w-sm"
            variants={reduced ? undefined : containerV}
          >
            <motion.p
              className="text-body-md font-light text-foreground-muted mb-4"
              variants={reduced ? {} : itemV}
            >
              {eyebrow}
            </motion.p>
            <motion.h2
              className="text-display-3 font-bold text-foreground mb-6"
              variants={reduced ? {} : itemV}
            >
              {title}
            </motion.h2>
            {paragraphs.map((para, i) => (
              <motion.p
                key={i}
                className={`text-body-sm text-foreground ${i < paragraphs.length - 1 ? 'mb-4' : 'mb-8'}`}
                variants={reduced ? {} : itemV}
              >
                {para}
              </motion.p>
            ))}
            <motion.div variants={reduced ? {} : itemV}>
              <Button variant="outline-dark" size="sm" className="w-fit" href={ctaHref}>
                {ctaLabel}
                <IconArrow direction="end" size={12} />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
        <div className="flex-1" />
      </div>
    </section>
  );
}
