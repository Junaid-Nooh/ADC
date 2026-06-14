/**
 * Restrained line-icons for the membership benefit cards. Stroke uses
 * `currentColor` so the parent controls colour (e.g. `text-brand`). Decorative
 * only — always `aria-hidden`. Symmetric glyphs, so they need no RTL handling.
 */
import type { SVGProps } from 'react';

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  size?: number;
}

function Base({ size = 28, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

/** Policy Advocacy — a landmark / government building. */
export function PolicyAdvocacyIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 9l9-5 9 5" />
      <path d="M4 9v9m4-9v9m8-9v9m4-9v9" />
      <path d="M2 21h20" />
    </Base>
  );
}

/** Market Access — a globe. */
export function MarketAccessIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.5 3.8 5.7 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3z" />
    </Base>
  );
}

/** Networking & Events — connected people / nodes. */
export function NetworkingIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="6" cy="7" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="12" cy="17" r="2.5" />
      <path d="M8 8.5l2.5 6.5M16 8.5l-2.5 6.5M8.5 7h7" />
    </Base>
  );
}

/** Exclusive Services — a star / premium mark. */
export function ExclusiveServicesIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3l2.5 5.5L20 9.2l-4 4 1 6-5-2.8L7 19.2l1-6-4-4 5.5-.7L12 3z" />
    </Base>
  );
}
