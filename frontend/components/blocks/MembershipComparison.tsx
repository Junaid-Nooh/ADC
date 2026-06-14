'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import SectionHeader from '@/components/SectionHeader';
import { transitions } from '@/lib/motion';
import type { MembershipTierId } from '@/lib/membership-tiers';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const itemV = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface ComparisonTier {
  id: MembershipTierId;
  /** Short label above the name, e.g. "Standard". */
  tagline: string;
  /** Full tier name, e.g. "Standard Membership". */
  name: string;
  description: string;
  recommended: boolean;
  /** Already-translated CTA label (plain text, no arrows). */
  ctaLabel: string;
  ctaHref: string;
}

export interface ComparisonFeature {
  /** Already-translated feature label. */
  label: string;
  /** Which tiers include this feature. */
  included: Record<MembershipTierId, boolean>;
}

export interface ComparisonGroup {
  /** Already-translated group label. */
  label: string;
  features: ComparisonFeature[];
}

interface MembershipComparisonProps {
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  recommendedLabel: string;
  /** Screen-reader text for an included / excluded cell. */
  includedAria: string;
  notIncludedAria: string;
  /** Screen-reader caption for the comparison table. */
  caption: string;
  tiers: ComparisonTier[];
  groups: ComparisonGroup[];
}

function Tick() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="inline-block text-brand">
      <path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Muted rule for an excluded cell — quieter than a red ✗. */
function Dash() {
  return <span aria-hidden="true" className="inline-block h-px w-3 bg-foreground-subtle/50" />;
}

/**
 * Membership tier comparison — an editorial matrix (feature rows × tier columns)
 * replacing the old 3-up card grid. The recommended tier reads through a quiet
 * brand-tinted column + badge, not a heavy bordered box; the section states
 * pricing once via its header body. Desktop renders a semantic <table>; mobile
 * collapses to stacked per-tier panels (a 3-column matrix can't fit narrow
 * screens). Token-only, RTL-safe, scroll-revealed, reduced-motion guarded.
 */
export default function MembershipComparison({
  id,
  eyebrow,
  title,
  body,
  recommendedLabel,
  includedAria,
  notIncludedAria,
  caption,
  tiers,
  groups,
}: MembershipComparisonProps) {
  const reduced = useReducedMotion();
  const flatFeatures = groups.flatMap((g) => g.features);

  return (
    <section id={id} className="page-x section-y-md">
      <SectionHeader eyebrow={eyebrow} title={title} body={body} className="mb-12" />

      {/* Desktop — semantic comparison table */}
      <motion.div
        className="hidden md:block"
        initial={reduced ? undefined : 'hidden'}
        whileInView={reduced ? undefined : 'visible'}
        viewport={VIEWPORT}
        variants={reduced ? undefined : itemV}
      >
        <table className="w-full border-separate border-spacing-0">
          <caption className="sr-only">{caption}</caption>
          <colgroup>
            <col className="w-2/5" />
            {tiers.map((tier) => (
              <col key={tier.id} className={tier.recommended ? 'bg-brand/5' : ''} />
            ))}
          </colgroup>

          <thead>
            <tr className="align-bottom">
              <td />
              {tiers.map((tier) => (
                <th key={tier.id} scope="col" className="px-6 pt-2 pb-6 text-center font-normal">
                  <span className="flex min-h-7 items-center justify-center">
                    {tier.recommended && <Badge variant="brand">{recommendedLabel}</Badge>}
                  </span>
                  <span className={`mt-3 block text-ui-md ${tier.recommended ? 'text-brand' : 'text-foreground-subtle'}`}>
                    {tier.tagline}
                  </span>
                  <span className="mt-1 block text-display-3 font-medium text-foreground">{tier.name}</span>
                </th>
              ))}
            </tr>
          </thead>

          {groups.map((group) => (
            <tbody key={group.label}>
              <tr>
                <th
                  scope="colgroup"
                  colSpan={tiers.length + 1}
                  className="pt-10 pb-3 text-start text-ui-md font-normal text-foreground-subtle"
                >
                  {group.label}
                </th>
              </tr>
              {group.features.map((feature) => (
                <tr key={feature.label}>
                  <th
                    scope="row"
                    className="border-b border-divider py-4 pe-6 text-start text-body-sm font-normal text-foreground-muted"
                  >
                    {feature.label}
                  </th>
                  {tiers.map((tier) => (
                    <td key={tier.id} className="border-b border-divider px-6 py-4 text-center align-middle">
                      {feature.included[tier.id] ? <Tick /> : <Dash />}
                      <span className="sr-only">{feature.included[tier.id] ? includedAria : notIncludedAria}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}

          <tfoot>
            <tr className="align-top">
              <td />
              {tiers.map((tier) => (
                <td key={tier.id} className="px-6 pt-8 text-center">
                  {tier.recommended ? (
                    <Button variant="brand" size="md" href={tier.ctaHref} className="w-full">
                      {tier.ctaLabel}
                    </Button>
                  ) : (
                    <TextLink href={tier.ctaHref} direction="end" size="sm">
                      {tier.ctaLabel}
                    </TextLink>
                  )}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </motion.div>

      {/* Mobile — stacked per-tier panels */}
      <motion.div
        className="flex flex-col gap-6 md:hidden"
        variants={reduced ? undefined : listV}
        initial={reduced ? undefined : 'hidden'}
        whileInView={reduced ? undefined : 'visible'}
        viewport={VIEWPORT}
      >
        {tiers.map((tier) => (
          <motion.div
            key={tier.id}
            variants={reduced ? undefined : itemV}
            className={`relative flex flex-col rounded-card p-8 ${
              tier.recommended ? 'bg-surface-raised border border-brand shadow-card-hover' : 'bg-surface shadow-card'
            }`}
          >
            {tier.recommended && (
              <span className="absolute -top-3 start-8">
                <Badge variant="brand">{recommendedLabel}</Badge>
              </span>
            )}
            <p className={`text-ui-md ${tier.recommended ? 'text-brand' : 'text-foreground-subtle'} mb-2`}>{tier.tagline}</p>
            <h3 className="text-display-3 font-medium text-foreground mb-3">{tier.name}</h3>
            <p className="text-body-sm text-foreground-muted mb-6">{tier.description}</p>

            <ul className="flex flex-col gap-3 mb-8">
              {flatFeatures
                .filter((feature) => feature.included[tier.id])
                .map((feature) => (
                  <li key={feature.label} className="flex items-start gap-3 text-body-sm text-foreground-muted">
                    <span className="mt-0.5 shrink-0">
                      <Tick />
                    </span>
                    <span>{feature.label}</span>
                  </li>
                ))}
            </ul>

            <div className="mt-auto">
              {tier.recommended ? (
                <Button variant="brand" size="md" href={tier.ctaHref} className="w-full">
                  {tier.ctaLabel}
                </Button>
              ) : (
                <TextLink href={tier.ctaHref} direction="end" size="sm">
                  {tier.ctaLabel}
                </TextLink>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
