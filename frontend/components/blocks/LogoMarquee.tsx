'use client';
import { motion, useReducedMotion } from 'framer-motion';
// continuous loop — linear easing exception per animation rules (@/lib/motion)
import Image from 'next/image';
import Link from 'next/link';

interface LogoItem {
  id: string;
  label: string;
  href?: string;
  /** Real logo asset. When present the tile renders the mark; otherwise the label renders as a bare wordmark. */
  imageSrc?: string;
  imageLabel?: string;
}

interface LogoMarqueeProps {
  items: LogoItem[];
  ariaLabel: string;
  animated?: boolean;
  fade?: boolean;
}

// Bare editorial treatment — no cards, no shadows. Marks rest in muted ink and
// lift to full strength when the rail is hovered (group-hover), so the strip
// reads as a quiet directory rather than a boxed SaaS logo wall.
const TILE =
  'flex shrink-0 items-center opacity-60 grayscale transition-[opacity,filter] duration-300 group-hover:opacity-100 group-hover:grayscale-0';

function LogoTile({ item }: { item: LogoItem }) {
  const mark = item.imageSrc ? (
    <Image
      src={item.imageSrc}
      alt={item.label}
      width={180}
      height={40}
      className="h-10 w-auto object-contain"
    />
  ) : (
    <span className="text-heading-1 text-foreground whitespace-nowrap">{item.label}</span>
  );

  if (item.href) {
    return (
      <Link href={item.href} aria-label={item.label} className={TILE}>
        {mark}
      </Link>
    );
  }
  return <div className={TILE}>{mark}</div>;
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
    <section className="group page-x section-y-sm" aria-label={ariaLabel}>
      {shouldAnimate ? (
        <div className={`relative overflow-hidden ${fade ? 'marquee-fade-x' : ''}`.trim()}>
          <motion.div
            className="flex w-max items-center gap-16"
            initial={{ x: 0 }}
            animate={{ x: '-50%' }}
            transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
          >
            {doubled.map((item, i) => (
              <LogoTile key={`${item.id}-${i}`} item={item} />
            ))}
          </motion.div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-16">
          {items.map((item) => (
            <LogoTile key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
