import { forwardRef, type SelectHTMLAttributes, type ReactNode } from 'react';
import IconArrow from '../IconArrow';

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  invalid?: boolean;
  children: ReactNode;
};

const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className = '', invalid = false, children, ...rest },
  ref,
) {
  const borderClass = invalid
    ? 'border-error focus:border-error'
    : 'border-divider focus:border-brand';

  return (
    // `appearance-none` strips the native arrow, so we draw our own chevron in the
    // reserved `pe-10` gutter — without it the select reads as a plain text input.
    <div className="relative">
      <select
        ref={ref}
        aria-invalid={invalid || undefined}
        className={`w-full appearance-none bg-surface text-foreground text-body-md px-4 py-3 rounded-btn border ${borderClass} outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition-colors pe-10 ${className}`.trim()}
        {...rest}
      >
        {children}
      </select>
      <IconArrow
        direction="down"
        size={14}
        className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-foreground-muted"
      />
    </div>
  );
});

export default Select;
