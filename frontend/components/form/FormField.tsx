import type { ReactNode } from 'react';
import FieldLabel from './FieldLabel';
import FieldError from './FieldError';

/** a11y props the render-prop passes through to its control. */
export interface FieldControlProps {
  id: string;
  invalid: boolean;
  'aria-invalid': true | undefined;
  'aria-describedby': string | undefined;
  /** Conveys the required state to assistive tech (the visual `*` is aria-hidden). */
  'aria-required': true | undefined;
}

interface FormFieldProps {
  id: string;
  /** Already-translated label. */
  label: string;
  required?: boolean;
  /** Already-translated error message; presence flips the control to invalid. */
  error?: string;
  /** Optional already-translated helper text, hidden while an error shows. */
  hint?: string;
  className?: string;
  /**
   * Render-prop so the field composes with any control (Input/Select/Textarea or
   * a custom upload widget) without forking. Spread the supplied props onto it.
   */
  children: (control: FieldControlProps) => ReactNode;
}

/**
 * Generic label + control + error/hint composite that wires up the a11y plumbing
 * (`id`, `aria-invalid`, `aria-describedby`) so callers can't get it wrong.
 * Hook-free → usable in server or client components.
 */
export default function FormField({ id, label, required, error, hint, className = '', children }: FormFieldProps) {
  const errorId = error ? `${id}-error` : undefined;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  const control: FieldControlProps = {
    id,
    invalid: Boolean(error),
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    'aria-required': required ? true : undefined,
  };

  return (
    <div className={className}>
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>
      {children(control)}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-ui-sm text-foreground-subtle">
          {hint}
        </p>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
