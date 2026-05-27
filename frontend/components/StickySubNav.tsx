'use client';

interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface StickySubNavProps {
  items: NavItem[];
}

export default function StickySubNav({ items }: StickySubNavProps) {
  return (
    <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-black/8">
      <div className="page-x flex gap-0 overflow-x-auto">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="text-[13px] text-black/50 hover:text-black px-5 py-4 whitespace-nowrap transition-colors border-b-2 border-transparent hover:border-black/20"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}
