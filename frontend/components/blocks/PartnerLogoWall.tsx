'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { transitions } from '@/lib/motion';

export interface LogoItem {
  id: string;
  label: string;
  logoSrc?: string;
  href?: string;
}

export interface LogoGroup {
  label: string;
  items: LogoItem[];
}

export interface PartnerLogoWallProps {
  eyebrow?: string;
  title?: string;
  groups: LogoGroup[];
  ariaLabel: string;
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const containerV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const tileV = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};

function LogoTile({ item }: { item: LogoItem }) {
  const inner = (
    <div
      className="bg-surface shadow-card hover:shadow-card-hover rounded-card p-6 flex items-center justify-center min-h-[88px] transition-shadow"
      aria-label={item.label}
    >
      {item.logoSrc ? (
        <Image
          src={item.logoSrc}
          alt={item.label}
          width={120}
          height={48}
          className="object-contain max-h-12 w-auto grayscale hover:grayscale-0 transition-[filter]"
          loading="lazy"
        />
      ) : (
        <span className="text-body-sm font-medium text-foreground-muted text-center leading-snug">
          {item.label}
        </span>
      )}
    </div>
  );

  if (item.href) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-card">
        {inner}
      </a>
    );
  }
  return <div>{inner}</div>;
}

export default function PartnerLogoWall({ eyebrow, title, groups, ariaLabel }: PartnerLogoWallProps) {
  const reduced = useReducedMotion();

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

      <div className="flex flex-col gap-12">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="text-body-md font-light text-foreground-muted mb-6 pb-4 border-b border-divider">
              {group.label}
            </p>
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
              variants={reduced ? {} : containerV}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
            >
              {group.items.map((item) => (
                <motion.div key={item.id} variants={reduced ? {} : tileV}>
                  <LogoTile item={item} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
