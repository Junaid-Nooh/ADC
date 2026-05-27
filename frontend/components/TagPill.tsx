type TagVariant = 'default' | 'brand' | 'dark';

const STYLES: Record<TagVariant, string> = {
  default: 'bg-black/5 text-black/60 border border-black/8',
  brand: 'bg-brand-blue/10 text-brand-blue border border-brand-blue/20',
  dark: 'bg-white/10 text-white/70 border border-white/15',
};

interface TagPillProps {
  label: string;
  variant?: TagVariant;
}

export default function TagPill({ label, variant = 'default' }: TagPillProps) {
  return (
    <span className={`inline-block text-[12px] px-3 py-1 rounded-full ${STYLES[variant]}`}>
      {label}
    </span>
  );
}
