'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Carousel from '@/components/Carousel';
import SectionHeader from '@/components/SectionHeader';

export interface ProcessStep {
  image: string;
  title: string;
  body: string;
}

export interface ProcessStepsSectionProps {
  eyebrow: string;
  title: string;
  steps: ProcessStep[];
}

/**
 * Numbered process steps in a horizontal carousel.
 * Each card: large ordinal number → dot-line divider → image → title → body.
 * Uses the shared `Carousel`, which renders bottom-start nav arrows so later
 * steps (often cut off at the viewport edge) always have a reach affordance.
 */
export default function ProcessStepsSection({
  eyebrow,
  title,
  steps,
}: ProcessStepsSectionProps) {
  const tc = useTranslations('common');

  return (
    <section className="relative page-x section-y-md overflow-hidden">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        size="xl"
        titleClassName="max-w-[520px]"
        className="mb-12"
      />

      <Carousel
        itemWidth={460}
        ariaLabel={title}
        prevAriaLabel={tc('carousel.prev')}
        nextAriaLabel={tc('carousel.next')}
      >
        {steps.map((step, i) => (
          <div key={i} className="shrink-0 snap-start carousel-item-process flex flex-col">
            <p className="text-display-jumbo font-light text-scrim-10 leading-none mb-5">
              {String(i + 1).padStart(2, '0')}
            </p>

            <div className="flex items-center gap-3 mb-6">
              <div className="shrink-0 rounded-full w-1.5 h-1.5 bg-foreground" />
              <div className="flex-1 h-px bg-border-strong" />
            </div>

            <Image
              src={step.image}
              alt=""
              width={440}
              height={260}
              className="w-full rounded-card object-cover mb-6 h-card-lg"
            />

            <h3 className="text-heading-1 font-medium mb-4">{step.title}</h3>
            <p className="text-body-md text-foreground-muted">{step.body}</p>
          </div>
        ))}
      </Carousel>
    </section>
  );
}
