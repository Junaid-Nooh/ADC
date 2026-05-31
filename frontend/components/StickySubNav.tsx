'use client';

interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface StickySubNavProps {
  items: NavItem[];
  activeId?: string;
}

export default function StickySubNav({ items, activeId }: StickySubNavProps) {
  return (
    <div className="sticky top-0 z-40 bg-surface/90 backdrop-blur-section border-b border-divider">
      <div className="page-x flex gap-0 overflow-x-auto scrollbar-none">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`text-body-sm px-5 py-4 whitespace-nowrap transition-colors border-b-2 ${
                isActive
                  ? 'text-foreground border-brand'
                  : 'text-foreground-muted hover:text-foreground border-transparent hover:border-divider'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
