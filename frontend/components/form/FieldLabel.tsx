import type { ReactNode } from 'react';

interface FieldLabelProps {
  htmlFor: string;
  /** Renders a `*` marker. Kept for forms that mark required (e.g. membership). */
  required?: boolean;
  /** Renders an unobtrusive "(optional)" marker — the preferred convention when
   *  most fields are required (GOV.UK / NN-g: mark the rarer case). */
  optional?: boolean;
  /** Already-translated "(optional)" text. */
  optionalLabel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Field label. Sentence-case, comfortable size, full-contrast foreground — labels
 * are the most-read text in a form, so they read as content, not decoration.
 * (Avoids all-caps + letter-spacing, which slows reading ~10% and has no Arabic
 * equivalent, so EN/AR labels would otherwise look inconsistent.)
 */
export default function FieldLabel({
  htmlFor,
  required = false,
  optional = false,
  optionalLabel,
  className = '',
  children,
}: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-body-sm font-medium text-foreground mb-2 ${className}`.trim()}
    >
      {children}
      {required && <span className="text-brand ms-1" aria-hidden="true">*</span>}
      {optional && optionalLabel && (
        <span className="text-foreground-placeholder font-normal ms-2">{optionalLabel}</span>
      )}
    </label>
  );
}
