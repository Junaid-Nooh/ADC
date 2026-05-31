import Link from 'next/link';
import IconArrow from './IconArrow';

interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: Crumb[];
  navAriaLabel?: string;
  light?: boolean;
  className?: string;
}

export default function Breadcrumb({ items, navAriaLabel = 'Breadcrumb', light = false, className = '' }: BreadcrumbProps) {
  const textColor = light ? 'text-surface/70' : 'text-foreground-muted';
  const sepColor = light ? 'text-surface/40' : 'text-foreground-subtle';
  const linkColor = light ? 'hover:text-surface' : 'hover:text-foreground';

  return (
    <nav aria-label={navAriaLabel} className={className}>
      <ol className="flex items-center gap-2 text-ui-md">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link href={item.href} className={`${textColor} ${linkColor} transition-colors`}>
                  {item.label}
                </Link>
              ) : (
                <span className={textColor} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast && (
                <IconArrow direction="end" size={10} className={sepColor} />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
