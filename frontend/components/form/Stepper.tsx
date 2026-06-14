'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { spring } from '@/lib/motion';
import IconCheck from '@/components/IconCheck';

export interface StepItem {
  id: string;
  /** Already-translated label. */
  label: string;
}

interface StepperProps {
  steps: StepItem[];
  /** 0-based index of the active step. */
  current: number;
  /** When provided, visited steps (index ≤ current) become clickable. */
  onStepClick?: (index: number) => void;
  className?: string;
  ariaLabel?: string;
}

/**
 * Generic horizontal stepper for multi-step forms. The active step's fill is an
 * animated `layoutId` indicator (spring, instant under reduced-motion) — the same
 * pattern as the tab indicator. RTL-safe: ordering follows the flex writing
 * direction and only logical spacing utilities are used.
 */
export default function Stepper({ steps, current, onStepClick, className = '', ariaLabel }: StepperProps) {
  const reduced = useReducedMotion();
  const springT = reduced ? { duration: 0 } : spring;

  return (
    <nav aria-label={ariaLabel} className={className}>
      <ol className="flex items-center pb-8">
        {steps.map((step, i) => {
          const isActive = i === current;
          const isComplete = i < current;
          const clickable = !!onStepClick && i <= current && !isActive;
          const isLast = i === steps.length - 1;

          const circleState = isActive
            ? 'border-transparent text-surface'
            : isComplete
              ? 'border-brand/30 bg-brand/10 text-brand'
              : 'border-divider text-foreground-subtle';

          const circleInner = (
            <>
              {isActive && (
                <motion.span
                  layoutId="stepper-indicator"
                  className="absolute inset-0 rounded-full bg-brand"
                  transition={springT}
                />
              )}
              <span className="relative z-10 flex items-center justify-center text-body-sm font-medium">
                {isComplete ? <IconCheck /> : i + 1}
              </span>
            </>
          );

          const label = (
            <span
              className={`absolute top-full mt-2 whitespace-nowrap text-ui-md ${
                isActive ? 'text-foreground font-medium' : 'hidden sm:block text-foreground-subtle'
              }`}
            >
              {step.label}
            </span>
          );

          return (
            <li key={step.id} className={`relative flex items-center ${isLast ? '' : 'flex-1'}`}>
              <div className="relative flex flex-col items-center">
                {clickable ? (
                  <button
                    type="button"
                    onClick={() => onStepClick?.(i)}
                    aria-label={step.label}
                    className="relative w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 border-brand/30 bg-brand/10 text-brand hover:border-brand"
                  >
                    {circleInner}
                  </button>
                ) : (
                  <div
                    aria-current={isActive ? 'step' : undefined}
                    className={`relative w-11 h-11 rounded-full border flex items-center justify-center ${circleState}`}
                  >
                    {circleInner}
                  </div>
                )}
                {label}
              </div>
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`flex-1 h-px ms-2 me-2 transition-colors duration-300 ${
                    isComplete ? 'bg-brand/40' : 'bg-divider'
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
