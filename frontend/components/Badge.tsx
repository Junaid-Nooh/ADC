import type { ReactNode } from 'react';

type Variant = 'default' | 'brand' | 'dark' | 'glass-light' | 'glass-dark' | 'category' | 'event-type';
type EventType = 'conference' | 'workshop' | 'networking' | 'training' | 'open-day';

const VARIANTS: Record<Variant, string> = {
  default: 'bg-scrim-5 text-foreground-muted border border-divider',
  brand: 'bg-brand/10 text-brand border border-brand/20',
  dark: 'bg-foreground text-surface',
  'glass-light': 'bg-glass-60 backdrop-blur-badge text-foreground',
  'glass-dark': 'bg-glass-22 backdrop-blur-badge text-surface',
  category: 'bg-surface/90 backdrop-blur-badge text-foreground border border-divider',
  'event-type': 'text-surface',
};

const EVENT_BG: Record<EventType, string> = {
  conference: 'bg-event-conference',
  workshop: 'bg-event-workshop text-foreground',
  networking: 'bg-event-networking',
  training: 'bg-event-training',
  'open-day': 'bg-event-open-day',
};

interface BadgeProps {
  variant?: Variant;
  eventType?: EventType;
  className?: string;
  children: ReactNode;
}

export default function Badge({
  variant = 'default',
  eventType,
  className = '',
  children,
}: BadgeProps) {
  const variantClass = variant === 'event-type' && eventType
    ? `${VARIANTS[variant]} ${EVENT_BG[eventType]}`
    : VARIANTS[variant];

  return (
    <span
      className={`inline-flex items-center text-badge px-2.5 py-1 rounded-btn ${variantClass} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
