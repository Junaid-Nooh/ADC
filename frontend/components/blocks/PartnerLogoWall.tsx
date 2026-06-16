'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { transitions } from '@/lib/motion';
import CrosshairDot from '@/components/primitives/CrosshairDot';
import MotionBeam from '@/components/primitives/MotionBeam';

export interface LogoItem {
  id: string;
  label: string;
  logoSrc?: string;
  href?: string;
}

export interface LogoGroup {
  label?: string;
  items: LogoItem[];
}

export interface PartnerLogoWallProps {
  eyebrow?: string;
  title?: string;
  groups: LogoGroup[];
  ariaLabel: string;
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const CORNER_CLASSES = [
  'top-0 start-0 ltr:-translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2',
  'top-0 end-0 ltr:translate-x-1/2 rtl:-translate-x-1/2 -translate-y-1/2',
  'bottom-0 start-0 ltr:-translate-x-1/2 rtl:translate-x-1/2 translate-y-1/2',
  'bottom-0 end-0 ltr:translate-x-1/2 rtl:-translate-x-1/2 translate-y-1/2',
] as const;

function Corners() {
  return (
    <>
      {CORNER_CLASSES.map((cls) => (
        <CrosshairDot key={cls} className={cls} />
      ))}
    </>
  );
}

const CELL_BASE =
  'relative border-e border-b border-divider flex flex-col items-center justify-center gap-2 min-h-[120px] px-6 py-8 hover:bg-scrim-5 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset';

function CellContent({ item }: { item: LogoItem }) {
  return (
    <>
      <Corners />
      {item.logoSrc ? (
        // unoptimized so Next.js doesn't reject SVG files
        <Image
          src={item.logoSrc}
          alt={item.label}
          width={140}
          height={56}
          unoptimized
          className="h-10 w-auto object-contain grayscale group-hover:grayscale-0 transition-[filter]"
          loading="lazy"
        />
      ) : (
        <p className="text-body-sm font-semibold text-foreground text-center group-hover:text-brand transition-colors">
          {item.label}
        </p>
      )}
    </>
  );
}

export default function PartnerLogoWall({
  eyebrow,
  title,
  groups,
  ariaLabel,
}: PartnerLogoWallProps) {
  const reduced = useReducedMotion();
  const allItems = groups.flatMap((g) => g.items);

  return (
    <section className="page-x section-y-md" aria-label={ariaLabel}>
      {(eyebrow || title) && (
        <div className="mb-12">
          {eyebrow && (
            <p className="text-body-md font-light text-foreground-muted mb-3">{eyebrow}</p>
          )}
          {title && (
            <h2 className="text-display-2 font-bold text-foreground">{title}</h2>
          )}
        </div>
      )}

      <motion.div
        className="relative overflow-hidden border-t border-s border-divider grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={reduced ? { duration: 0 } : { ...transitions.modal, delay: 0.1 }}
        viewport={VIEWPORT}
      >
        <div className="absolute inset-x-0 top-1/2 h-0.5 overflow-hidden pointer-events-none z-10 hidden lg:block">
          <MotionBeam
            axis="x"
            from={-80}
            to="calc(100% + 80px)"
            duration={6}
            className="top-0 start-0 w-24 h-0.5 bg-beam-h shadow-brand-glow"
          />
        </div>

        {allItems.map((item) =>
          item.href ? (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={CELL_BASE}
            >
              <CellContent item={item} />
            </a>
          ) : (
            <div key={item.id} className={CELL_BASE}>
              <CellContent item={item} />
            </div>
          ),
        )}
      </motion.div>
    </section>
  );
}
