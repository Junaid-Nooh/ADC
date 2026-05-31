'use client';

import { useState } from 'react';
import ImagePlaceholder from '../ImagePlaceholder';

interface Statement {
  title: string;
  body: string;
}

interface VisionMissionPanelProps {
  vision: Statement;
  mission: Statement;
  visionLabel: string;
  missionLabel: string;
  imageLabel?: string;
}

export default function VisionMissionPanel({
  vision,
  mission,
  visionLabel,
  missionLabel,
  imageLabel = 'Vision & Mission',
}: VisionMissionPanelProps) {
  const [active, setActive] = useState<'vision' | 'mission'>('vision');
  const current = active === 'vision' ? vision : mission;

  return (
    <section className="relative section-y-lg overflow-hidden">
      <div className="absolute inset-0">
        <ImagePlaceholder className="h-full w-full" label={imageLabel} />
      </div>
      <div className="absolute inset-0 bg-scrim-40 pointer-events-none" />
      <div className="relative page-x grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7 bg-glass-72 backdrop-blur-section rounded-card p-10">
          <div role="tablist" className="flex gap-8 mb-6 border-b border-divider">
            {(['vision', 'mission'] as const).map((id) => {
              const isActive = id === active;
              const label = id === 'vision' ? visionLabel : missionLabel;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(id)}
                  className={`pb-4 text-display-3 transition-colors border-b-2 ${
                    isActive
                      ? 'text-foreground border-brand'
                      : 'text-foreground-subtle border-transparent hover:text-foreground'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <h3 className="text-display-2 mb-4 text-foreground">{current.title}</h3>
          <p className="text-body-lg font-light text-foreground-muted">{current.body}</p>
        </div>
      </div>
    </section>
  );
}
