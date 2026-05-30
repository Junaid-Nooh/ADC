'use client';

import { useState } from 'react';
import PersonCard from '../PersonCard';
import Grid from '../primitives/Grid';
import Stack from '../primitives/Stack';

interface Person {
  id: string;
  name: string;
  role: string;
  bio?: string;
  href?: string;
  imageSrc?: string;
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
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12">
        {header && <h2 className="text-display-1 self-start">{header.title}</h2>}
        <Stack gap={24}>
          {header?.body && (
            <p className="text-body-lg font-light text-foreground-muted">{header.body}</p>
          )}
          <div>
            {groups.length === 1 && header?.eyebrow ? (
              <Stack direction="row" align="center" gap={6} className="mb-12">
                <span className="text-heading-1 font-medium text-foreground whitespace-nowrap">
                  {header.eyebrow}
                </span>
                <div className="flex-1 h-px bg-divider" />
              </Stack>
            ) : groups.length > 1 ? (
              <div role="tablist" aria-orientation="horizontal" className="flex flex-wrap gap-2 mb-8">
                {groups.map((g) => {
                  const isActive = g.id === active;
                  return (
                    <button
                      key={g.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActive(g.id)}
                      className={`text-body-sm px-4 py-1.5 rounded-pill border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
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
            ) : null}
            <Grid cols={1} mdCols={2} lgCols={3} gap={8}>
              {current?.people.map((person) => (
                <PersonCard
                  key={person.id}
                  name={person.name}
                  role={person.role}
                  href={person.href}
                  ctaLabel={ctaLabel}
                  imageSrc={person.imageSrc}
                />
              ))}
            </Grid>
          </div>
        </Stack>
      </div>
    </section>
  );
}
