'use client';

import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';

const paraV = (startDelay: number) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.03, delayChildren: startDelay },
  },
});

const wordV = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.base,
  },
};

const VIEWPORT = { once: true, margin: '-60px' as const };

interface AnimatedParagraphProps {
  text: string;
  startDelay?: number;
  className?: string;
}

export default function AnimatedParagraph({
  text,
  startDelay = 0,
  className,
}: AnimatedParagraphProps) {
  const reduced = useReducedMotion();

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
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <motion.span variants={wordV} className="inline-block">{word}</motion.span>
          {' '}
        </Fragment>
      ))}
    </motion.p>
  );
}
