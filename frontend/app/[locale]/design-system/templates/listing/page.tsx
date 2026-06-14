import { ListingPageTemplate } from '@/components/templates';
import { IllustrativeNotice, OpportunityListing } from '@/components/blocks';

export default function ListingTemplateDemo() {
  return (
    <ListingPageTemplate
      hero={{
        title: 'Open opportunities sourced through the Chamber’s global network',
        imageSrc: '/images/arbitratead-bg.png',
        imageLabel: 'Listing hero',
      }}
    >
      <IllustrativeNotice ariaLabel="Illustrative sample notice">
        The items below are illustrative examples, not live opportunities.
      </IllustrativeNotice>

      <OpportunityListing
        ctaFallback="View details"
        columns={3}
        allFilterId="all"
        search={{ placeholder: 'Search opportunities…', ariaLabel: 'Search opportunities' }}
        filters={[
          { id: 'all', label: 'All' },
          { id: 'jv', label: 'Joint venture' },
          { id: 'partner', label: 'Partnership' },
          { id: 'entry', label: 'Market entry' },
        ]}
        filtersAriaLabel="Filter opportunities"
        empty={{ title: 'No opportunities match your filters', body: 'Try a broader search.', cta: { label: 'Register interest', href: '#' } }}
        items={[
          { id: '0', type: 'Joint venture', title: 'Technology partnership opportunity', meta: 'Deadline 30 Jun 2026', tags: ['Southeast Asia', 'Technology'], body: 'Illustrative listing.', category: 'jv' },
          { id: '1', type: 'Partnership', title: 'Manufacturing sector partnership', meta: 'Deadline 15 Jul 2026', tags: ['India', 'Manufacturing'], body: 'Illustrative listing.', category: 'partner' },
          { id: '2', type: 'Market entry', title: 'Distribution and market-entry mandate', meta: 'Deadline 31 Aug 2026', tags: ['Europe', 'Consumer goods'], body: 'Illustrative listing.', category: 'entry' },
          { id: '3', type: 'Joint venture', title: 'Renewable energy co-investment', meta: 'Deadline 20 Sep 2026', tags: ['GCC', 'Energy'], body: 'Illustrative listing.', category: 'jv' },
          { id: '4', type: 'Partnership', title: 'Logistics and supply-chain alliance', meta: 'Deadline 10 Oct 2026', tags: ['China', 'Logistics'], body: 'Illustrative listing.', category: 'partner' },
          { id: '5', type: 'Market entry', title: 'Healthcare services market entry', meta: 'Deadline 28 Oct 2026', tags: ['Saudi Arabia', 'Healthcare'], body: 'Illustrative listing.', category: 'entry' },
        ]}
      />
    </ListingPageTemplate>
  );
}
