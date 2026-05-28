import type { ElementType, ReactNode } from 'react';

type Padding = 'none' | 'sm' | 'md' | 'lg';
type Background = 'none' | 'surface' | 'muted' | 'dark' | 'brand';

const PADDING: Record<Padding, string> = {
  none: '',
  sm: 'section-y-sm',
  md: 'section-y-md',
  lg: 'section-y-lg',
};

const BACKGROUND: Record<Background, string> = {
  none: '',
  surface: 'bg-surface',
  muted: 'bg-scrim-5',
  dark: 'bg-foreground text-surface',
  brand: 'bg-brand text-surface',
};

interface SectionProps {
  padding?: Padding;
  background?: Background;
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
}

export default function Section({
  padding = 'md',
  background = 'none',
  as: Tag = 'section',
  className = '',
  children,
  id,
}: SectionProps) {
  return (
    <Tag id={id} className={`relative ${PADDING[padding]} ${BACKGROUND[background]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
