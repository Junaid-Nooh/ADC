'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';

type Align = 'start' | 'center';
type Size  = 'xl' | 'lg' | 'md';

interface SectionHeaderProps {
  eyebrow?: string;
  title?: string;
  body?: string;
  align?: Align;
  size?: Size;
  light?: boolean;
  className?: string;
  titleClassName?: string;
}

const headingClass: Record<Size, string> = {
  xl: 'text-display-0',
  lg: 'text-display-1',
  md: 'text-display-2',
};

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const containerV = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const eyebrowV = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};
const titleV = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};
const bodyV = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: transitions.modal },
};

export default function SectionHeader({
  eyebrow,
  title,
  body,
  align = 'start',
  size = 'lg',
  light = false,
  className = '',
  titleClassName = '',
}: SectionHeaderProps) {
  const reduced = useReducedMotion();
  const alignClass   = align === 'center' ? 'text-center' : 'text-start';
  const textColor    = light ? 'text-surface'      : 'text-foreground';
  const eyebrowColor = light ? 'text-surface/60'   : 'text-foreground-muted';
  const bodyColor    = light ? 'text-surface/60'   : 'text-foreground-muted';

  return (
    <motion.div
      className={`${alignClass} ${className}`}
      variants={containerV}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {eyebrow && (
        <motion.p
          className={`text-body-md font-light ${eyebrowColor} mb-3`}
          variants={reduced ? {} : eyebrowV}
        >
          {eyebrow}
        </motion.p>
      )}
      {title && (
        <motion.div variants={reduced ? {} : titleV}>
          <h2
            className={`${headingClass[size]} ${textColor} ${titleClassName}`}
            dangerouslySetInnerHTML={{ __html: title }}
          />
        </motion.div>
      )}
      {body && (
        <motion.p
          className={`text-body-lg font-light ${bodyColor} mt-4`}
          variants={reduced ? {} : bodyV}
        >
          {body}
        </motion.p>
      )}
    </motion.div>
  );
}
