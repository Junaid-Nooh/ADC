'use client';

import { useEffect, useState } from 'react';

interface AnchorItem {
  id: string;
  label: string;
}

export default function AffiliateAnchorNav({
  anchors,
  label,
}: {
  anchors: AnchorItem[];
  label: string;
}) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );
    anchors.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [anchors]);

  return (
    <nav className="sticky top-0 z-40 bg-surface border-b border-divider" aria-label={label}>
      <div className="page-x flex items-center overflow-x-auto scrollbar-none">
        <span className="text-ui-sm font-semibold text-foreground-muted uppercase tracking-wider shrink-0 pe-6 py-4 border-e border-divider me-4">
          {label}
        </span>
        {anchors.map(({ id, label: itemLabel }) => (
          <a
            key={id}
            href={`#${id}`}
            className={[
              'shrink-0 px-4 py-4 text-ui-md transition-colors whitespace-nowrap border-b-2',
              activeId === id
                ? 'text-foreground border-brand'
                : 'text-foreground-muted border-transparent hover:text-foreground',
            ].join(' ')}
          >
            {itemLabel}
          </a>
        ))}
      </div>
    </nav>
  );
}
