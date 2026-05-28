import type { ElementType, ReactNode } from 'react';

type Size = 'default' | 'narrow' | 'wide' | 'full';

const SIZES: Record<Size, string> = {
  default: 'page-x',
  narrow: 'mx-auto max-w-3xl page-x',
  wide: 'mx-auto max-w-[1440px] page-x',
  full: '',
};

interface ContainerProps {
  size?: Size;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export default function Container({
  size = 'default',
  as: Tag = 'div',
  className = '',
  children,
}: ContainerProps) {
  return <Tag className={`${SIZES[size]} ${className}`.trim()}>{children}</Tag>;
}
