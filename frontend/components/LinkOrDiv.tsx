import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * Renders a Next.js `<Link>` when `href` is set, otherwise a plain `<div>` —
 * the same className applies either way. Used by card blocks whose root is
 * clickable only when a destination exists (e.g. Card).
 */
export default function LinkOrDiv({
  href,
  className,
  children,
}: {
  href?: string;
  className: string;
  children: ReactNode;
}) {
  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return <div className={className}>{children}</div>;
}
