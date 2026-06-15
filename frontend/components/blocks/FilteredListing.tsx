'use client';

import SectionHeader from '../SectionHeader';
import FilterBar, { deriveFacets, useFacetFilter } from './FilterBar';
import FilterRail from './FilterRail';
import EditorialCardGrid from './EditorialCardGrid';
import CoverCardGrid from './CoverCardGrid';
import ResourceList from './ResourceList';
import StoryRowIndex from './StoryRowIndex';
import type { EditorialCardItem } from './EditorialCard';
import type { CoverCardItem } from './CoverCard';
import type { ResourceListItem } from './ResourceList';
import type { StoryRowItem } from './StoryRowIndex';
import type { EditorialCardFields } from '@/lib/editorial-variants';

interface BaseProps {
  header?: { eyebrow?: string; title: string; body?: string };
  /** Facet headings (ordered); options derive from the items at runtime. */
  facetDefs: { id: string; label: string }[];
  /** Localized "All" reset label. */
  allLabel: string;
  /** Shown when the active filter clears every item. */
  emptyText: string;
  className?: string;
}

type CardsProps = BaseProps & {
  layout: 'cards';
  items: EditorialCardItem[];
  fields: EditorialCardFields;
  authorLabel: string;
  readLinkLabel: string;
  gridLayout?: 'two-up' | 'three-up';
};
type RowsProps = BaseProps & { layout: 'rows'; items: StoryRowItem[] };
type CoverProps = BaseProps & {
  layout: 'cover';
  items: CoverCardItem[];
  readLinkLabel: string;
  gridLayout?: 'two-up' | 'three-up';
};
type ResourcesProps = BaseProps & {
  layout: 'resources';
  items: ResourceListItem[];
  downloadLabel: string;
  openLabel: string;
};

type FilteredListingProps = CardsProps | RowsProps | CoverProps | ResourcesProps;

/**
 * The live, in-column listing orchestrator. One section: header, then a `FilterBar`
 * (its facets derived from the items so single-value facets collapse), then the
 * item index rendered by `layout` — filtered live (no Apply button), with an honest
 * empty state when a filter clears the list. Avoids forking one wrapper per page:
 * the four editorial listing layouts (`cards`, `rows`, `cover`, `resources`) all run
 * through here. (The `archive` and `media-grid` layouts have bespoke shells —
 * `ArchiveIndex` and `MediaGallery`.) Token-only, RTL-safe, reduced-motion handled
 * inside the inner blocks.
 */
export default function FilteredListing(props: FilteredListingProps) {
  const items = props.items as { facets?: Record<string, string[]> }[];
  const { active, toggle, clear, filtered } = useFacetFilter(items);
  const facets = deriveFacets(items, props.facetDefs);

  // Remount the index on every filter change so the inner grid's scroll-reveal
  // stagger replays from scratch. Without this, items re-added after the grid's
  // viewport-gated `whileInView` (once: true) already fired stay stuck at opacity 0
  // and occupy layout space — the gaps / empty-grid bug.
  const filterKey = JSON.stringify(active);

  let inner: React.ReactNode;
  if (filtered.length === 0) {
    inner = <p className="py-16 text-body-lg font-light text-foreground-muted">{props.emptyText}</p>;
  } else if (props.layout === 'cards') {
    inner = (
      <EditorialCardGrid
        bare
        items={filtered as EditorialCardItem[]}
        fields={props.fields}
        authorLabel={props.authorLabel}
        readLinkLabel={props.readLinkLabel}
        layout={props.gridLayout}
      />
    );
  } else if (props.layout === 'cover') {
    inner = (
      <CoverCardGrid
        bare
        items={filtered as CoverCardItem[]}
        readLinkLabel={props.readLinkLabel}
        layout={props.gridLayout}
      />
    );
  } else if (props.layout === 'resources') {
    inner = (
      <ResourceList
        items={filtered as ResourceListItem[]}
        downloadLabel={props.downloadLabel}
        openLabel={props.openLabel}
      />
    );
  } else {
    inner = <StoryRowIndex bare items={filtered as StoryRowItem[]} />;
  }

  // Single keyed boundary for all four layouts — remounts the inner grid on filter change.
  const index = <div key={filterKey}>{inner}</div>;

  // Two filter axes → never two stacked pill rows. The primary facet becomes a
  // left rail (FilterRail); the rest stay pill rows in the content column.
  // One axis → a single pill row above the index. (See .claude/rules/filters.md.)
  const [railFacet, ...pillFacets] = facets;
  const useRail = facets.length >= 2;

  return (
    <section className={`page-x section-y-md ${props.className ?? ''}`.trim()}>
      {props.header && <SectionHeader {...props.header} size="xl" className="mb-12" />}

      {useRail ? (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
          <FilterRail
            label={railFacet.label}
            options={railFacet.options}
            selected={active[railFacet.id] ?? []}
            allLabel={props.allLabel}
            onToggle={(value) => toggle(railFacet.id, value)}
            onClear={() => clear(railFacet.id)}
          />
          <div className="flex flex-col gap-10">
            {pillFacets.length > 0 && (
              <FilterBar facets={pillFacets} active={active} onToggle={toggle} onClear={clear} allLabel={props.allLabel} />
            )}
            {index}
          </div>
        </div>
      ) : (
        <>
          {facets.length === 1 && (
            <FilterBar
              facets={facets}
              active={active}
              onToggle={toggle}
              onClear={clear}
              allLabel={props.allLabel}
              className="mb-12"
            />
          )}
          {index}
        </>
      )}
    </section>
  );
}
