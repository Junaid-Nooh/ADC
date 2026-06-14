/**
 * Single source of truth for ADCCI membership tiers.
 *
 * Holds ONLY non-translatable facts: stable ids, render order, the recommended
 * flag, and the feature matrix (which tier unlocks which capability). All
 * human-readable labels (tier name, description, feature text, group labels) are
 * resolved at render time through next-intl against the `membership.tiers.*`
 * namespace — never stored here, so EN/AR stay translatable.
 *
 * Pricing is intentionally absent: real fees are unconfirmed (TBC). Never add a
 * price number here — see HUMAN-TASKS.md.
 *
 * Consumed by the Overview (`/membership`, presents tiers as a comparison matrix
 * via MembershipComparison) and the Join page (`/membership/join`, selects a tier
 * in the form + live summary; uses only id/name/abbr).
 */

export type MembershipTierId = 'standard' | 'advanced' | 'corporate';

export interface MembershipTier {
  id: MembershipTierId;
  /** Stable display order (matrix columns + form <Select> options). */
  order: number;
  /** The highlighted middle tier. Exactly one tier should set this. */
  recommended: boolean;
  /** Locale-neutral monogram for the summary badge (not derived from copy). */
  abbr: string;
  /** Pricing is unknown by design. Never replace with a number. */
  priceTBC: true;
}

export const MEMBERSHIP_TIERS: readonly MembershipTier[] = [
  { id: 'standard', order: 0, recommended: false, abbr: 'STD', priceTBC: true },
  { id: 'advanced', order: 1, recommended: true, abbr: 'ADV', priceTBC: true },
  { id: 'corporate', order: 2, recommended: false, abbr: 'COR', priceTBC: true },
] as const;

/**
 * Thematic capability groups, each mapping to the tier that unlocks it. Used as
 * section labels in the comparison matrix.
 */
export type FeatureGroup = 'foundation' | 'engagement' | 'enterprise';

export interface MembershipFeature {
  /** i18n leaf key → resolved as t(`tiers.features.${key}`). */
  key: string;
  /** Lowest tier that includes this feature; membership is cumulative upward. */
  from: MembershipTierId;
  group: FeatureGroup;
}

/**
 * Flat union of every distinct benefit, in display order. Inclusion is cumulative
 * — a feature `from: 'advanced'` is included in Advanced and Corporate. This is
 * the matrix the comparison table renders rows from.
 */
export const MEMBERSHIP_FEATURES: readonly MembershipFeature[] = [
  // Core membership — included from Standard up
  { key: 'certificate', from: 'standard', group: 'foundation' },
  { key: 'events', from: 'standard', group: 'foundation' },
  { key: 'reports', from: 'standard', group: 'foundation' },
  { key: 'directory', from: 'standard', group: 'foundation' },
  // Growth & engagement — from Advanced up
  { key: 'priorityEvents', from: 'advanced', group: 'engagement' },
  { key: 'matchmaking', from: 'advanced', group: 'engagement' },
  { key: 'toolkits', from: 'advanced', group: 'engagement' },
  { key: 'accountManager', from: 'advanced', group: 'engagement' },
  // Enterprise & influence — Corporate only
  { key: 'boardRoundtables', from: 'corporate', group: 'enterprise' },
  { key: 'customResearch', from: 'corporate', group: 'enterprise' },
  { key: 'speaking', from: 'corporate', group: 'enterprise' },
  { key: 'multiEntity', from: 'corporate', group: 'enterprise' },
  { key: 'advisory', from: 'corporate', group: 'enterprise' },
] as const;

/** Ordered list of group keys, in display order. */
export const FEATURE_GROUPS: readonly FeatureGroup[] = ['foundation', 'engagement', 'enterprise'] as const;

const TIER_ORDER: Record<MembershipTierId, number> = { standard: 0, advanced: 1, corporate: 2 };

/** True when `tierId` includes `feature` (cumulative: tier order ≥ feature's unlock tier). */
export function tierIncludesFeature(tierId: MembershipTierId, feature: MembershipFeature): boolean {
  return TIER_ORDER[tierId] >= TIER_ORDER[feature.from];
}

export const DEFAULT_TIER_ID: MembershipTierId = 'advanced';

/** Narrows a raw query-param value (string | string[] | undefined) to a tier id. */
export function isMembershipTierId(value: string | string[] | null | undefined): value is MembershipTierId {
  return value === 'standard' || value === 'advanced' || value === 'corporate';
}

const DEFAULT_TIER = MEMBERSHIP_TIERS.find((tier) => tier.id === DEFAULT_TIER_ID) ?? MEMBERSHIP_TIERS[0];

/** Resolves a tier by id, falling back to the default tier. */
export function getMembershipTier(id: MembershipTierId): MembershipTier {
  return MEMBERSHIP_TIERS.find((tier) => tier.id === id) ?? DEFAULT_TIER;
}
