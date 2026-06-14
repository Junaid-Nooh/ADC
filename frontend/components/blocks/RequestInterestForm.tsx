'use client';

import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import SectionHeader from '../SectionHeader';
import Button from '../Button';
import { FormField, Input, Textarea, Select } from '../form';

export interface RequestField {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'textarea' | 'select';
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
  /** Span both columns of the grid. */
  full?: boolean;
}

interface RequestInterestFormProps {
  eyebrow?: string;
  title: string;
  body?: string;
  fields: RequestField[];
  submitLabel: string;
  success: { title: string; body?: string };
  /** Already-translated validation messages. */
  requiredMsg: string;
  invalidEmailMsg: string;
  /** Anchor target so a hero CTA can scroll to the form. */
  id?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

/**
 * Editorial in-page request/inquiry form — the flagship "apply" moment, composed
 * as a centred raised card rather than a form bolted to a sidebar rail. Client-side
 * validation + in-page success; no backend wiring (HUMAN-TASK). Doubles as a varied
 * page close (earned surface contrast), so pages need no extra CTA band after it.
 */
export default function RequestInterestForm({
  eyebrow,
  title,
  body,
  fields,
  submitLabel,
  success,
  requiredMsg,
  invalidEmailMsg,
  id,
}: RequestInterestFormProps) {
  const reduced = useReducedMotion();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    for (const f of fields) {
      const value = String(data.get(f.id) ?? '').trim();
      if (f.required && !value) next[f.id] = requiredMsg;
      else if (f.type === 'email' && value && !EMAIL_RE.test(value)) next[f.id] = invalidEmailMsg;
    }
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  return (
    <section id={id} className="page-x section-y-lg bg-scrim-5 scroll-mt-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeader eyebrow={eyebrow} title={title} body={body} className="mb-12" />

        <motion.div
          className="rounded-card bg-surface shadow-card p-8 lg:p-10"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={reduced ? undefined : transitions.modal}
        >
          {submitted ? (
            <div role="status" className="flex flex-col items-center text-center gap-3 py-12">
              <h3 className="text-display-3 font-medium text-foreground">{success.title}</h3>
              {success.body && <p className="text-body-md font-light text-foreground-muted max-w-md">{success.body}</p>}
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fields.map((f) => (
                <FormField
                  key={f.id}
                  id={f.id}
                  label={f.label}
                  required={f.required}
                  error={errors[f.id]}
                  className={f.full || f.type === 'textarea' ? 'md:col-span-2' : ''}
                >
                  {(control) =>
                    f.type === 'textarea' ? (
                      <Textarea name={f.id} placeholder={f.placeholder} invalid={control.invalid}
                        id={control.id} aria-invalid={control['aria-invalid']} aria-describedby={control['aria-describedby']} aria-required={control['aria-required']} />
                    ) : f.type === 'select' ? (
                      <Select name={f.id} defaultValue="" invalid={control.invalid}
                        id={control.id} aria-invalid={control['aria-invalid']} aria-describedby={control['aria-describedby']} aria-required={control['aria-required']}>
                        <option value="" disabled>{f.placeholder ?? ''}</option>
                        {f.options?.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </Select>
                    ) : (
                      <Input name={f.id} type={f.type ?? 'text'} placeholder={f.placeholder} invalid={control.invalid}
                        id={control.id} aria-invalid={control['aria-invalid']} aria-describedby={control['aria-describedby']} aria-required={control['aria-required']} />
                    )
                  }
                </FormField>
              ))}

              <div className="md:col-span-2 flex">
                <Button type="submit" variant="brand" size="md">
                  {submitLabel}
                </Button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
