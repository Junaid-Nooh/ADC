import type { CSSProperties } from 'react';

interface Props {
  className?: string;
  label?: string;
  style?: CSSProperties;
}

export default function ImagePlaceholder({ className = '', label, style }: Props) {
  return (
    <div
      className={`img-ph flex items-center justify-center ${className}`.trim()}
      style={style}
    >
      {label && (
        <span className="text-badge text-foreground-subtle uppercase tracking-widest px-4 text-center">
          {label}
        </span>
      )}
    </div>
  );
}
