import { ListingPageTemplate } from '@/components/templates';
import { CardGrid, SearchAndFilters } from '@/components/blocks';

export default function ListingTemplateDemo() {
  return (
    <ListingPageTemplate
      hero={{
        eyebrow: 'Events',
        title: 'Events calendar',
        body: 'Find and register for events across the ADCCI network.',
      }}
      filtersSlot={
        <SearchAndFilters
          searchPlaceholder="Search events…"
          searchAriaLabel="Search events"
          filtersAriaLabel="Filter by type"
          sortAriaLabel="Sort events"
          filters={[
            { id: 'all', label: 'All' },
            { id: 'conf', label: 'Conferences' },
            { id: 'work', label: 'Workshops' },
            { id: 'net', label: 'Networking' },
          ]}
          sortOptions={[
            { value: 'soon', label: 'Soonest' },
            { value: 'pop', label: 'Most popular' },
          ]}
          resultsSummary="248 events"
        />
      }
    >
      <CardGrid
        variant="event"
        columns={3}
        items={Array.from({ length: 9 }).map((_, i) => ({
          id: String(i),
          title: `Event ${i + 1}`,
          body: 'Half-day session for members.',
          date: `Mar ${i + 1}`,
          location: 'ADNEC',
          badge: i % 3 === 0 ? 'Conference' : i % 3 === 1 ? 'Workshop' : 'Networking',
          href: '#',
        }))}
      />
    </ListingPageTemplate>
  );
}
