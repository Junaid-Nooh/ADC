import type { ReactNode } from 'react';

interface FieldLabelProps {
  htmlFor: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export default function FieldLabel({
  htmlFor,
  required = false,
  className = '',
  children,
}: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-ui-sm uppercase ltr:tracking-[0.14em] text-foreground-muted mb-2 ${className}`.trim()}
    >
      {children}
      {required && <span className="text-brand ms-1" aria-hidden="true">*</span>}
    </label>
  );
}
