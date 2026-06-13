import { Section } from '../_helpers';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import StatsBar from '@/components/blocks/StatsBar';
import CTABanner from '@/components/blocks/CTABanner';
import {
  NewsletterBlock,
  FAQSection,
  LogoMarquee,
  CardGrid,
  SearchAndFilters,
  CalendarGrid,
  LeadershipGrid,
  PeopleGrid,
  TimelineSection,
  VisionMissionPanel,
  ProgrammeStrip,
} from '@/components/blocks';

export default function BlocksPage() {
  return (
    <>
      <Section title="PageHero" description="Full-bleed image, breadcrumb, eyebrow, heading, CTAs. Used at the top of every inner page.">
        <PageHero
          eyebrow="About ADCCI"
          title="Empowering business growth in Abu Dhabi and beyond"
          body="A network of affiliates supporting commerce, dispute resolution, family business, women in business, and entrepreneurs."
          breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About' }]}
          cta={{ label: 'Join the Chamber', href: '#' }}
        />
      </Section>

      <Section title="SectionHeader" description="Eyebrow + heading + body. Left-aligned. The block every section opens with.">
        <SectionHeader
          eyebrow="Section eyebrow"
          title="Heading goes here"
          body="Supporting body copy under the heading to set context."
        />
      </Section>

      <Section title="StatsBar" description="Dark / brand / light variants.">
        <StatsBar
          variant="dark"
          stats={[
            { label: 'Members', value: '95,000+', desc: 'and growing' },
            { label: 'Events/yr', value: '300+', desc: 'across affiliates' },
            { label: 'Countries', value: '120', desc: 'in our trade network' },
            { label: 'Years', value: '55', desc: 'of operation' },
          ]}
        />
      </Section>

      <Section title="CTABanner">
        <CTABanner
          variant="brand"
          eyebrow="Ready?"
          title="Become a member today"
          body="Unlock services across our network of affiliates."
          primaryCta={{ label: 'Apply now', href: '#' }}
          secondaryCta={{ label: 'Learn more', href: '#' }}
        />
      </Section>

      <Section title="NewsletterBlock">
        <NewsletterBlock
          eyebrow="Stay in the loop"
          title="Sign up for our newsletter"
          placeholder="Enter your email"
          submitAriaLabel="Subscribe"
        />
      </Section>

      <Section title="FAQSection">
        <FAQSection
          eyebrow="Help"
          title="Frequently asked questions"
          ctaLabel="All FAQs"
          ctaHref="#"
          items={[
            { question: 'How do I join?', answer: 'Fill in the application form online.' },
            { question: 'What does membership cost?', answer: 'Pricing depends on tier.' },
            { question: 'Can I cancel?', answer: 'Yes, with 30 days notice.' },
          ]}
        />
      </Section>

      <Section title="LogoMarquee">
        <LogoMarquee
          ariaLabel="Affiliate logos"
          items={Array.from({ length: 7 }).map((_, i) => ({
            id: String(i),
            label: `Affiliate ${i + 1}`,
            imageLabel: `Logo ${i + 1}`,
          }))}
        />
      </Section>

      <Section title="CardGrid">
        <CardGrid
          header={{ eyebrow: 'Featured', title: 'Upcoming events' }}
          variant="event"
          columns={3}
          items={Array.from({ length: 6 }).map((_, i) => ({
            id: String(i),
            title: `Event ${i + 1}`,
            body: 'Half-day session for members.',
            date: `Mar ${i + 1}`,
            location: 'ADNEC',
            badge: 'Conference',
            href: '#',
          }))}
        />
      </Section>

      <Section title="SearchAndFilters">
        <SearchAndFilters
          searchPlaceholder="Search businesses, events, articles…"
          searchAriaLabel="Search"
          filtersAriaLabel="Filter by category"
          sortAriaLabel="Sort results"
          filters={[
            { id: 'all', label: 'All' },
            { id: 'trade', label: 'Trade' },
            { id: 'legal', label: 'Legal' },
            { id: 'finance', label: 'Finance' },
          ]}
          sortOptions={[
            { value: 'recent', label: 'Most recent' },
            { value: 'az', label: 'A → Z' },
          ]}
          resultsSummary="173,241 results"
        />
      </Section>

      <Section title="CalendarGrid">
        <CalendarGrid
          year={2026}
          month={3}
          monthLabel="March 2026"
          dayLabels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
          events={[
            { id: '1', date: '2026-03-04', title: 'Trade forum', type: 'conference' },
            { id: '2', date: '2026-03-12', title: 'AI workshop', type: 'workshop' },
            { id: '3', date: '2026-03-18', title: 'Networking night', type: 'networking' },
            { id: '4', date: '2026-03-22', title: 'New-member training', type: 'training' },
            { id: '5', date: '2026-03-26', title: 'Member open day', type: 'open-day' },
          ]}
        />
      </Section>

      <Section title="LeadershipGrid">
        <LeadershipGrid
          header={{ eyebrow: 'Our people', title: 'Leadership' }}
          ctaLabel="View profile"
          groups={[
            {
              id: 'board',
              label: 'Board',
              people: [
                { id: '1', name: 'Sara Al Hosani', role: 'Chairperson' },
                { id: '2', name: 'Omar Khaled', role: 'Vice-Chair' },
                { id: '3', name: 'Layla Mohamed', role: 'Member' },
              ],
            },
            {
              id: 'exec',
              label: 'Executive',
              people: [
                { id: '4', name: 'Ali Mansoor', role: 'CEO' },
                { id: '5', name: 'Fatima Al Mazrouei', role: 'COO' },
                { id: '6', name: 'Saif Al Dhaheri', role: 'CFO' },
              ],
            },
          ]}
        />
      </Section>

      <Section title="PeopleGrid" description="Refined editorial people-grid. Supersedes LeadershipGrid for team/people sections. Tabbed (multi-group) or stacked. Empty-state aware: a person without a name renders a neutral silhouette + role only — never fabricate a name. A group note carries 'to be announced' copy.">
        <PeopleGrid
          variant="tabbed"
          header={{ eyebrow: 'Our people', title: 'Leadership' }}
          ctaLabel="View profile"
          pendingLabel="To be announced"
          groups={[
            {
              id: 'board',
              label: 'Board of Directors',
              note: 'Further board appointments to be announced.',
              people: [
                { id: '1', name: 'Sara Al Hosani', role: 'Chairperson', href: '#' },
              ],
            },
            {
              id: 'exec',
              label: 'Executive Team',
              people: [
                // pending cards — real role label, no fabricated name
                { id: '4', role: 'Director General' },
                { id: '5', role: 'Finance & Administration' },
                { id: '6', role: 'Member Services' },
              ],
            },
          ]}
        />
      </Section>

      <Section title="TimelineSection" description="Chronological milestones. Center track with brand dot markers, alternating sides on desktop, start-edge track on mobile. Optional per-item image; degrades to text-only when no image.">
        <TimelineSection
          eyebrow="Our heritage"
          title="A story of decades"
          items={[
            { year: '1969', title: 'Foundation', body: 'The Chamber is established to represent Abu Dhabi’s business community.' },
            { year: '1999', title: 'Excellence award launched', body: 'A new programme recognises business excellence across the emirate.' },
            { year: '2024', title: 'Arbitration arm founded', body: 'A dedicated affiliate brings world-class dispute resolution to the region.' },
          ]}
        />
      </Section>

      <Section title="VisionMissionPanel">
        <VisionMissionPanel
          visionLabel="Vision"
          missionLabel="Mission"
          vision={{
            title: 'Empowering the region’s economy',
            body: 'To be the region’s most trusted partner for sustainable economic growth.',
          }}
          mission={{
            title: 'Supporting every business at every stage',
            body: 'Provide services, connections, and advocacy that help businesses thrive in Abu Dhabi and beyond.',
          }}
        />
      </Section>

      <Section title="ProgrammeStrip">
        <ProgrammeStrip
          items={[
            {
              id: 'boost',
              eyebrow: 'Programme',
              title: 'Member Privileges',
              body: 'A growth accelerator for high-potential SMEs.',
              features: ['Mentorship', 'Capital access', 'Trade matchmaking'],
              cta: { label: 'Learn more', href: '#' },
            },
            {
              id: 'corridors',
              eyebrow: 'Programme',
              title: 'Trade Missions',
              body: 'Bilateral trade corridors with select international partners.',
              features: ['Market entry support', 'Logistics partners'],
              cta: { label: 'Learn more', href: '#' },
            },
          ]}
        />
      </Section>
    </>
  );
}
