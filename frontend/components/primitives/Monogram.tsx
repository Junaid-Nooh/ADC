import { initials } from '@/lib/initials';

type Size = 'sm' | 'md';
type Tone = 'brand' | 'neutral';

interface MonogramProps {
  /** Full name — reduced to a two-letter monogram. */
  name: string;
  size?: Size;
  tone?: Tone;
  className?: string;
}

const SIZE_CLASS: Record<Size, string> = {
  sm: 'w-11 h-11',
  md: 'w-12 h-12',
};

const TONE_CLASS: Record<Tone, string> = {
  brand: 'bg-brand/10 ring-brand/20 text-brand',
  neutral: 'bg-scrim-5 ring-divider text-foreground-muted',
};

/**
 * Circular initials monogram — an honest attribution chip, never a face or stock
 * portrait. Used for testimonial/quote attribution; real member portraits are a
 * HUMAN-TASK. Token-only; tone-aware for light vs neutral surfaces.
 */
export default function Monogram({ name, size = 'sm', tone = 'brand', className = '' }: MonogramProps) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full ring-1 text-body-sm font-medium ${SIZE_CLASS[size]} ${TONE_CLASS[tone]} ${className}`.trim()}
    >
      {initials(name)}
    </span>
  );
}
