import { ListingPageTemplate } from '@/components/templates';
import { MasonryCardGrid } from '@/components/blocks';

export default function ListingTemplateDemo() {
  return (
    <ListingPageTemplate
      hero={{
        title: 'Open opportunities sourced through the Chamber’s global network',
        imageSrc: '/images/arbitratead-bg.png',
        imageLabel: 'Listing hero',
      }}
    >
      <MasonryCardGrid
        header={{ eyebrow: 'Illustrative', title: 'Open opportunities' }}
        items={[
          { id: '0', badge: 'Closes 30 Jun 2026', title: 'Technology partnership opportunity', location: 'Southeast Asia', image: '/images/arbitratead-about-left.png', ctaLabel: 'View details', href: '#' },
          { id: '1', badge: 'Closes 15 Jul 2026', title: 'Manufacturing sector partnership', body: 'Illustrative listing.', image: '/images/arbitratead-about-right.png', ctaLabel: 'View details', href: '#' },
          { id: '2', badge: 'Closes 31 Aug 2026', title: 'Distribution and market-entry mandate', location: 'Europe', image: '/images/arbitrateAD/arbitrate-about-1.png', ctaLabel: 'View details', href: '#' },
          { id: '3', badge: 'Closes 20 Sep 2026', title: 'Renewable energy co-investment', location: 'GCC', image: '/images/arbitrateAD/arbitrate-about-2.png', ctaLabel: 'View details', href: '#' },
          { id: '4', badge: 'Closes 10 Oct 2026', title: 'Logistics and supply-chain alliance', location: 'China', image: '/images/arbitratead-offerings.png', ctaLabel: 'View details', href: '#' },
          { id: '5', badge: 'Closes 28 Oct 2026', title: 'Healthcare services market entry', location: 'Saudi Arabia', image: '/images/arbitrateAD/ab-role-bg.png', ctaLabel: 'View details', href: '#' },
        ]}
      />
    </ListingPageTemplate>
  );
}
