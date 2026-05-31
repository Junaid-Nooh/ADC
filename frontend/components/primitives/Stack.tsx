import type { ElementType, ReactNode } from 'react';

type Gap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24;
type Align = 'start' | 'center' | 'end' | 'stretch';
type Direction = 'col' | 'row';

const GAP: Record<Gap, string> = {
  0: 'gap-0',
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  5: 'gap-5',
  6: 'gap-6',
  8: 'gap-8',
  10: 'gap-10',
  12: 'gap-12',
  16: 'gap-16',
  20: 'gap-20',
  24: 'gap-24',
};

const ALIGN: Record<Align, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

const DIRECTION: Record<Direction, string> = {
  col: 'flex-col',
  row: 'flex-row',
};

interface StackProps {
  gap?: Gap;
  align?: Align;
  direction?: Direction;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export default function Stack({
  gap = 4,
  align = 'stretch',
  direction = 'col',
  as: Tag = 'div',
  className = '',
  children,
}: StackProps) {
  return (
    <Tag className={`flex ${DIRECTION[direction]} ${GAP[gap]} ${ALIGN[align]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
