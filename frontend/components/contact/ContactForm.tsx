'use client';

import { useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import { Input, Textarea, FormField, useMultiStepForm, type StepConfig } from '@/components/form';
import { required, email } from '@/lib/form-validation';
import Button from '@/components/Button';
import FadeUp from '@/components/primitives/FadeUp';

/**
 * Single-step contact form. Reuses the generic useMultiStepForm /
 * FormField / Input / Textarea primitives (the same system the membership
 * application is built on) with a one-step config. Submit shows an in-page
 * success state — there is no backend yet (real endpoint is a HUMAN-TASK),
 * mirroring MembershipApplicationForm.
 */

const STEPS: StepConfig[] = [
  {
    id: 'contact',
    fields: [
      { name: 'fullName', validators: [required] },
      { name: 'email', validators: [email] },
      { name: 'company' }, // optional
      { name: 'subject', validators: [required] },
      { name: 'message', validators: [required] },
    ],
  },
];

const INITIAL = { fullName: '', email: '', company: '', subject: '', message: '' };

function CheckCircle() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="text-brand">
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" opacity="0.25" />
      <path d="M15 24.5L21 30.5L33 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const reduced = useReducedMotion();
  const { state, setValue, submit } = useMultiStepForm(STEPS, INITIAL);

  const enter = reduced ? { duration: 0 } : transitions.modal;

  const val = (name: string) => (typeof state.values[name] === 'string' ? (state.values[name] as string) : '');
  const err = (name: string) => {
    const key = state.errors[name];
    return key ? t(key) : undefined;
  };

  const successHeadingRef = useCallback((node: HTMLHeadingElement | null) => {
    node?.focus();
  }, []);

  if (state.submitted) {
    return (
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={enter}
        role="status"
        aria-live="polite"
        className="rounded-card bg-surface shadow-card p-8"
      >
        <CheckCircle />
        <h2 ref={successHeadingRef} tabIndex={-1} className="text-display-2 text-foreground mt-6 mb-4 focus-visible:outline-none">
          {t('success.title')}
        </h2>
        <p className="text-body-md text-foreground-muted max-w-[48ch]">{t('success.body')}</p>
      </motion.div>
    );
  }

  return (
    <FadeUp className="rounded-card bg-surface shadow-card p-8">
      <h2 className="text-display-2 text-foreground mb-2">{t('title')}</h2>
      <p className="text-body-md text-foreground-muted mb-8">{t('intro')}</p>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="flex flex-col gap-6"
      >
        <FormField id="cf-fullName" label={t('fullNameLabel')} required error={err('fullName')}>
          {(a) => (
            <Input {...a} type="text" autoComplete="name" value={val('fullName')} onChange={(e) => setValue('fullName', e.target.value)} />
          )}
        </FormField>

        <FormField id="cf-email" label={t('emailLabel')} required error={err('email')}>
          {(a) => (
            <Input {...a} type="email" autoComplete="email" value={val('email')} onChange={(e) => setValue('email', e.target.value)} />
          )}
        </FormField>

        <FormField
          id="cf-company"
          label={t('companyLabel')}
          markRequired={false}
          optional
          optionalLabel={t('optionalLabel')}
        >
          {(a) => (
            <Input {...a} type="text" autoComplete="organization" value={val('company')} onChange={(e) => setValue('company', e.target.value)} />
          )}
        </FormField>

        <FormField id="cf-subject" label={t('subjectLabel')} required error={err('subject')}>
          {(a) => <Input {...a} type="text" value={val('subject')} onChange={(e) => setValue('subject', e.target.value)} />}
        </FormField>

        <FormField id="cf-message" label={t('messageLabel')} required error={err('message')}>
          {(a) => (
            <Textarea {...a} rows={6} value={val('message')} onChange={(e) => setValue('message', e.target.value)} />
          )}
        </FormField>

        <div className="flex flex-col gap-2">
          <Button variant="brand" size="lg" type="submit" className="self-start">
            {t('submit')}
          </Button>
          <p className="text-ui-md text-foreground-subtle">{t('responseTime')}</p>
        </div>
      </form>
    </FadeUp>
  );
}
