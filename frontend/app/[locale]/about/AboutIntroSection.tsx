'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { EASING } from '@/lib/motion';

// ── Word-level stagger variants ────────────────────────────────────────────

// Container: stagger children, second paragraph gets a small head-start delay
const paraV = (startDelay: number) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: startDelay },
  },
});

// Each word: rises up slightly and fades in — deliberate "writing" feel
const wordV = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'tween' as const, ease: EASING.out, duration: 0.35 },
  },
};

const VIEWPORT = { once: true, margin: '-60px' as const };

interface AboutIntroSectionProps {
  body1: string;
  body2: string;
}

function AnimatedParagraph({
  text,
  startDelay,
  className,
}: {
  text: string;
  startDelay: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const words = text.split(' ');

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <motion.p
      className={className}
      variants={paraV(startDelay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordV}
          className="inline-block me-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}

export default function AboutIntroSection({ body1, body2 }: AboutIntroSectionProps) {
  return (
    <section className="page-x section-y-md">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <AnimatedParagraph
          text={body1}
          startDelay={0}
          className="text-body-lg font-light text-black"
        />
        <AnimatedParagraph
          text={body2}
          startDelay={0.2}
          className="text-body-lg font-light text-black sm:pt-80"
        />
      </div>
    </section>
  );
}
