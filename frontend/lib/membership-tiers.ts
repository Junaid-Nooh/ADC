/**
 * Single source of truth for ADCCI membership tiers.
 *
 * Holds ONLY non-translatable facts: stable ids, render order, the recommended
 * flag, and i18n leaf keys for the feature list. All human-readable labels
 * (name, description, feature text) are resolved at render time through
 * next-intl against the `membership.tiers.<id>.*` namespace — never stored here,
 * so EN/AR stay translatable.
 *
 * Pricing is intentionally absent: real fees are unconfirmed (TBC). Never add a
 * price number here — see HUMAN-TASKS.md.
 *
 * Consumed by both the Overview (`/membership`, presents tiers via TierCard) and
 * the Join page (`/membership/join`, selects a tier in the form + live summary).
 */

export type MembershipTierId = 'standard' | 'advanced' | 'corporate';

export interface MembershipTier {
  id: MembershipTierId;
  /** Stable display order (cards + form <Select> options). */
  order: number;
  /** The highlighted middle tier. Exactly one tier should set this. */
  recommended: boolean;
  /** Locale-neutral monogram for the summary badge (not derived from copy). */
  abbr: string;
  /** Pricing is unknown by design. Never replace with a number. */
  priceTBC: true;
  /** i18n leaf keys → resolved as t(`tiers.${id}.features.${key}`). */
  featureKeys: readonly string[];
}

export const MEMBERSHIP_TIERS: readonly MembershipTier[] = [
  { id: 'standard', order: 0, recommended: false, abbr: 'STD', priceTBC: true, featureKeys: ['f0', 'f1', 'f2', 'f3'] },
  { id: 'advanced', order: 1, recommended: true, abbr: 'ADV', priceTBC: true, featureKeys: ['f0', 'f1', 'f2', 'f3', 'f4'] },
  { id: 'corporate', order: 2, recommended: false, abbr: 'COR', priceTBC: true, featureKeys: ['f0', 'f1', 'f2', 'f3', 'f4', 'f5'] },
] as const;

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
