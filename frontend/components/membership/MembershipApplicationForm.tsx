'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import { Input, Select, Textarea, FormField, FieldError, Stepper } from '@/components/form';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import { MEMBERSHIP_TIERS } from '@/lib/membership-tiers';
import { useMembershipForm } from './MembershipFormProvider';
import { STEP_IDS, MEMBERSHIP_STEPS, COMPANY_TYPE_KEYS, SECTOR_KEYS } from './membershipFormConfig';

const REQUIRED_FIELDS = new Set(
  MEMBERSHIP_STEPS.flatMap((s) => s.fields.filter((f) => f.validators?.length).map((f) => f.name)),
);

const fadeV = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
};

function CheckCircle() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="text-brand">
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" opacity="0.25" />
      <path d="M15 24.5L21 30.5L33 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Flagship multi-step membership application form. Reuses the generic Stepper /
 * FormField / useMultiStepForm primitives; only the step config and field set are
 * membership-specific. Per-step validation gates Continue; submit shows an in-page
 * success state (no backend — real endpoint is a HUMAN-TASK).
 */
export default function MembershipApplicationForm() {
  const t = useTranslations('membership.apply');
  const tTiers = useTranslations('membership.tiers');
  const locale = useLocale();
  const reduced = useReducedMotion();
  const { state, setValue, next, back, goTo, submit, isFirst, isLast } = useMembershipForm();

  const enter = reduced ? { duration: 0 } : transitions.modal;
  const exit = reduced ? { duration: 0 } : transitions.exit;

  // Focus management: when the step changes, move focus to the new step's heading
  // so keyboard / screen-reader users land in the new content and hear the change.
  // A callback ref handles the focus the moment the heading mounts — AnimatePresence
  // (mode="wait") delays mounting the new step until the old one's exit completes,
  // so an effect alone would fire before the heading exists.
  const pendingFocus = useRef(false);
  const isMount = useRef(true);
  useEffect(() => {
    if (isMount.current) {
      isMount.current = false;
      return;
    }
    pendingFocus.current = true;
  }, [state.step]);
  const headingRef = useCallback((node: HTMLHeadingElement | null) => {
    if (node && pendingFocus.current) {
      pendingFocus.current = false;
      node.focus();
    }
  }, []);

  // The success state replaces the whole form (no step change fires the effect
  // above), so focus its heading on mount to announce the change to keyboard / SR users.
  const successHeadingRef = useCallback((node: HTMLHeadingElement | null) => {
    node?.focus();
  }, []);

  const stepId = STEP_IDS[state.step];
  const val = (name: string) => (typeof state.values[name] === 'string' ? (state.values[name] as string) : '');
  const file = (name: string) => state.values[name] as File | undefined;
  const err = (name: string) => {
    const key = state.errors[name];
    return key ? t(key) : undefined;
  };

  const steps = STEP_IDS.map((id) => ({ id, label: t(`steps.${id}`) }));

  // ── field renderers (plain functions → stable element positions per step) ──
  const textField = (name: string, type = 'text', fullWidth = false) => (
    <FormField
      id={`mf-${name}`}
      label={t(`fields.${name}`)}
      required={REQUIRED_FIELDS.has(name)}
      error={err(name)}
      className={fullWidth ? 'sm:col-span-2' : undefined}
    >
      {(a) => (
        <Input
          {...a}
          type={type}
          placeholder={t(`fields.${name}Placeholder`)}
          value={val(name)}
          onChange={(e) => setValue(name, e.target.value)}
        />
      )}
    </FormField>
  );

  const selectField = (name: string, options: { value: string; label: string }[]) => (
    <FormField id={`mf-${name}`} label={t(`fields.${name}`)} required={REQUIRED_FIELDS.has(name)} error={err(name)}>
      {(a) => (
        <Select {...a} value={val(name)} onChange={(e) => setValue(name, e.target.value)}>
          <option value="" disabled>
            {t(`fields.${name}Placeholder`)}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
      )}
    </FormField>
  );

  const fileField = (name: string) => {
    const f = file(name);
    return (
      <FormField id={`mf-${name}`} label={t(`documents.${name}`)} required={REQUIRED_FIELDS.has(name)} error={err(name)}>
        {(a) => (
          <div>
            <label
              htmlFor={a.id}
              className={`flex flex-col items-start gap-1 rounded-card border border-dashed px-5 py-6 cursor-pointer transition-colors hover:border-brand has-[:focus-visible]:border-brand has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand has-[:focus-visible]:ring-offset-2 ${
                a.invalid ? 'border-error' : 'border-divider'
              }`}
            >
              <input
                id={a.id}
                type="file"
                className="sr-only"
                accept=".pdf,.jpg,.jpeg,.png"
                aria-invalid={a['aria-invalid']}
                aria-describedby={a['aria-describedby']}
                aria-required={a['aria-required']}
                onClick={(e) => {
                  (e.target as HTMLInputElement).value = '';
                }}
                onChange={(e) => setValue(name, e.target.files?.[0])}
              />
              {f ? (
                <span className="text-body-sm text-foreground">
                  {t('documents.selectedFile')} {f.name}
                </span>
              ) : (
                <span className="text-body-sm text-foreground-muted">
                  {t('documents.uploadPrompt')} <span className="text-brand font-medium">{t('documents.uploadCta')}</span>
                </span>
              )}
              <span className="text-ui-sm text-foreground-subtle">{t('documents.uploadHint')}</span>
            </label>
            {f && (
              <button
                type="button"
                onClick={() => setValue(name, undefined)}
                className="mt-2 text-ui-md text-foreground-subtle hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
              >
                {t('documents.remove')}
              </button>
            )}
          </div>
        )}
      </FormField>
    );
  };

  // ── per-step content ──
  function renderStep() {
    if (stepId === 'company') {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {textField('companyName', 'text', true)}
          {selectField(
            'companyType',
            COMPANY_TYPE_KEYS.map((k) => ({ value: k, label: t(`companyTypes.${k}`) })),
          )}
          {selectField(
            'sector',
            SECTOR_KEYS.map((k) => ({ value: k, label: t(`sectors.${k}`) })),
          )}
          {selectField(
            'tier',
            MEMBERSHIP_TIERS.map((tier) => ({ value: tier.id, label: tTiers(`${tier.id}.name`) })),
          )}
          {textField('tradeNo')}
        </div>
      );
    }
    if (stepId === 'contact') {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {textField('contactName')}
          {textField('contactTitle')}
          {textField('email', 'email')}
          {textField('phone', 'tel')}
          <FormField id="mf-message" label={t('fields.message')} hint={t('fields.messageOptional')} className="sm:col-span-2">
            {(a) => (
              <Textarea
                {...a}
                rows={4}
                placeholder={t('fields.messagePlaceholder')}
                value={val('message')}
                onChange={(e) => setValue('message', e.target.value)}
              />
            )}
          </FormField>
        </div>
      );
    }
    if (stepId === 'documents') {
      return <div className="flex flex-col gap-6">{['tradeLicence', 'emiratesId', 'companyProfile'].map((n) => <div key={n}>{fileField(n)}</div>)}</div>;
    }
    return renderReview();
  }

  function renderReview() {
    const companyTypeKey = val('companyType');
    const sectorKey = val('sector');
    const tierKey = val('tier');
    const dash = t('review.emptyValue');
    const text = (v: string) => (v.trim() ? v : dash);
    const fileName = (name: string) => file(name)?.name ?? t('review.noFile');

    const groups = [
      {
        step: 0,
        title: t('steps.company'),
        rows: [
          [t('fields.companyName'), text(val('companyName'))],
          [t('fields.companyType'), companyTypeKey ? t(`companyTypes.${companyTypeKey}`) : dash],
          [t('fields.sector'), sectorKey ? t(`sectors.${sectorKey}`) : dash],
          [t('fields.tier'), tierKey ? tTiers(`${tierKey}.name`) : dash],
          [t('fields.tradeNo'), text(val('tradeNo'))],
        ],
      },
      {
        step: 1,
        title: t('steps.contact'),
        rows: [
          [t('fields.contactName'), text(val('contactName'))],
          [t('fields.contactTitle'), text(val('contactTitle'))],
          [t('fields.email'), text(val('email'))],
          [t('fields.phone'), text(val('phone'))],
          [t('fields.message'), text(val('message'))],
        ],
      },
      {
        step: 2,
        title: t('steps.documents'),
        rows: [
          [t('documents.tradeLicence'), fileName('tradeLicence')],
          [t('documents.emiratesId'), fileName('emiratesId')],
          [t('documents.companyProfile'), fileName('companyProfile')],
        ],
      },
    ];

    return (
      <div className="flex flex-col gap-8">
        {groups.map((group) => (
          <div key={group.step}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-heading-1 font-medium text-foreground">{group.title}</h3>
              <TextLink size="sm" direction="end" onClick={() => goTo(group.step)}>
                {t('review.edit')}
              </TextLink>
            </div>
            <dl className="flex flex-col divide-y divide-divider border-t border-divider">
              {group.rows.map(([label, value]) => (
                <div key={label} className="grid grid-cols-2 gap-4 py-3">
                  <dt className="text-body-sm text-foreground-subtle">{label}</dt>
                  <dd className="text-body-sm text-foreground break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(state.values.consent)}
              onChange={(e) => setValue('consent', e.target.checked)}
              aria-required={true}
              aria-invalid={err('consent') ? true : undefined}
              aria-describedby={err('consent') ? 'mf-consent-error' : undefined}
              className="mt-1 w-4 h-4 accent-brand rounded-sm"
            />
            <span className="text-body-sm text-foreground-muted">{t('consent')}</span>
          </label>
          <FieldError id="mf-consent-error" message={err('consent')} />
        </div>

        <p className="text-ui-sm text-foreground-subtle">{t('note')}</p>
      </div>
    );
  }

  // ── success ──
  if (state.submitted) {
    return (
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={enter}
        role="status"
        aria-live="polite"
        className="rounded-card bg-surface shadow-card p-8"
      >
        <CheckCircle />
        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="text-display-2 text-foreground mt-6 mb-4 focus:outline-none"
        >
          {t('success.title')}
        </h2>
        <p className="text-body-md text-foreground-muted mb-8 max-w-[48ch]">{t('success.body')}</p>
        <p className="text-ui-md text-foreground-subtle mb-4">{t('success.nextTitle')}</p>
        <ol className="flex flex-col gap-4 mb-8">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex items-center justify-center shrink-0 w-6 h-6 rounded-full bg-brand/10 text-brand text-ui-sm font-medium mt-0.5">
                {i + 1}
              </span>
              <p className="text-body-sm text-foreground-muted">{t(`success.n${i}`)}</p>
            </li>
          ))}
        </ol>
        <Button variant="brand" size="md" href={`/${locale}/membership`}>
          {t('success.backCta')}
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="rounded-card bg-surface shadow-card p-8">
      <Stepper
        steps={steps}
        current={state.step}
        onStepClick={goTo}
        ariaLabel={t('stepperAriaLabel')}
        className="mb-10"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={state.step}
          variants={fadeV}
          initial="initial"
          animate="animate"
          exit={{ opacity: 0, y: -8, transition: exit }}
          transition={enter}
        >
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-display-3 text-foreground mb-2 focus:outline-none"
          >
            {t(`stepHeading.${stepId}Title`)}
          </h2>
          <p className="text-body-sm text-foreground-muted mb-8">{t(`stepHeading.${stepId}Body`)}</p>
          {renderStep()}
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center gap-4 mt-10">
        {!isFirst && (
          <Button variant="outline-dark" size="md" onClick={back} type="button">
            {t('nav.back')}
          </Button>
        )}
        {isLast ? (
          <Button variant="brand" size="md" onClick={() => submit()} type="button">
            {t('nav.submit')}
          </Button>
        ) : (
          <Button variant="brand" size="md" onClick={() => next()} type="button">
            {t('nav.next')}
          </Button>
        )}
      </div>
    </div>
  );
}
