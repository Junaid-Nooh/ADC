interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  body?: string;
  className?: string;
  light?: boolean;
  size?: 'lg' | 'md';
}

export default function SectionHeader({
  eyebrow,
  title,
  body,
  className = '',
  light = false,
  size = 'lg',
}: SectionHeaderProps) {
  const textColor = light ? 'text-surface' : 'text-foreground';
  const eyebrowColor = light ? 'text-surface/50' : 'text-foreground-subtle';
  const bodyColor = light ? 'text-surface/60' : 'text-foreground-muted';
  const headingClass = size === 'lg' ? 'text-display-1' : 'text-display-2';

  return (
    <div className={className}>
      {eyebrow && (
        <p className={`text-ui-sm uppercase tracking-[.14em] ${eyebrowColor} mb-3`}>{eyebrow}</p>
      )}
      <h2
        className={`${headingClass} ${textColor}`}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {body && (
        <p className={`text-body-lg font-light ${bodyColor} mt-4`}>{body}</p>
      )}
    </div>
  );
}
