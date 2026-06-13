'use client';

import { useState } from 'react';
import { Stepper } from '@/components/form';
import Button from '@/components/Button';

const STEPS = [
  { id: 'company', label: 'Company' },
  { id: 'contact', label: 'Contact' },
  { id: 'documents', label: 'Documents' },
  { id: 'review', label: 'Review' },
];

/** Interactive Stepper demo for the design-system gallery. */
export default function StepperDemo() {
  const [current, setCurrent] = useState(0);
  const last = STEPS.length - 1;

  return (
    <div className="max-w-2xl">
      <Stepper
        steps={STEPS}
        current={current}
        onStepClick={setCurrent}
        ariaLabel="Demo application progress"
        className="mb-8"
      />
      <div className="flex items-center gap-4">
        <Button variant="outline-dark" size="sm" onClick={() => setCurrent((c) => Math.max(0, c - 1))} type="button">
          Back
        </Button>
        <Button variant="brand" size="sm" onClick={() => setCurrent((c) => Math.min(last, c + 1))} type="button">
          Continue
        </Button>
      </div>
    </div>
  );
}
