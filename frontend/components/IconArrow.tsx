type Direction = 'end' | 'start' | 'up' | 'down' | 'northeast';

interface IconArrowProps {
  direction?: Direction;
  size?: number;
  className?: string;
}

const PATHS: Record<Direction, string> = {
  end: 'M5 3L9 7L5 11',
  start: 'M9 3L5 7L9 11',
  down: 'M3 5L7 9L11 5',
  up: 'M3 9L7 5L11 9',
  northeast: 'M4 10L10 4M6 4H10V8',
};

export default function IconArrow({
  direction = 'end',
  size = 14,
  className = '',
}: IconArrowProps) {
  const flipForRtl = direction === 'end' || direction === 'start'; // northeast never flips — external-link convention
  const rtlClass = flipForRtl ? 'rtl:scale-x-[-1]' : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={`${rtlClass} ${className}`.trim()}
    >
      <path
        d={PATHS[direction]}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
