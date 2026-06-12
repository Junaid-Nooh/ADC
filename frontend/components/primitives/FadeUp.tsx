'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import type { ReactNode } from 'react';

const MOTION_TAGS = {
  div:     motion.div,
  section: motion.section,
  article: motion.article,
  li:      motion.li,
} as const;

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: keyof typeof MOTION_TAGS;
}

export default function FadeUp({ children, delay = 0, className, as = 'div' }: FadeUpProps) {
  const reduced = useReducedMotion();
  const Tag = MOTION_TAGS[as];
  return (
    <Tag
      initial={{ opacity: 0, y: reduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={reduced ? { duration: 0 } : { ...transitions.modal, delay }}
      className={className}
    >
      {children}
    </Tag>
  );
}
