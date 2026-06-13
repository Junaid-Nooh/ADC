import type { StepConfig, FormValues } from '@/components/form/useMultiStepForm';
import { required, email, phone, fileRequired, type Validator } from '@/lib/form-validation';
import type { MembershipTierId } from '@/lib/membership-tiers';

/**
 * Membership-specific application form definition: the step → field → validator
 * map and the option lists. The generic machinery (state machine, validators,
 * Stepper, FormField) lives in components/form + lib; only this shape is
 * domain-specific, so a future Contact form reuses everything but its own config.
 */

/** Checkbox that must be ticked. Explicitly typed to avoid never-overlap inference. */
const mustAccept: Validator<boolean> = (v) => (v === true ? undefined : 'validation.consent');

export const STEP_IDS = ['company', 'contact', 'documents', 'review'] as const;
export type StepId = (typeof STEP_IDS)[number];

export const MEMBERSHIP_STEPS: StepConfig[] = [
  {
    id: 'company',
    fields: [
      { name: 'companyName', validators: [required] },
      { name: 'companyType', validators: [required] },
      { name: 'sector', validators: [required] },
      { name: 'tier', validators: [required] },
      { name: 'tradeNo', validators: [required] },
    ],
  },
  {
    id: 'contact',
    fields: [
      { name: 'contactName', validators: [required] },
      { name: 'contactTitle' },
      { name: 'email', validators: [email] },
      { name: 'phone', validators: [phone] },
    ],
  },
  {
    id: 'documents',
    fields: [
      { name: 'tradeLicence', validators: [fileRequired] },
      { name: 'emiratesId', validators: [fileRequired] },
      { name: 'companyProfile' },
    ],
  },
  {
    id: 'review',
    fields: [{ name: 'consent', validators: [mustAccept] }],
  },
];

/** i18n leaf keys under `membership.apply.companyTypes.*` — stored as the field value. */
export const COMPANY_TYPE_KEYS = ['llc', 'sole', 'freezone', 'branch', 'rep', 'pjsc'] as const;
/** i18n leaf keys under `membership.apply.sectors.*`. */
export const SECTOR_KEYS = [
  'energy',
  'technology',
  'construction',
  'finance',
  'healthcare',
  'tourism',
  'manufacturing',
  'retail',
  'education',
  'other',
] as const;

export function createInitialValues(tier: MembershipTierId): FormValues {
  return {
    companyName: '',
    companyType: '',
    sector: '',
    tier,
    tradeNo: '',
    contactName: '',
    contactTitle: '',
    email: '',
    phone: '',
    message: '',
    tradeLicence: undefined,
    emiratesId: undefined,
    companyProfile: undefined,
    consent: false,
  };
}
