/**
 * Editorial template-family variant model.
 *
 * The "What's On" surface (news, events, publications, reports, resources,
 * gallery) is three SHAPES — listing, detail, hub — that vary by CONTENT TYPE,
 * not a page per type. This module is the single source of truth for that
 * variation: per content type it declares the i18n namespace, which card
 * metadata renders, the default sort, the taxonomy/filter facets (now consumed
 * by the live in-column `FilterBar`), the listing layout, and which content
 * modules a page composes.
 *
 * Pure data — NO JSX, NO React imports — so server components can import it.
 * Variation is config + slots; pages stay thin. See PATTERN-LEDGER.md
 * ("Editorial template family") for the page → shape → variant matrix.
 */

export type EditorialContentType =
  | 'news'
  | 'events'
  | 'publications'
  | 'reports'
  | 'resources'
  | 'gallery';

/** Which metadata fields the editorial card renders, and in what role. */
export interface EditorialCardFields {
  /** Big date kicker above the title. */
  date: boolean;
  /** "by {author}" attribution line. */
  author: boolean;
  /** Type/category → chip overlaid on the image. */
  type: boolean;
  /** Place line (events). */
  location: boolean;
  /** Short excerpt / standfirst. */
  excerpt: boolean;
  /** "4 min read" foot meta. */
  readingTime: boolean;
  /** "{n} pages" foot meta — the cover variant (publications, reports). */
  pageCount?: boolean;
}

/**
 * How a listing renders its item index. Decides which inner block the live
 * `FilteredListing` orchestrator mounts; `archive` is the year-spine shell
 * (`ArchiveIndex`), composed directly by the page rather than `FilteredListing`.
 */
export type EditorialListingLayout =
  | 'cards' // EditorialCardGrid — broadsheet cards
  | 'rows' // StoryRowIndex — article rows
  | 'cover' // CoverCardGrid — portrait covers (publications, reports)
  | 'resources' // ResourceList — light document/link rows
  | 'archive' // ArchiveIndex — year spine + type pills (past events)
  | 'media-grid'; // MediaGallery — photo masonry + lightbox (gallery)

/** Default ordering. Sort UI deferred — this records the intended order. */
export type EditorialSort = 'date-desc' | 'date-asc' | 'alpha' | 'manual';

/**
 * A filter facet. `labelKey` resolves the facet's heading against the variant's
 * namespace. `options` records the intended taxonomy; at runtime the live
 * `FilterBar` derives the actual pills from the localized facet values present
 * on the items (so a facet that resolves to a single value collapses, and no
 * option is shown that has no content behind it).
 */
export interface EditorialTaxonomy {
  id: string;
  labelKey: string;
  options: string[];
}

/**
 * A content module a page composes after (or instead of) the card grid.
 * Identified by a stable slot name; the page maps the name → the real block
 * (each module needs its own props), keeping this file JSX-free.
 */
export type EditorialModuleSlot =
  | 'statsBar'
  | 'newsletter'
  | 'sectorReports'
  | 'hubOfferings'
  | 'mediaGallery'
  | 'requestForm'
  | 'editorialIndex';

export interface EditorialVariant {
  type: EditorialContentType;
  /** next-intl namespace (1:1 with the page). */
  namespace: EditorialContentType;
  /** i18n key (in-namespace) for the per-type default badge. */
  badgeKey?: string;
  /** Whether a LeadStory opens the page. */
  lead: boolean;
  /** Which card metadata renders. */
  fields: EditorialCardFields;
  /** Default ordering (sort UI deferred). */
  defaultSort: EditorialSort;
  /** Taxonomy / categories — DATA today, filter UI later. */
  taxonomy: EditorialTaxonomy[];
  /**
   * Whether the canonical EditorialCardGrid is the primary listing surface.
   * `false` for variants whose hero module replaces the grid (reports, gallery).
   */
  usesCardGrid: boolean;
  /** Content modules composed alongside / instead of the grid, in render order. */
  modules: EditorialModuleSlot[];
  /** Card-grid density. Two-up large cards is canonical. */
  gridLayout: 'two-up' | 'three-up';
  /** How the item index renders (drives the live `FilteredListing` orchestrator). */
  listingLayout: EditorialListingLayout;
  /** Surface a register action on each card/row (upcoming events). */
  register?: boolean;
}

export type EditorialVariantMap = Record<EditorialContentType, EditorialVariant>;

export const EDITORIAL_VARIANTS: EditorialVariantMap = {
  news: {
    type: 'news',
    namespace: 'news',
    badgeKey: 'featured.badge',
    lead: true,
    fields: { date: true, author: true, type: true, location: false, excerpt: true, readingTime: true },
    defaultSort: 'date-desc',
    taxonomy: [
      { id: 'type', labelKey: 'filters.typeLabel', options: ['press-release', 'insights', 'news', 'member-story'] },
      { id: 'year', labelKey: 'filters.yearLabel', options: ['2025', '2024', '2023'] },
    ],
    usesCardGrid: true,
    modules: [],
    gridLayout: 'two-up',
    listingLayout: 'rows',
  },

  events: {
    type: 'events',
    namespace: 'events',
    badgeKey: 'featured.badge',
    lead: true,
    fields: { date: true, author: false, type: true, location: true, excerpt: false, readingTime: false },
    defaultSort: 'date-asc',
    taxonomy: [
      { id: 'status', labelKey: 'filters.statusLabel', options: ['upcoming', 'past'] },
      { id: 'format', labelKey: 'filters.formatLabel', options: ['conference', 'workshop', 'trade-mission', 'networking'] },
    ],
    // Landing migrates to HubPageTemplate (Upcoming / Past / By the numbers).
    usesCardGrid: true,
    modules: ['editorialIndex'],
    gridLayout: 'two-up',
    // Upcoming = cards with a register action; the past archive uses the
    // `archive` layout (year spine) composed directly by its page.
    listingLayout: 'cards',
    register: true,
  },

  publications: {
    type: 'publications',
    namespace: 'publications',
    badgeKey: 'featured.badge',
    lead: true,
    fields: { date: true, author: false, type: true, location: false, excerpt: true, readingTime: false, pageCount: true },
    defaultSort: 'date-desc',
    taxonomy: [
      { id: 'type', labelKey: 'filters.typeLabel', options: ['economic-bulletin', 'research-paper', 'policy-brief'] },
      { id: 'sector', labelKey: 'filters.sectorLabel', options: ['trade', 'economy', 'policy'] },
    ],
    usesCardGrid: true,
    modules: ['newsletter'],
    gridLayout: 'three-up',
    listingLayout: 'cover',
  },

  reports: {
    type: 'reports',
    namespace: 'reports',
    lead: false,
    fields: { date: true, author: false, type: true, location: false, excerpt: true, readingTime: false, pageCount: true },
    defaultSort: 'date-desc',
    taxonomy: [
      { id: 'type', labelKey: 'filters.typeLabel', options: ['annual', 'trade-investment', 'survey'] },
      { id: 'year', labelKey: 'filters.yearLabel', options: ['2025', '2024'] },
    ],
    // A featured report + a cover grid (the confirmed shape); a "by the numbers"
    // StatsBar frames the intro.
    usesCardGrid: true,
    modules: ['statsBar'],
    gridLayout: 'three-up',
    listingLayout: 'cover',
  },

  resources: {
    type: 'resources',
    namespace: 'resources',
    lead: false,
    fields: { date: false, author: false, type: true, location: false, excerpt: true, readingTime: false },
    defaultSort: 'manual',
    taxonomy: [
      { id: 'kind', labelKey: 'filters.kindLabel', options: ['report', 'publication', 'guide'] },
    ],
    // HubOfferings frames the three resource types, then the light document/link rows.
    usesCardGrid: false,
    modules: ['hubOfferings'],
    gridLayout: 'three-up',
    listingLayout: 'resources',
  },

  gallery: {
    type: 'gallery',
    namespace: 'gallery',
    lead: false,
    fields: { date: true, author: false, type: false, location: false, excerpt: false, readingTime: false },
    defaultSort: 'manual',
    taxonomy: [
      { id: 'event', labelKey: 'filters.eventLabel', options: ['conferences', 'workshops', 'networking', 'trade-missions', 'milestones'] },
    ],
    // A photo wall — MediaGallery (lightbox) replaces the card grid entirely.
    usesCardGrid: false,
    modules: ['mediaGallery', 'requestForm'],
    gridLayout: 'three-up',
    listingLayout: 'media-grid',
  },
};

export const getEditorialVariant = (type: EditorialContentType): EditorialVariant =>
  EDITORIAL_VARIANTS[type];

/**
 * Detail-page variant descriptor — the same `DetailPageTemplate` + `ArticleBody`
 * vary by config rather than per-type branching.
 */
export interface EditorialDetailVariant {
  type: EditorialContentType;
  /** Render the EventDetailMeta rail beside the body (events only). */
  metaRail: 'event' | 'none';
  /** Show the share row in ArticleBody. */
  share: boolean;
  /** Where related items come from (same namespace key prefix), or none. */
  relatedSource: 'news' | 'events' | 'none';
}

export const EDITORIAL_DETAILS: Record<EditorialContentType, EditorialDetailVariant> = {
  news: { type: 'news', metaRail: 'none', share: true, relatedSource: 'news' },
  events: { type: 'events', metaRail: 'event', share: true, relatedSource: 'events' },
  publications: { type: 'publications', metaRail: 'none', share: true, relatedSource: 'none' },
  reports: { type: 'reports', metaRail: 'none', share: false, relatedSource: 'none' },
  resources: { type: 'resources', metaRail: 'none', share: false, relatedSource: 'none' },
  gallery: { type: 'gallery', metaRail: 'none', share: false, relatedSource: 'none' },
};

export const getEditorialDetail = (type: EditorialContentType): EditorialDetailVariant =>
  EDITORIAL_DETAILS[type];
