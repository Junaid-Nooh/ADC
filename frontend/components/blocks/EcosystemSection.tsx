'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import IconArrow from '@/components/IconArrow';
import { transitions } from '@/lib/motion';

export interface EcosystemPartner {
  name: string;
  desc: string;
  href?: string;
  type?: string;
}

export interface EcosystemSectionProps {
  bgImage: string;
  eyebrow: string;
  title: string;
  body: string;
  miniStats: { label: string; value: string }[];
  partners: EcosystemPartner[];
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const leftV = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: transitions.modal },
};

const rightV = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { ...transitions.modal, delay: 0.1 } },
};

const itemV = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};

const listV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
};

export default function EcosystemSection({
  bgImage,
  eyebrow,
  title,
  body,
  miniStats,
  partners,
}: EcosystemSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden">
      {/* Background image with dark overlay */}
      <Image
        src={bgImage}
        alt=""
        fill
        className="object-cover object-center"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-foreground/85" aria-hidden="true" />

      <div className="relative z-10 page-x section-y-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">

          {/* Left column — editorial content */}
          <motion.div
            className="flex flex-col justify-center gap-8"
            variants={reduced ? {} : leftV}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            <div>
              <p className="text-body-md font-light text-surface/50 mb-4">{eyebrow}</p>
              <h2 className="text-display-2 font-bold text-surface mb-6">{title}</h2>
              <p className="text-body-lg font-light text-surface/70">{body}</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {miniStats.map((stat, i) => (
                <div key={i} className="border-s-2 border-brand ps-4">
                  <p className="text-display-1 font-medium text-surface">{stat.value}</p>
                  <p className="text-body-sm text-surface/60 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column — glass panel */}
          <motion.div
            className="bg-glass-35 backdrop-blur-overlay rounded-card overflow-hidden"
            style={{ WebkitBackdropFilter: 'blur(28px)' }}
            variants={reduced ? {} : rightV}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            <motion.ul
              className="divide-y divide-foreground/10"
              variants={reduced ? {} : listV}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
            >
              {partners.map((partner, i) => (
                <motion.li key={i} variants={reduced ? {} : itemV}>
                  {partner.href ? (
                    <a
                      href={partner.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-4 px-6 py-5 group hover:bg-foreground/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset"
                    >
                      <div>
                        <p className="text-heading-1 font-medium text-foreground">{partner.name}</p>
                        <p className="text-body-sm text-foreground-muted mt-0.5">{partner.desc}</p>
                      </div>
                      <IconArrow
                        direction="end"
                        size={14}
                        className="shrink-0 mt-1 text-foreground-muted opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                  ) : (
                    <div className="flex items-start justify-between gap-4 px-6 py-5">
                      <div>
                        <p className="text-heading-1 font-medium text-foreground">{partner.name}</p>
                        <p className="text-body-sm text-foreground-muted mt-0.5">{partner.desc}</p>
                      </div>
                      {partner.type && (
                        <span className="text-badge font-medium text-foreground-muted shrink-0 mt-1 uppercase tracking-wide">
                          {partner.type}
                        </span>
                      )}
                    </div>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
