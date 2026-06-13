'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import type { ReactNode } from 'react';

const MOTION_TAGS = {
  div:     motion.div,
  section: motion.section,
  article: motion.article,
  li:      motion.li,
  span:    motion.span,
  p:       motion.p,
  h2:      motion.h2,
  h3:      motion.h3,
} as const;

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

interface FadeUpProps {
  children?: ReactNode;
  delay?: number;
  /** Rise distance in px (default 24). Pass 0 for a pure fade with no translate. */
  distance?: number;
  /** 'standard' → transitions.modal (0.28s); 'slow' → transitions.reveal (0.75s, editorial). */
  speed?: 'standard' | 'slow';
  className?: string;
  as?: keyof typeof MOTION_TAGS;
}

export default function FadeUp({
  children,
  delay = 0,
  distance = 24,
  speed = 'standard',
  className,
  as = 'div',
}: FadeUpProps) {
  const reduced = useReducedMotion();
  const Tag = MOTION_TAGS[as];
  const base = speed === 'slow' ? transitions.reveal : transitions.modal;
  return (
    <Tag
      initial={{ opacity: 0, y: reduced ? 0 : distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={reduced ? { duration: 0 } : { ...base, delay }}
      className={className}
    >
      {children}
    </Tag>
  );
}
