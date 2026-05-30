import type { ReactNode } from 'react';

interface InfoPillProps {
  className?: string;
  children: ReactNode;
}

export default function InfoPill({ className = '', children }: InfoPillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-divider px-3 py-1 text-badge font-light text-foreground ${className}`.trim()}
    >
      {children}
    </span>
  );
}
