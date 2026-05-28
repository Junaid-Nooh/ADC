type Size = 2 | 4 | 6 | 8 | 12 | 16 | 20 | 24 | 32;

const SIZE: Record<Size, string> = {
  2: 'h-2',
  4: 'h-4',
  6: 'h-6',
  8: 'h-8',
  12: 'h-12',
  16: 'h-16',
  20: 'h-20',
  24: 'h-24',
  32: 'h-32',
};

interface SpacerProps {
  size?: Size;
  className?: string;
}

export default function Spacer({ size = 8, className = '' }: SpacerProps) {
  return <div aria-hidden="true" className={`${SIZE[size]} ${className}`.trim()} />;
}
