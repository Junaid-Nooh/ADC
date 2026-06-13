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

export type Validator<T = string> = (value: T | undefined) => ValidationResult;

export const required: Validator = (value) =>
  value != null && String(value).trim().length > 0 ? undefined : 'validation.required';

export const email: Validator = (value) => {
  if (!value || value.trim().length === 0) return 'validation.required';
  // Pragmatic, not RFC-perfect: one @, a dot in the domain, no whitespace.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : 'validation.email';
};

export const phone: Validator = (value) => {
  if (!value || value.trim().length === 0) return 'validation.required';
  const digits = value.replace(/\D/g, '');
  // Permissive for international/UAE formats: digits, +, spaces, dashes, parens, dots.
  return /^[+\d().\-\s]+$/.test(value) && digits.length >= 7 && digits.length <= 15
    ? undefined
    : 'validation.phone';
};

export const fileRequired: Validator<File> = (file) =>
  file ? undefined : 'validation.fileRequired';

/** Runs validators in order and returns the first failing key (or undefined). */
export function firstError<T>(value: T | undefined, validators: Validator<T>[]): ValidationResult {
  for (const validate of validators) {
    const result = validate(value);
    if (result) return result;
  }
  return undefined;
}
