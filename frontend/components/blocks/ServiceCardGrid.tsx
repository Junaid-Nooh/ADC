'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import SectionHeader from '../SectionHeader';
import Button from '../Button';
import IconArrow from '../IconArrow';
import ServiceCard, { type ServiceCardItem } from '../ServiceCard';
import FilterBar, { deriveFacets, useFacetFilter } from './FilterBar';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface ServiceItem extends ServiceCardItem {
  /** Promote to the larger lead card at the top of the grid. */
  featured?: boolean;
}

interface ServiceCardGridProps {
  header: { eyebrow?: string; title: string };
  /** Localized "All" reset pill. */
  allLabel: string;
  /** Localized facet heading for assistive tech (e.g. "Category"). */
  categoryLabel: string;
  /** Featured card primary action label (e.g. "Apply now"). Required only when an item is `featured`. */
  applyCtaLabel?: string;
  /** Small marker beside the featured category tag (e.g. "Most used"). Required only when an item is `featured`. */
  featuredTag?: string;
  /** sr-only suffix announcing the link opens externally. */
  newTabLabel: string;
  items: ServiceItem[];
  id?: string;
  className?: string;
}

const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' } as const;

/**
 * Icon-led service catalogue with a featured lead and live, in-column category
 * filtering. Abstract services have no honest photograph, so each card is a
 * single consistent icon + category tag + title + description on a surface
 * (lift via `bg-surface shadow-card`, never a hairline edge) — the anti-grey-box
 * treatment. Tiles are one external click target each; the featured service
 * leads in a larger two-column card with an explicit primary action.
 *
 * One filter axis → a single pill row in the content column (no rail, no Apply
 * button), per the editorial-filter rule. Pills derive from the distinct
 * `category` values present, so a locale's labels and facet values stay in lock-
 * step. Token-only, RTL-safe, staggered reveal, reduced-motion guarded.
 */
export default function ServiceCardGrid({
  header,
  allLabel,
  categoryLabel,
  applyCtaLabel,
  featuredTag,
  newTabLabel,
  items,
  id,
  className = '',
}: ServiceCardGridProps) {
  const reduced = useReducedMotion();

  // One facet (`category`); each item carries its single category value.
  const faceted = items.map((item) => ({ ...item, facets: { category: [item.category] } }));
  const facets = deriveFacets(faceted, [{ id: 'category', label: categoryLabel }]);
  const { active, toggle, clear, filtered } = useFacetFilter(faceted);

  const featured = filtered.find((item) => item.featured);
  const rest = filtered.filter((item) => !item.featured);

  return (
    <section id={id} className={`page-x section-y-md ${className}`.trim()}>
      {/* mb-8 (not the standard mb-12): the header sits directly above the filter
          pill row, not content — a tighter gap groups header + filters as one unit;
          the filter row carries mb-12 down to the grid. */}
      <SectionHeader eyebrow={header.eyebrow} title={header.title} className="mb-8" />

      <FilterBar
        facets={facets}
        active={active}
        onToggle={toggle}
        onClear={clear}
        allLabel={allLabel}
        className="mb-12"
      />

      {featured && applyCtaLabel && featuredTag && (
        <motion.div
          initial={reduced ? undefined : 'hidden'}
          whileInView={reduced ? undefined : 'visible'}
          viewport={VIEWPORT}
          variants={reduced ? undefined : { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } }}
          className="mb-6 grid grid-cols-1 overflow-hidden rounded-card bg-surface shadow-card lg:grid-cols-[1.2fr_1fr]"
        >
          {/* Brand visual panel — the page's deliberate accent moment. */}
          <div className="flex items-center justify-center bg-brand p-12 text-surface [&>svg]:h-16 [&>svg]:w-16">
            {featured.icon}
          </div>
          <div className="flex flex-col items-start gap-6 p-8 lg:p-10">
            <p className="text-ui-md text-brand">
              {featured.category} · {featuredTag}
            </p>
            <h3 className="text-display-2 font-medium text-foreground">{featured.title}</h3>
            <p className="text-body-md text-foreground-muted">{featured.body}</p>
            <Button variant="brand" size="sm" href={featured.href} {...EXTERNAL}>
              {applyCtaLabel}
              <IconArrow direction="northeast" size={12} />
              <span className="sr-only">{newTabLabel}</span>
            </Button>
          </div>
        </motion.div>
      )}

      <motion.ul
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={listV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {rest.map((item) => (
          <motion.li key={item.title} variants={reduced ? {} : itemV} className="flex">
            <ServiceCard
              icon={item.icon}
              category={item.category}
              title={item.title}
              body={item.body}
              href={item.href}
              newTabLabel={newTabLabel}
            />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
