import { forwardRef, type SelectHTMLAttributes, type ReactNode } from 'react';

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
    <select
      ref={ref}
      aria-invalid={invalid || undefined}
      className={`w-full appearance-none bg-surface text-foreground text-body-md px-4 py-3 rounded-btn border ${borderClass} outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition-colors pe-10 ${className}`.trim()}
      {...rest}
    >
      {children}
    </select>
  );
});

export default Select;
