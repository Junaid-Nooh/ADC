'use client';

import { useId, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import TextLink from '@/components/TextLink';
import Grid from '@/components/primitives/Grid';
import { transitions, spring } from '@/lib/motion';

export interface Person {
  id: string;
  /** Absent ⇒ pending card: neutral silhouette + role only. Never fabricate a name. */
  name?: string;
  role: string;
  bio?: string;
  href?: string;
  imageSrc?: string;
}

export interface PeopleGroup {
  id: string;
  label: string;
  people: Person[];
  /** Quiet line rendered under the grid, e.g. "Further appointments to be announced." */
  note?: string;
}

export interface PeopleGridProps {
  /** Title is optional so a section can lead with body copy alone (no duplicate heading). */
  header?: { eyebrow?: string; title?: string; body?: string };
  groups: PeopleGroup[];
  /** Profile-link label. Required so it always arrives translated (no hardcoded fallback). */
  ctaLabel: string;
  /** 'stacked' (default) renders each group in sequence. 'tabbed' shows one group at a time. */
  variant?: 'stacked' | 'tabbed';
  /** Suffix for pending (nameless) cards. Required so it always arrives translated. */
  pendingLabel: string;
  /** Accessible name for the section + tablist. Falls back to the header title/eyebrow. */
  ariaLabel?: string;
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};

/**
 * Editorial placeholder for a confirmed role whose appointee isn't named yet.
 * A faint monogram of the role on a tinted panel — reads as "photo to come",
 * not a wall of identical grey silhouettes. Far better than a person glyph for
 * a roster that is filling in over time.
 */
function PendingPortrait({ role }: { role: string }) {
  return (
    <span
      aria-hidden="true"
      className="text-display-0 font-light text-foreground-subtle/40 select-none"
    >
      {role.charAt(0)}
    </span>
  );
}

function PersonGridCard({
  person,
  ctaLabel,
  pendingLabel,
  reduced,
}: {
  person: Person;
  ctaLabel: string;
  pendingLabel: string;
  reduced: boolean;
}) {
  const { name, role, bio, href, imageSrc } = person;
  const pending = !name;

  return (
    <motion.article
      variants={reduced ? undefined : itemV}
      whileHover={reduced ? undefined : { y: -4 }}
      transition={transitions.base}
      aria-label={pending ? `${role} — ${pendingLabel}` : undefined}
    >
      <div className="aspect-portrait rounded-card overflow-hidden mb-4 relative bg-scrim-5 flex items-center justify-center">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={name ?? role}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : pending ? (
          <PendingPortrait role={role} />
        ) : (
          <ImagePlaceholder className="h-full w-full" label={name} />
        )}
      </div>
      {name && <h3 className="text-display-3 text-foreground mb-1">{name}</h3>}
      <p className="text-body-lg font-light text-foreground-muted">{role}</p>
      {bio && <p className="text-body-md font-light text-foreground-muted mt-2">{bio}</p>}
      {!pending && href && (
        <div className="mt-3">
          <TextLink href={href} direction="end" size="sm">
            {ctaLabel}
          </TextLink>
        </div>
      )}
    </motion.article>
  );
}

function GroupCards({
  group,
  ctaLabel,
  pendingLabel,
  reduced,
  /** tabbed panels animate on mount; stacked groups animate on scroll-into-view */
  mode,
}: {
  group: PeopleGroup;
  ctaLabel: string;
  pendingLabel: string;
  reduced: boolean;
  mode: 'scroll' | 'mount';
}) {
  const motionProps =
    mode === 'mount'
      ? { initial: 'hidden' as const, animate: 'visible' as const }
      : {
          initial: 'hidden' as const,
          whileInView: 'visible' as const,
          viewport: VIEWPORT,
        };

  return (
    <>
      <motion.div variants={reduced ? undefined : listV} {...motionProps}>
        <Grid cols={1} mdCols={2} lgCols={3} gap={8}>
          {group.people.map((person) => (
            <PersonGridCard
              key={person.id}
              person={person}
              ctaLabel={ctaLabel}
              pendingLabel={pendingLabel}
              reduced={reduced}
            />
          ))}
        </Grid>
      </motion.div>
      {group.note && (
        <p className="text-body-md font-light text-foreground-muted mt-8">{group.note}</p>
      )}
    </>
  );
}

export default function PeopleGrid({
  header,
  groups,
  ctaLabel,
  variant = 'stacked',
  pendingLabel,
  ariaLabel,
}: PeopleGridProps) {
  const reduced = useReducedMotion() ?? false;
  const tablistId = useId();
  const sectionLabel = ariaLabel ?? header?.title ?? header?.eyebrow;
  const [activeId, setActiveId] = useState(groups[0]?.id);
  const activeIndex = Math.max(0, groups.findIndex((g) => g.id === activeId));
  const activeGroup = groups[activeIndex] ?? groups[0];
  // ARIA tabs: focus must follow selection on arrow-key navigation.
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const isTabbed = variant === 'tabbed' && groups.length > 1;

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const nextId = groups[(activeIndex + dir + groups.length) % groups.length].id;
    setActiveId(nextId);
    tabRefs.current[nextId]?.focus();
  };

  return (
    <section className="page-x section-y-md" aria-label={sectionLabel}>
      {header && (
        <SectionHeader
          eyebrow={header.eyebrow}
          title={header.title}
          body={header.body}
          className="mb-12"
        />
      )}

      {isTabbed ? (
        <>
          {/* Tab row */}
          <div
            role="tablist"
            aria-label={sectionLabel}
            onKeyDown={onTabKeyDown}
            className="flex gap-8 border-b border-divider mb-12"
          >
            {groups.map((group) => {
              const selected = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  ref={(el) => {
                    tabRefs.current[group.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${tablistId}-tab-${group.id}`}
                  aria-selected={selected}
                  aria-controls={`${tablistId}-panel-${group.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(group.id)}
                  className={`relative pb-4 text-heading-1 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm ${
                    selected ? 'text-foreground' : 'text-foreground-muted hover:text-foreground'
                  }`}
                >
                  {group.label}
                  {selected && (
                    <motion.span
                      layoutId={`${tablistId}-indicator`}
                      transition={reduced ? { duration: 0 } : spring}
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-brand"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGroup.id}
              id={`${tablistId}-panel-${activeGroup.id}`}
              role="tabpanel"
              aria-labelledby={`${tablistId}-tab-${activeGroup.id}`}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: reduced ? { duration: 0 } : transitions.modal }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, transition: transitions.exit }}
            >
              <GroupCards
                group={activeGroup}
                ctaLabel={ctaLabel}
                pendingLabel={pendingLabel}
                reduced={reduced}
                mode="mount"
              />
            </motion.div>
          </AnimatePresence>
        </>
      ) : (
        <div className="flex flex-col gap-16">
          {groups.map((group) => (
            <div key={group.id}>
              {groups.length > 1 && (
                <h3 className="text-heading-1 font-medium text-foreground mb-8">{group.label}</h3>
              )}
              <GroupCards
                group={group}
                ctaLabel={ctaLabel}
                pendingLabel={pendingLabel}
                reduced={reduced}
                mode="scroll"
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
