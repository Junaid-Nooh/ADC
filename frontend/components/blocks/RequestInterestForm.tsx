'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { transitions } from '@/lib/motion';
import SectionHeader from '../SectionHeader';
import Button from '../Button';
import TextLink from '../TextLink';
import IconCheck from '../IconCheck';
import IconStar from '../IconStar';
import FadeUp from '../primitives/FadeUp';
import { FormField, Input, Textarea, Select } from '../form';

export interface RequestField {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'textarea' | 'select';
  required?: boolean;
  placeholder?: string;
  /** Persistent helper text (shown under the label) — replaces vanishing placeholders. */
  hint?: string;
  /** HTML autocomplete token (e.g. "organization", "email") — powers autofill + WCAG 1.3.5. */
  autoComplete?: string;
  options?: { value: string; label: string }[];
  /** @deprecated retained for back-compat; the form is single-column now. */
  full?: boolean;
}

interface RequestInterestFormProps {
  eyebrow?: string;
  title: string;
  body?: string;
  /**
   * Value / trust panel rendered beside the form. Turns the form from a floating
   * card into a conversion moment: the "why" sits next to the "do". Omit to fall
   * back to a single centred column.
   */
  aside?: { points: string[]; assurance?: string };
  fields: RequestField[];
  submitLabel: string;
  success: { title: string; body?: string; nextLabel?: string; nextHref?: string };
  /** Already-translated validation messages. */
  requiredMsg: string;
  invalidEmailMsg: string;
  /** Anchor target so a hero CTA can scroll to the form. */
  id?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

/**
 * Editorial request/inquiry form — the flagship "apply" moment, composed as a
 * two-panel split (value/trust aside + single-column form) rather than a generic
 * shadowed card. Validates on blur with reward-early/punish-late timing, shows
 * positive validation, sets expectations on success. Client-side only; no backend
 * wiring (HUMAN-TASK).
 */
export default function RequestInterestForm({
  eyebrow,
  title,
  body,
  aside,
  fields,
  submitLabel,
  success,
  requiredMsg,
  invalidEmailMsg,
  id,
}: RequestInterestFormProps) {
  const reduced = useReducedMotion();
  const tc = useTranslations('common');
  const summaryId = useId();
  const summaryRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateField = (f: RequestField, value: string): string => {
    const v = value.trim();
    if (f.required && !v) return requiredMsg;
    if (f.type === 'email' && v && !EMAIL_RE.test(v)) return invalidEmailMsg;
    return '';
  };

  const setError = (fieldId: string, msg: string) =>
    setErrors((prev) => {
      const next = { ...prev };
      if (msg) next[fieldId] = msg;
      else delete next[fieldId];
      return next;
    });

  const handleChange = (f: RequestField, value: string) => {
    setValues((prev) => ({ ...prev, [f.id]: value }));
    // Reward early: once a field has been flagged, clear/refresh the error live.
    if (touched[f.id]) setError(f.id, validateField(f, value));
  };

  // Punish late: only validate an untouched field when the user leaves it.
  const handleBlur = (f: RequestField) => {
    setTouched((prev) => ({ ...prev, [f.id]: true }));
    setError(f.id, validateField(f, values[f.id] ?? ''));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    for (const f of fields) {
      const msg = validateField(f, values[f.id] ?? '');
      if (msg) next[f.id] = msg;
    }
    setErrors(next);
    setTouched(Object.fromEntries(fields.map((f) => [f.id, true])));
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    } else {
      // Move focus to the error summary so AT users hear the consolidated list.
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  };

  const isValidNow = (f: RequestField) => {
    const v = (values[f.id] ?? '').trim();
    return Boolean(v) && !validateField(f, v) && Boolean(touched[f.id]);
  };

  const errorList = fields.filter((f) => errors[f.id]);

  const renderForm = (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          id={summaryId}
          role="alert"
          tabIndex={-1}
          className="rounded-btn border border-error/40 bg-error/5 p-4 outline-none focus-visible:ring-2 focus-visible:ring-error/40"
        >
          <p className="text-body-sm font-medium text-foreground mb-2">{tc('form.errorSummary')}</p>
          <ul className="flex flex-col gap-1">
            {errorList.map((f) => (
              <li key={f.id}>
                <a href={`#${f.id}`} className="text-body-sm text-error underline underline-offset-2">
                  {f.label}: {errors[f.id]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {fields.map((f) => {
        const fieldProps = (control: {
          id: string;
          invalid: boolean;
          'aria-invalid': true | undefined;
          'aria-describedby': string | undefined;
          'aria-required': true | undefined;
        }) => ({
          name: f.id,
          id: control.id,
          invalid: control.invalid,
          value: values[f.id] ?? '',
          'aria-invalid': control['aria-invalid'],
          'aria-describedby': control['aria-describedby'],
          'aria-required': control['aria-required'],
          onBlur: () => handleBlur(f),
        });

        return (
          <FormField
            key={f.id}
            id={f.id}
            label={f.label}
            required={f.required}
            markRequired={false}
            optional={!f.required}
            optionalLabel={tc('form.optional')}
            hint={f.hint}
            error={errors[f.id]}
          >
            {(control) =>
              f.type === 'textarea' ? (
                <Textarea
                  {...fieldProps(control)}
                  placeholder={f.placeholder}
                  dir="auto"
                  onChange={(e) => handleChange(f, e.target.value)}
                />
              ) : f.type === 'select' ? (
                <Select
                  {...fieldProps(control)}
                  onChange={(e) => handleChange(f, e.target.value)}
                >
                  <option value="" disabled>
                    {f.placeholder ?? ''}
                  </option>
                  {f.options?.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </Select>
              ) : (
                <div className="relative">
                  <Input
                    {...fieldProps(control)}
                    type={f.type ?? 'text'}
                    placeholder={f.placeholder}
                    autoComplete={f.autoComplete}
                    dir={f.type === 'email' ? 'auto' : undefined}
                    onChange={(e) => handleChange(f, e.target.value)}
                    className={isValidNow(f) ? 'pe-10' : ''}
                  />
                  {isValidNow(f) && (
                    <IconCheck
                      size={16}
                      className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-brand"
                    />
                  )}
                </div>
              )
            }
          </FormField>
        );
      })}

      <div className="flex pt-2">
        <Button type="submit" variant="brand" size="md">
          {submitLabel}
        </Button>
      </div>
    </form>
  );

  const renderSuccess = (
    <div role="status" className="flex flex-col items-start gap-4 py-8">
      <span className="flex items-center justify-center w-12 h-12 rounded-full bg-brand/10 text-brand mb-1">
        <IconCheck size={22} />
      </span>
      <h3 className="text-display-3 font-medium text-foreground">{success.title}</h3>
      {success.body && (
        <p className="text-body-md font-light text-foreground-muted max-w-md">{success.body}</p>
      )}
      {success.nextHref && success.nextLabel && (
        <TextLink href={success.nextHref} size="sm" direction="end" className="mt-2">
          {success.nextLabel}
        </TextLink>
      )}
    </div>
  );

  const formCard = (
    <motion.div
      className="rounded-card bg-surface shadow-card p-8 lg:p-10"
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={reduced ? undefined : transitions.modal}
    >
      {submitted ? renderSuccess : renderForm}
    </motion.div>
  );

  // No aside → centred single column (back-compat for the design-system demo).
  if (!aside) {
    return (
      <section id={id} className="page-x section-y-lg bg-scrim-5 scroll-mt-24">
        <div className="mx-auto max-w-2xl">
          <SectionHeader eyebrow={eyebrow} title={title} body={body} className="mb-12" />
          {formCard}
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="page-x section-y-lg bg-scrim-5 scroll-mt-24">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-[0.85fr_1fr] gap-12 lg:gap-20 items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHeader eyebrow={eyebrow} title={title} body={body} size="xl" className="mb-8" />

          {aside.points.length > 0 && (
            <FadeUp as="div" delay={0.1} className="mt-2">
              <ul className="flex flex-col gap-4">
                {aside.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <IconStar size={14} className="shrink-0 mt-1 text-brand" />
                    <span className="text-body-md text-foreground-muted">{point}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          )}

          {aside.assurance && (
            <p className="text-body-sm text-foreground-placeholder mt-8 max-w-sm">{aside.assurance}</p>
          )}
        </div>

        {formCard}
      </div>
    </section>
  );
}
