'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import Image from 'next/image';

interface AsymmetricImageGridProps {
  images: [string, string, string];
  alts?: [string, string, string];
  className?: string;
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const gridV = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.06 } },
};
const imgV = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};

/**
 * Three-image asymmetric collage.
 *
 * Layout (LTR):
 *   [left portrait, offset down]  [top landscape, ¾ width, start-aligned]
 *                                 [bottom landscape, full width, taller  ]
 *
 * Fully proportional — no fixed heights — scales with container width.
 */
export default function AsymmetricImageGrid({
  images,
  alts = ['', '', ''],
  className = '',
}: AsymmetricImageGridProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={`flex items-start gap-6 ${className}`}
      variants={gridV}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      <motion.div className="w-2/5 pt-16 shrink-0" variants={reduced ? {} : imgV}>
        <div className="relative aspect-[3/4] rounded-card overflow-hidden">
          <Image src={images[0]} alt={alts[0]} fill sizes="(max-width: 1024px) 40vw, 20vw" className="object-cover" />
        </div>
      </motion.div>

      <div className="flex flex-col gap-4 flex-1">
        <motion.div
          className="relative aspect-video w-3/4 rounded-card overflow-hidden"
          variants={reduced ? {} : imgV}
        >
          <Image src={images[1]} alt={alts[1]} fill sizes="(max-width: 1024px) 75vw, 40vw" className="object-cover" />
        </motion.div>
        <motion.div
          className="relative aspect-[4/3] rounded-card overflow-hidden"
          variants={reduced ? {} : imgV}
        >
          <Image src={images[2]} alt={alts[2]} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
        </motion.div>
      </div>
    </motion.div>
  );
}
