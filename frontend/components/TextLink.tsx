import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';
import IconArrow from '@/components/IconArrow';

type Size = 'sm' | 'md' | 'lg';
type Direction = 'northeast' | 'end' | 'start';
type Tone = 'default' | 'light';

const SIZES: Record<Size, { text: string; icon: number }> = {
  sm: { text: 'text-body-sm', icon: 12 },
  md: { text: 'text-body-md', icon: 14 },
  lg: { text: 'text-heading-1', icon: 18 },
};

const TONES: Record<Tone, string> = {
  default: 'text-foreground-muted hover:text-brand',
  light: 'text-surface/80 hover:text-surface',
};

type SharedProps = {
  size?: Size;
  direction?: Direction;
  /** Color tone — `light` for dark/colored backgrounds (e.g. dark heroes, brand CTA bands). */
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
};

type LinkProps = SharedProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, 'href' | 'className' | 'children'>;
type ButtonProps = SharedProps & { href?: never } & Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'children'>;

export default function TextLink(props: LinkProps | ButtonProps) {
  const { size = 'md', direction = 'northeast', tone = 'default', className = '', children, ...rest } = props;
  const { text, icon } = SIZES[size];
  const base = `inline-flex items-center gap-1.5 min-h-[44px] font-medium ${TONES[tone]} hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm ${text} ${className}`;

  const arrow = <IconArrow direction={direction} size={icon} />;
  const content = direction === 'start'
    ? <>{arrow}{children}</>
    : <>{children}{arrow}</>;

  if ('href' in rest && rest.href) {
    const { href, ...linkRest } = rest as LinkProps;
    return <Link href={href} className={base} {...linkRest}>{content}</Link>;
  }

  const { href: _href, ...btnRest } = rest as ButtonProps & { href?: never };
  return <button className={base} {...btnRest}>{content}</button>;
}
