import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';

type Variant = 'outline-light' | 'outline-dark' | 'brand' | 'solid-dark' | 'solid-light' | 'pill-invert';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  'outline-light': 'rounded-btn border border-surface/40 text-surface hover:bg-surface/10 backdrop-blur-subtle',
  'outline-dark':  'rounded-btn border border-foreground/20 text-foreground hover:bg-brand hover:text-surface hover:border-brand',
  brand:           'rounded-btn bg-brand text-surface hover:bg-brand-accent',
  'solid-dark':    'rounded-btn bg-foreground text-surface hover:bg-foreground/80',
  'solid-light':   'rounded-btn bg-surface text-foreground hover:bg-scrim-10',
  // Dark pill that inverts to light on hover — for use on dark/image backgrounds
  'pill-invert':   'rounded-pill bg-foreground text-surface hover:bg-surface hover:text-foreground',
};

const SIZES: Record<Size, string> = {
  sm: 'text-body-sm px-5 py-2 min-h-[44px]',
  md: 'text-body-md px-7 py-3 min-h-[44px]',
  lg: 'text-body-lg px-8 py-3.5',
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
  const base = `flex items-center justify-center gap-2 transition-colors font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  if ('href' in rest && rest.href) {
    const { href, ...linkRest } = rest as LinkProps;
    return <Link href={href} className={base} {...linkRest}>{children}</Link>;
  }

  const { href: _href, ...btnRest } = rest as ButtonProps & { href?: never };
  return <button className={base} {...btnRest}>{children}</button>;
}
