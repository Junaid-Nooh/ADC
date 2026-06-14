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
  /**
   * Show the `*` required marker (default true for back-compat). Set false to use
   * the "mark optional instead" convention — `required` still drives aria-required.
   */
  markRequired?: boolean;
  /** Render an "(optional)" marker on this field (pairs with markRequired={false}). */
  optional?: boolean;
  /** Already-translated "(optional)" text. */
  optionalLabel?: string;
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
export default function FormField({
  id,
  label,
  required,
  markRequired = true,
  optional,
  optionalLabel,
  error,
  hint,
  className = '',
  children,
}: FormFieldProps) {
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
      <FieldLabel
        htmlFor={id}
        required={markRequired && required}
        optional={optional}
        optionalLabel={optionalLabel}
      >
        {label}
      </FieldLabel>
      {hint && !error && (
        <p id={hintId} className="mb-2 text-body-sm text-foreground-placeholder">
          {hint}
        </p>
      )}
      {children(control)}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
