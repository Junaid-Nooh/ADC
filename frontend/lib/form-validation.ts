/**
 * Hand-rolled, dependency-free form validators.
 *
 * Each validator returns an **i18n key** (under `…validation.*`) when invalid, or
 * `undefined` when valid — never a literal message, so the consuming component
 * resolves the key with `t()` and EN/AR coverage stays intact.
 *
 * Shared by the membership application form and (later) the contact form.
 */

/** An i18n key for the failing rule, or undefined when the value is valid. */
export type ValidationResult = string | undefined;

/**
 * Validators accept `unknown` and narrow internally. This lets a single
 * `Validator[]` array hold rules for heterogeneous field types (string, File,
 * boolean) without `never`/`as` casts — the field value channel is `unknown`
 * (see `FormValues`), so every validator must defend its own input type.
 */
export type Validator = (value: unknown) => ValidationResult;

export const required: Validator = (value) =>
  value != null && String(value).trim().length > 0 ? undefined : 'validation.required';

export const email: Validator = (value) => {
  if (typeof value !== 'string' || value.trim().length === 0) return 'validation.required';
  // Pragmatic, not RFC-perfect: one @, a dot in the domain, no whitespace.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : 'validation.email';
};

export const phone: Validator = (value) => {
  if (typeof value !== 'string' || value.trim().length === 0) return 'validation.required';
  const digits = value.replace(/\D/g, '');
  // Permissive for international/UAE formats: digits, +, spaces, dashes, parens, dots.
  return /^[+\d().\-\s]+$/.test(value) && digits.length >= 7 && digits.length <= 15
    ? undefined
    : 'validation.phone';
};

export const fileRequired: Validator = (value) =>
  value instanceof File ? undefined : 'validation.fileRequired';

/** Runs validators in order and returns the first failing key (or undefined). */
export function firstError(value: unknown, validators: Validator[]): ValidationResult {
  for (const validate of validators) {
    const result = validate(value);
    if (result) return result;
  }
  return undefined;
}
