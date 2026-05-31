'use client';

import { useState, type ReactNode } from 'react';

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

type Layout = 'horizontal' | 'sidebar';
type Tone = 'light' | 'dark';

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  layout?: Layout;
  tone?: Tone;
  className?: string;
}

const TONE_LIGHT = {
  active: 'text-foreground border-brand',
  inactive: 'text-foreground-subtle border-transparent hover:text-foreground',
};
const TONE_DARK = {
  active: 'text-surface border-brand',
  inactive: 'text-surface/40 border-transparent hover:text-surface',
};

export default function Tabs({
  tabs,
  defaultTab,
  layout = 'horizontal',
  tone = 'light',
  className = '',
}: TabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
  const palette = tone === 'dark' ? TONE_DARK : TONE_LIGHT;

  const buttons = tabs.map((tab) => {
    const isActive = tab.id === active;
    const baseBorder = layout === 'sidebar' ? 'border-s-2 ps-4' : 'border-b-2 pb-3';
    return (
      <button
        key={tab.id}
        role="tab"
        aria-selected={isActive}
        aria-controls={`panel-${tab.id}`}
        id={`tab-${tab.id}`}
        onClick={() => setActive(tab.id)}
        className={`${baseBorder} text-start text-display-3 font-medium transition-colors ${isActive ? palette.active : palette.inactive}`}
      >
        {tab.label}
      </button>
    );
  });

  const activeTab = tabs.find((t) => t.id === active);

  if (layout === 'sidebar') {
    return (
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 ${className}`.trim()}>
        <div role="tablist" aria-orientation="vertical" className="lg:col-span-4 flex flex-col gap-6">
          {buttons}
        </div>
        <div
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          className="lg:col-span-8"
        >
          {activeTab?.content}
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div role="tablist" className="flex flex-wrap gap-6 border-b border-divider mb-8">
        {buttons}
      </div>
      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`}>
        {activeTab?.content}
      </div>
    </div>
  );
}
