'use client';
import { motion, useReducedMotion } from 'framer-motion';
// continuous loop — linear easing exception per animation rules (@/lib/motion)
import ImagePlaceholder from '../ImagePlaceholder';
import Link from 'next/link';

interface LogoItem {
  id: string;
  label: string;
  href?: string;
  imageLabel?: string;
}

interface LogoMarqueeProps {
  items: LogoItem[];
  ariaLabel: string;
  animated?: boolean;
  fade?: boolean;
}

function LogoTile({ item }: { item: LogoItem }) {
  const tile = (
    <div className="h-20 w-40 shrink-0 bg-glass-gray-35 rounded-pill flex items-center justify-center">
      <ImagePlaceholder className="h-full w-full rounded-pill" label={item.imageLabel ?? item.label} />
    </div>
  );
  if (item.href) {
    return (
      <Link href={item.href} aria-label={item.label}>
        {tile}
      </Link>
    );
  }
  return tile;
}

export default function LogoMarquee({
  items,
  ariaLabel,
  animated = true,
  fade = true,
}: LogoMarqueeProps) {
  const reducedMotion = useReducedMotion();
  const shouldAnimate = animated && !reducedMotion;
  const doubled = shouldAnimate ? [...items, ...items] : items;

  return (
    <section
      className={`relative page-x section-y-sm overflow-hidden ${fade ? 'bg-fade-h' : ''}`}
      aria-label={ariaLabel}
    >
      {shouldAnimate ? (
        <motion.div
          className="flex gap-8 w-max"
          initial={{ x: 0 }}
          animate={{ x: '-50%' }}
          transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
        >
          {doubled.map((item, i) => (
            <LogoTile key={`${item.id}-${i}`} item={item} />
          ))}
        </motion.div>
      ) : (
        <div className="flex gap-8 flex-wrap">
          {items.map((item) => (
            <LogoTile key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
