import type { ReactNode } from 'react';

export function Section({
  id,
  title,
  description,
  children,
}: {
  id?: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="page-x section-y-sm">
      <h2 className="text-display-2 mb-1">{title}</h2>
      {description && <p className="text-body-md text-foreground-muted mb-6">{description}</p>}
      {children}
    </section>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-4">{children}</div>;
}

export function Swatch({
  className,
  name,
  value,
}: {
  className: string;
  name: string;
  value?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`h-20 w-32 rounded-card border border-divider ${className}`} />
      <p className="text-ui-md text-foreground">{name}</p>
      {value && <p className="text-ui-sm text-foreground-subtle">{value}</p>}
    </div>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="text-ui-sm uppercase tracking-widest text-foreground-subtle mb-3">{children}</p>;
}
