import { forwardRef, type TextareaHTMLAttributes } from 'react';

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className = '', invalid = false, rows = 5, ...rest },
  ref,
) {
  const borderClass = invalid
    ? 'border-error focus:border-error'
    : 'border-divider focus:border-brand';

  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={invalid || undefined}
      className={`w-full bg-surface text-foreground text-body-md px-4 py-3 rounded-btn border ${borderClass} placeholder:text-foreground-placeholder outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition-colors resize-y ${className}`.trim()}
      {...rest}
    />
  );
});

export default Textarea;
