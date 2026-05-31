/**
 * @deprecated Use `Badge` instead. TagPill is kept for backwards-compatibility
 * with existing pages and forwards to Badge under the hood.
 */
import Badge from './Badge';

type TagVariant = 'default' | 'brand' | 'dark';

interface TagPillProps {
  label: string;
  variant?: TagVariant;
}

const MAP = {
  default: 'default',
  brand: 'brand',
  dark: 'glass-dark',
} as const;

export default function TagPill({ label, variant = 'default' }: TagPillProps) {
  return <Badge variant={MAP[variant]}>{label}</Badge>;
}
