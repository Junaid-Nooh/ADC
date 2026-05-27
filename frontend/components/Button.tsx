import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';

type Variant = 'outline-light' | 'outline-dark' | 'brand' | 'solid-dark' | 'solid-light';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  'outline-light': 'border border-white/40 text-white hover:bg-white/10 backdrop-blur-sm',
  'outline-dark': 'border border-black/20 text-black hover:bg-black/5',
  brand: 'bg-brand-blue text-white hover:bg-brand-accent',
  'solid-dark': 'bg-black text-white hover:bg-black/80',
  'solid-light': 'bg-white text-black hover:bg-black/10',
};

const SIZES: Record<Size, string> = {
  sm: 'text-[13px] px-5 py-2',
  md: 'text-[15px] px-7 py-3',
  lg: 'text-[16px] px-8 py-3.5',
};

type SharedProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type LinkProps = SharedProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, 'href' | 'className' | 'children'>;
type ButtonProps = SharedProps & { href?: never } & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'>;

export default function Button(props: LinkProps | ButtonProps) {
  const { variant = 'outline-dark', size = 'md', className = '', children, ...rest } = props;
  const base = `inline-flex items-center justify-center rounded-lg transition-colors font-medium ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  if ('href' in rest && rest.href) {
    const { href, ...linkRest } = rest as LinkProps;
    return <Link href={href} className={base} {...linkRest}>{children}</Link>;
  }

  const { href: _href, ...btnRest } = rest as ButtonProps & { href?: never };
  return <button className={base} {...btnRest}>{children}</button>;
}
