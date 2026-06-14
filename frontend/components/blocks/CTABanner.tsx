'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import Button from '../Button';
import TextLink from '../TextLink';

interface CTABannerProps {
  eyebrow?: string;
  title: string;
  body?: string;
  primaryCta?: { label: string; href?: string };
  secondaryCta?: { label: string; href?: string };
  variant?: 'dark' | 'brand' | 'light';
}

const BG = {
  dark: 'bg-foreground text-surface',
  brand: 'bg-brand text-surface',
  light: 'bg-scrim-5 text-foreground',
} as const;

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const containerV = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.09 } },
};
const itemV = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};
const ctaColV = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { ...transitions.modal, delay: 0.28 } },
};

export default function CTABanner({
  eyebrow,
  title,
  body,
  primaryCta,
  secondaryCta,
  variant = 'dark',
}: CTABannerProps) {
  const reduced = useReducedMotion();
  const isLight = variant === 'light';
  const eyebrowColor = isLight ? 'text-foreground-subtle' : 'text-surface/50';
  const titleColor = isLight ? 'text-foreground' : 'text-surface';
  const bodyColor = isLight ? 'text-foreground-muted' : 'text-surface/60';

  return (
    <section className={`relative z-[20] page-x py-24 ${BG[variant]}`}>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        <div>
          {eyebrow && (
            <motion.p
              className={`text-body-md font-light ${eyebrowColor} mb-4`}
              variants={reduced ? {} : itemV}
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h2
            className={`text-display-1 ${titleColor}`}
            variants={reduced ? {} : itemV}
          >
            {title}
          </motion.h2>
          {body && (
            <motion.p
              className={`text-body-lg font-light ${bodyColor} mt-4 max-w-[520px]`}
              variants={reduced ? {} : itemV}
            >
              {body}
            </motion.p>
          )}
        </div>
        {(primaryCta || secondaryCta) && (
          <motion.div
            className="flex flex-wrap gap-4 md:justify-end"
            variants={reduced ? {} : ctaColV}
          >
            {primaryCta && (
              <Button
                variant={isLight ? 'solid-dark' : 'solid-light'}
                size="lg"
                href={primaryCta.href}
              >
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <TextLink
                href={secondaryCta.href}
                size="lg"
                direction="end"
                tone={isLight ? 'default' : 'light'}
              >
                {secondaryCta.label}
              </TextLink>
            )}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
