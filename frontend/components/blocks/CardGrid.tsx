'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { transitions, staggerContainer } from '@/lib/motion';
import Card from '../Card';
import Button from '../Button';
import IconArrow from '../IconArrow';
import SectionHeader from '../SectionHeader';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
// y:16 has no staggerItem token equivalent — keep inline
const itemV = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };
const LG_COLS = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' } as const;

type CardVariant = 'service' | 'event' | 'news' | 'person' | 'affiliate' | 'business';

interface CardData {
  id: string;
  title: string;
  body?: string;
  badge?: string;
  eyebrow?: string;
  date?: string;
  location?: string;
  imageLabel?: string;
  imageSrc?: string;
  href?: string;
  ctaLabel?: string;
  name?: string;
  role?: string;
}

interface CardGridProps {
  header?: { eyebrow?: string; title: string; body?: string; cta?: { label: string; href: string } };
  items: CardData[];
  variant?: CardVariant;
  columns?: 2 | 3 | 4;
  /** Sit on the barely-tinted band (hub preview rhythm). Default false. */
  tinted?: boolean;
}

export default function CardGrid({
  header,
  items,
  variant = 'service',
  columns = 3,
  tinted = false,
}: CardGridProps) {
  const reduced = useReducedMotion();
  return (
    <section className={`page-x section-y-md ${tinted ? 'bg-surface-muted' : ''}`.trim()}>
      {header &&
        (header.cta ? (
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeader eyebrow={header.eyebrow} title={header.title} body={header.body} />
            <Button variant="outline-dark" size="sm" href={header.cta.href} className="shrink-0">
              {header.cta.label}
              <IconArrow direction="end" size={12} />
            </Button>
          </div>
        ) : (
          <SectionHeader {...header} className="mb-12" />
        ))}
      <motion.div
        className={`grid grid-cols-1 md:grid-cols-2 ${LG_COLS[columns]} gap-8`}
        variants={staggerContainer.dense}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {items.map((item) => (
          <motion.div key={item.id} variants={reduced ? {} : itemV}>
            <Card variant={variant} {...item} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
