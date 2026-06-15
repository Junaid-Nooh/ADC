'use client';

import FilterBar, { deriveFacets, useFacetFilter } from '@/components/blocks/FilterBar';
import Accordion from '@/components/Accordion';

interface FaqItem {
  question: string;
  answer: string;
  facets: { category: string[] };
}

interface Props {
  allLabel: string;
  filterLabel: string;
  items: FaqItem[];
}

export default function FaqsSection({ allLabel, filterLabel, items }: Props) {
  const facets = deriveFacets(items, [{ id: 'category', label: filterLabel }]);
  const { active, toggle, clear, filtered } = useFacetFilter(items);

  return (
    <section className="page-x section-y-md">
      <FilterBar
        facets={facets}
        active={active}
        onToggle={toggle}
        onClear={clear}
        allLabel={allLabel}
        className="mb-12"
      />
      <Accordion items={filtered} />
    </section>
  );
}
