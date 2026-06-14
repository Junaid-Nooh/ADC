import SectionHeader from '../SectionHeader';
import FadeUp from '../primitives/FadeUp';

export interface ProcessStep {
  title: string;
  body: string;
}

interface ProcessFlowProps {
  eyebrow?: string;
  title?: string;
  body?: string;
  steps: ProcessStep[];
  className?: string;
}

/**
 * Editorial "how it works" sequence — the system's answer to the SaaS 01–04 step
 * grid. A vertical narrative: a large light numeral anchors each step beside its
 * title and copy, set on a spacing rhythm rather than a row of identical boxes.
 * Reveals once via FadeUp (reduced-motion safe). Server component.
 */
export default function ProcessFlow({ eyebrow, title, body, steps, className = '' }: ProcessFlowProps) {
  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {(eyebrow || title || body) && (
        <SectionHeader eyebrow={eyebrow} title={title} body={body} className="mb-12" />
      )}

      <ol className="max-w-4xl">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="grid grid-cols-[auto_1fr] gap-6 lg:gap-12 py-8 first:pt-0 last:pb-0 items-start"
          >
            <FadeUp
              as="span"
              speed="slow"
              distance={28}
              delay={i * 0.06}
              className="block text-display-0 font-light text-brand/30 tabular-nums leading-none"
            >
              {String(i + 1).padStart(2, '0')}
            </FadeUp>

            <div className="min-w-0">
              <FadeUp
                as="h3"
                speed="slow"
                distance={24}
                delay={i * 0.06 + 0.06}
                className="text-heading-1 font-medium text-foreground"
              >
                {step.title}
              </FadeUp>
              <FadeUp
                as="p"
                speed="slow"
                distance={18}
                delay={i * 0.06 + 0.12}
                className="text-body-lg font-light text-foreground-muted mt-2 max-w-2xl"
              >
                {step.body}
              </FadeUp>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
