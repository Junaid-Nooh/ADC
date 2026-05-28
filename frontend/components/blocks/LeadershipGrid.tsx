'use client';

import { useState } from 'react';
import PersonCard from '../PersonCard';
import SectionHeader from '../SectionHeader';
import Grid from '../primitives/Grid';

interface Person {
  id: string;
  name: string;
  role: string;
  bio?: string;
  href?: string;
}

interface Group {
  id: string;
  label: string;
  people: Person[];
}

interface LeadershipGridProps {
  header?: { eyebrow?: string; title: string; body?: string };
  groups: Group[]; // multiple → renders tabs; single → just the grid
  ctaLabel?: string;
}

export default function LeadershipGrid({
  header,
  groups,
  ctaLabel = 'View profile',
}: LeadershipGridProps) {
  const [active, setActive] = useState(groups[0]?.id);
  const current = groups.find((g) => g.id === active) ?? groups[0];

  return (
    <section className="page-x section-y-md">
      {header && (
        <div className="mb-10">
          <SectionHeader {...header} />
        </div>
      )}
      {groups.length > 1 && (
        <div role="tablist" className="flex flex-wrap gap-2 mb-8">
          {groups.map((g) => {
            const isActive = g.id === active;
            return (
              <button
                key={g.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(g.id)}
                className={`text-body-sm px-4 py-1.5 rounded-pill border transition-colors ${
                  isActive
                    ? 'bg-foreground text-surface border-foreground'
                    : 'border-divider text-foreground-muted hover:border-foreground'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      )}
      <Grid cols={1} mdCols={2} lgCols={3} gap={8}>
        {current?.people.map((person) => (
          <PersonCard
            key={person.id}
            name={person.name}
            role={person.role}
            bio={person.bio}
            href={person.href}
            ctaLabel={ctaLabel}
          />
        ))}
      </Grid>
    </section>
  );
}
