'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import Image from 'next/image';
import ImagePlaceholder from '../ImagePlaceholder';
import Button from '../Button';
import IconArrow from '../IconArrow';
import Link from 'next/link';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

interface Programme {
  id: string;
  eyebrow?: string;
  title: string;
  body: string;
  /** Real atmospheric image — preferred. Falls back to a labelled placeholder. */
  imageSrc?: string;
  imageAlt?: string;
  imageLabel?: string;
  features?: string[];
  cta?: { label: string; href?: string };
}

interface ProgrammeStripProps {
  items: Programme[];
  alternate?: boolean;
}

export default function ProgrammeStrip({ items, alternate = true }: ProgrammeStripProps) {
  const reduced = useReducedMotion();
  return (
    <div>
      {items.map((item, i) => {
        const imageFirst = alternate ? i % 2 === 0 : true;
        const imageBlock = (
          <div className="aspect-landscape rounded-card overflow-hidden">
            {item.imageSrc ? (
              <Image
                src={item.imageSrc}
                alt={item.imageAlt ?? ''}
                width={800}
                height={450}
                className="h-full w-full object-cover"
              />
            ) : (
              <ImagePlaceholder className="h-full w-full" label={item.imageLabel ?? item.title} />
            )}
          </div>
        );
        const textBlock = (
          <div>
            {item.eyebrow && (
              <p className="text-body-md font-light text-brand mb-3">
                {item.eyebrow}
              </p>
            )}
            <h3 className="text-display-2 mb-4 text-foreground">{item.title}</h3>
            <p className="text-body-lg font-light text-foreground-muted mb-5">{item.body}</p>
            {item.features && item.features.length > 0 && (
              <ul className="space-y-2 mb-6">
                {item.features.map((f, fi) => (
                  <li
                    key={fi}
                    className="text-body-md text-foreground-muted flex items-start gap-2"
                  >
                    <span aria-hidden="true" className="text-brand mt-1.5">◆</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            )}
            {item.cta &&
              (item.cta.href ? (
                <Link
                  href={item.cta.href}
                  className="inline-flex items-center gap-2 text-body-md text-brand-accent"
                >
                  {item.cta.label}
                  <IconArrow direction="end" size={12} />
                </Link>
              ) : (
                <Button variant="outline-dark" size="md">{item.cta.label}</Button>
              ))}
          </div>
        );
        return (
          <motion.section
            key={item.id}
            id={item.id}
            className={`page-x section-y-md ${i % 2 === 1 && alternate ? 'bg-scrim-5' : ''}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={reduced ? { duration: 0 } : transitions.modal}
            viewport={VIEWPORT}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {imageFirst ? imageBlock : textBlock}
              {imageFirst ? textBlock : imageBlock}
            </div>
          </motion.section>
        );
      })}
    </div>
  );
}
