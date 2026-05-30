type Align = 'start' | 'center';
type Size  = 'xl' | 'lg' | 'md';

interface SectionHeaderProps {
  eyebrow?: string;
  title?: string;
  body?: string;
  align?: Align;
  size?: Size;
  light?: boolean;
  className?: string;
  titleClassName?: string;
}

const headingClass: Record<Size, string> = {
  xl: 'text-display-0',
  lg: 'text-display-1',
  md: 'text-display-2',
};

export default function SectionHeader({
  eyebrow,
  title,
  body,
  align = 'start',
  size = 'lg',
  light = false,
  className = '',
  titleClassName = '',
}: SectionHeaderProps) {
  const alignClass   = align === 'center' ? 'text-center' : 'text-start';
  const textColor    = light ? 'text-surface'      : 'text-foreground';
  const eyebrowColor = light ? 'text-surface/60'   : 'text-foreground-muted';
  const bodyColor    = light ? 'text-surface/60'   : 'text-foreground-muted';

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p className={`text-body-md font-light ${eyebrowColor} mb-3`}>{eyebrow}</p>
      )}
      {title && (
        <h2
          className={`${headingClass[size]} ${textColor} ${titleClassName}`}
          dangerouslySetInnerHTML={{ __html: title }}
        />
      )}
      {body && (
        <p className={`text-body-lg font-light ${bodyColor} mt-4`}>{body}</p>
      )}
    </div>
  );
}
