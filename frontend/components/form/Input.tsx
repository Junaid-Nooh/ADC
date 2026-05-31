import { forwardRef, type InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className = '', invalid = false, ...rest },
  ref,
) {
  const borderClass = invalid
    ? 'border-event-open-day focus:border-event-open-day'
    : 'border-divider focus:border-brand';

  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={`w-full bg-surface text-foreground text-body-md px-4 py-3 rounded-btn border ${borderClass} placeholder:text-foreground-subtle outline-none transition-colors ${className}`.trim()}
      {...rest}
    />
  );
});

export default Input;
