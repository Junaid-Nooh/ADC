import { DetailPageTemplate } from '@/components/templates';
import SectionHeader from '@/components/SectionHeader';
import StatsBar from '@/components/blocks/StatsBar';
import { CardGrid, LogoMarquee } from '@/components/blocks';

export default function DetailTemplateDemo() {
  return (
    <DetailPageTemplate
      hero={{
        eyebrow: 'Affiliate',
        title: 'arbitrateAD',
        body: 'Abu Dhabi’s commercial arbitration and dispute resolution centre.',
        cta: { label: 'Visit website', href: '#' },
        breadcrumb: [
          { label: 'Home', href: '/' },
          { label: 'Network', href: '/network' },
          { label: 'arbitrateAD' },
        ],
      }}
      closingCta={{
        title: 'Need to file a case?',
        body: 'Our team will walk you through the process and connect you with the right tribunal.',
        primaryCta: { label: 'Get started', href: '#' },
      }}
    >
      <section className="page-x section-y-md">
        <SectionHeader eyebrow="About" title="What we do" body="Independent arbitration and ADR services." />
      </section>
      <StatsBar
        stats={[
          { label: 'Cases', value: '1,200+' },
          { label: 'Arbitrators', value: '500' },
          { label: 'Languages', value: '12' },
          { label: 'Avg days', value: '90' },
        ]}
      />
      <CardGrid
        header={{ title: 'Recent news', body: 'Updates from arbitrateAD.' }}
        variant="news"
        items={Array.from({ length: 3 }).map((_, i) => ({
          id: String(i),
          title: `News headline ${i + 1}`,
          body: 'Short summary of the article body.',
          date: `Mar ${i + 1}`,
          badge: 'Insights',
        }))}
      />
      <LogoMarquee
        ariaLabel="Partner logos"
        items={Array.from({ length: 7 }).map((_, i) => ({
          id: String(i),
          label: `Affiliate ${i + 1}`,
          imageLabel: `Logo ${i + 1}`,
        }))}
      />
    </DetailPageTemplate>
  );
}
