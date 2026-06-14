import { Section } from '../_helpers';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import OpportunityCard from '@/components/OpportunityCard';
import StatsBar from '@/components/blocks/StatsBar';
import CTABanner from '@/components/blocks/CTABanner';
import TextLink from '@/components/TextLink';
import {
  NewsletterBlock,
  FAQSection,
  LogoMarquee,
  CardGrid,
  SearchAndFilters,
  OpportunityListing,
  MasonryCardGrid,
  EmptyState,
  IllustrativeNotice,
  ProcessStepsSection,
  RequestInterestForm,
  CalendarGrid,
  LeadershipGrid,
  PeopleGrid,
  TimelineSection,
  VisionMissionPanel,
  ProgrammeStrip,
  HubOfferingsSection,
  FeatureGrid,
  EditorialIndex,
  TestimonialGrid,
  TestimonialSpotlight,
  ReceiptPanel,
  ClosingCTASection,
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

      <Section title="OpportunityCard" description="One listing card for tenders, opportunities, and missions: type/status badge + meta + region/sector chips + optional media. Surface + shadow elevation, no hairline edge. The image-less form (left) is a tender/opportunity row; add an image for a mission/calendar card.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
          <OpportunityCard
            ctaFallback="View details"
            type="Government"
            title="Infrastructure works framework agreement"
            meta="Closing 30 Jun 2026"
            tags={['Abu Dhabi', 'Construction']}
            body="Illustrative listing — full tender details appear here once the feed is connected."
            href="#"
            ctaLabel="View tender"
          />
          <OpportunityCard
            ctaFallback="Register interest"
            type="Confirmed"
            title="Germany — Hannover Messe"
            meta="Apr 2026"
            tags={['Manufacturing', 'Energy']}
            body="Illustrative mission — confirmed dates appear here once finalised."
            image="/images/arbitratead-about-left.png"
            imageLabel="Trade mission"
          />
        </div>
      </Section>

      <Section title="IllustrativeNotice" description="Honest 'these are samples, not live' banner. Sits above any listing that renders illustrative items. Brand-accent start border is identity, not a divider.">
        <IllustrativeNotice ariaLabel="Illustrative sample notice">
          The items below are illustrative examples, not live opportunities. Real data appears once the feed is connected.
        </IllustrativeNotice>
      </Section>

      <Section title="OpportunityListing" description="The shared Connect listing: quiet filter/search over a staggered OpportunityCard grid, with a composed EmptyState when nothing matches. Client-side filtering.">
        <OpportunityListing
          ctaFallback="View details"
          columns={3}
          allFilterId="all"
          search={{ placeholder: 'Search opportunities…', ariaLabel: 'Search opportunities' }}
          filters={[
            { id: 'all', label: 'All' },
            { id: 'jv', label: 'Joint venture' },
            { id: 'partner', label: 'Partnership' },
          ]}
          filtersAriaLabel="Filter opportunities"
          empty={{ title: 'No opportunities match your filters', body: 'Try a broader search.', cta: { label: 'Register interest', href: '#' } }}
          items={[
            { id: '0', type: 'Joint venture', title: 'Technology partnership opportunity', meta: 'Deadline 30 Jun 2026', tags: ['Southeast Asia', 'Technology'], body: 'Illustrative listing.', category: 'jv' },
            { id: '1', type: 'Partnership', title: 'Manufacturing sector partnership', meta: 'Deadline 15 Jul 2026', tags: ['India', 'Manufacturing'], body: 'Illustrative listing.', category: 'partner' },
            { id: '2', type: 'Joint venture', title: 'Renewable energy co-investment', meta: 'Deadline 20 Sep 2026', tags: ['GCC', 'Energy'], body: 'Illustrative listing.', category: 'jv' },
          ]}
        />
      </Section>

      <Section title="MasonryCardGrid" description="Pinterest-style multi-column flow with an optional sticky left-rail header. Two card treatments — a borderless image card (image on top, content below) and a filled brand-accent card — mixed on an alternating rhythm (every 3rd → accent) unless an item sets `variant`. Image cards cycle varied aspect ratios for a true masonry stagger. Use for editorial opportunity/destination listings where OpportunityListing's filter bar isn't needed.">
        <MasonryCardGrid
          header={{ eyebrow: 'Illustrative', title: 'Opportunities in focus' }}
          items={[
            { id: '0', badge: 'Closes 30 Jun 2026', title: 'Infrastructure works framework agreement', location: 'Abu Dhabi', image: '/images/arbitratead-about-left.png', ctaLabel: 'View details', href: '#' },
            { id: '1', badge: 'Dates TBC', title: 'China — trade mission', body: 'Illustrative destination card.', image: '/images/arbitratead-about-right.png', ctaLabel: 'Register interest', href: '#' },
            { id: '2', badge: 'Closes 15 Jul 2026', title: 'Renewable energy co-investment', location: 'GCC', image: '/images/arbitrateAD/arbitrate-about-1.png', ctaLabel: 'View details', href: '#' },
          ]}
        />
      </Section>

      <Section title="EmptyState" description="Composed editorial empty result with a productive CTA — not a bare 'no results' line.">
        <EmptyState
          title="No tenders match your filters"
          body="Try a broader search, or set up alerts to hear when matching tenders open."
          cta={{ label: 'Set up tender alerts', href: '#' }}
        />
      </Section>

      <Section title="ProcessStepsSection" description="Numbered process steps in a horizontal carousel (the arbitrateAD treatment): ordinal → dot-line divider → optional image → title → body. Text-only steps use the identical card minus the media, so image and text flows look the same — always horizontal, never a vertical list. Replaces the former ProcessFlow + ProcessStepsSection pair.">
        <ProcessStepsSection
          eyebrow="Bidding with the Chamber — text only"
          title="How to bid"
          steps={[
            { title: 'Review the opportunity', body: 'Check eligibility, scope, and documents before you commit.' },
            { title: 'Prepare your submission', body: 'Compile qualifications and pricing, with documentation support.' },
            { title: 'Submit and track', body: 'Submit through the issuing authority and stay updated on outcomes.' },
          ]}
        />
        <ProcessStepsSection
          eyebrow="With per-step images"
          title="Initiating a case"
          steps={[
            { image: '/images/arbitrateAD/arbitrate-about-1.png', title: 'Submit a request', body: 'File your request through the online portal with case details.' },
            { image: '/images/arbitrateAD/arbitrate-about-2.png', title: 'Review & assignment', body: 'The team reviews the submission and assigns a qualified panel.' },
            { image: '/images/arbitratead-offerings.png', title: 'Proceedings', body: 'The process takes place in person, virtually, or hybrid.' },
          ]}
        />
      </Section>

      <Section title="RequestInterestForm" description="Flagship in-page request form (not form-plus-sidebar): a centred raised card with client validation and in-page success. Doubles as a varied page close.">
        <RequestInterestForm
          eyebrow="Get started"
          title="Request a match"
          body="Share a little about your business and what you're looking for."
          submitLabel="Request a match"
          success={{ title: 'Request received', body: 'Our team will be in touch. (Demo only — no data is sent.)' }}
          requiredMsg="This field is required"
          invalidEmailMsg="Enter a valid email address"
          fields={[
            { id: 'company', label: 'Company name', required: true },
            { id: 'email', label: 'Work email', type: 'email', required: true },
            { id: 'looking', label: 'What partner are you looking for?', type: 'textarea', placeholder: 'Describe your ideal partner…' },
          ]}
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

      <Section title="HubOfferingsSection" description="The 'ways we help' services section for hub pages: a SectionHeader above an ImageAccordion (one shared image crossfades as you open each item; each item shows body + feature bullets + a CTA). Generalises the arbitrateAD OfferingsTab so every hub presents its services identically. The first reach for a hub's services list when each service deserves its own imagery + feature detail.">
        <HubOfferingsSection
          header={{ eyebrow: 'Our services', title: 'Four ways we help you grow', body: 'Curated connections, market intelligence, and structured pathways that help Abu Dhabi businesses expand regionally and globally.' }}
          items={[
            { title: 'Business Matchmaking', body: 'Curated B2B introductions connecting Abu Dhabi companies with qualified buyers, suppliers, and partners.', features: ['Every introduction qualified for relevance', 'Drawn from a network of 30,000+ members', 'In-person or virtual, with follow-up support'], image: '/images/arbitratead-offerings.png', ctaLabel: 'Explore matchmaking', ctaHref: '#' },
            { title: 'International Opportunities', body: 'Tenders, partnerships, and business development sourced through the Chamber’s global network.', features: ['170+ chamber partnerships worldwide', 'Priority markets across four continents', 'Bilateral trade and joint-venture pathways'], image: '/images/arbitrateAD/arbitrate-about-1.png', ctaLabel: 'Explore opportunities', ctaHref: '#' },
            { title: 'Global Tenders Hub', body: 'Open international procurement opportunities — searchable, filterable, and delivered to members.', features: ['Government and SOE procurement', 'International tenders across 170+ countries', 'Supplier qualification support'], image: '/images/arbitrateAD/arbitrate-about-2.png', ctaLabel: 'Browse the tenders hub', ctaHref: '#' },
          ]}
        />
      </Section>

      <Section title="FeatureGrid" description="Restrained grid of titled cards (eyebrow/icon + title + body), columns 2–4. Cards lift via surface + shadow, never a hairline. Per the anti-SaaS rule, prefer EditorialIndex for benefit grids; set numbered for a no-image step flow.">
        <FeatureGrid
          header={{ eyebrow: 'Why join', title: 'Member benefits' }}
          columns={3}
          items={[
            { eyebrow: 'Connect', title: 'Networking', body: 'Access to ADCCI events and a directory of fellow members.' },
            { eyebrow: 'Grow', title: 'Market access', body: 'Trade missions and matchmaking with international partners.' },
            { eyebrow: 'Influence', title: 'Advocacy', body: 'A seat at the table in shaping business policy.' },
          ]}
        />
      </Section>

      <Section title="EditorialIndex" description="The anti-SaaS alternative to a benefit-box grid: full-width numbered rows separated by internal hairline rules, big type, optional brand-tinted icon. Borderless by design.">
        <EditorialIndex
          header={{ eyebrow: 'Why join', title: 'Member benefits, in order of impact' }}
          items={[
            { title: 'Networking', body: 'Access to ADCCI events and a directory of fellow members.' },
            { title: 'Market access', body: 'Trade missions and matchmaking with international partners.' },
            { title: 'Advocacy & influence', body: 'A seat at the table in shaping business policy across the emirate.' },
          ]}
        />
      </Section>

      <Section title="TestimonialGrid" description="Quote grid with honest monogram avatars (derived initials, never a stock face). Optional note surfaces the placeholder disclosure in-UI.">
        <TestimonialGrid
          header={{ eyebrow: 'Member voices', title: 'What members say' }}
          note="Placeholder quotes — real member testimonials are a HUMAN-TASK."
          items={[
            { quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.', name: 'Lorem Ipsum', role: 'Founder, Demo Co.', sector: 'Manufacturing' },
            { quote: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.', name: 'Dolor Sit', role: 'CEO, Example Group', sector: 'Logistics' },
            { quote: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.', name: 'Amet Consectetur', role: 'Director, Sample LLC', sector: 'Technology' },
          ]}
        />
      </Section>

      <Section title="TestimonialSpotlight" description="The signature alternative to a row of quote cards: a framing CarouselRail beside an oversized, type-led featured quote that rotates through items. Attribution is an honest monogram.">
        <TestimonialSpotlight
          title="Member voices"
          body="A rotating featured quote — the type is the visual."
          prevAriaLabel="Previous quote"
          nextAriaLabel="Next quote"
          items={[
            { quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.', name: 'Lorem Ipsum', role: 'Founder, Demo Co.', sector: 'Manufacturing' },
            { quote: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.', name: 'Dolor Sit', role: 'CEO, Example Group', sector: 'Logistics' },
          ]}
        />
      </Section>

      <Section title="ReceiptPanel" description="The anti-SaaS alternative to a card-in-a-card sidebar: one calm ticket surface — monogram chip + selection above a dashed tear-line, then a connected vertical sequence. Assumes a bg-page floor (for the notch effect).">
        <div className="bg-page p-8 rounded-card max-w-md">
          <ReceiptPanel
            eyebrow="Your selection"
            title="Advanced Membership"
            badge="ADV"
            caption={<>Annual fee: <span className="text-foreground-muted">to be confirmed</span></>}
            stepsTitle="What to expect"
            steps={[
              { label: 'Submit your application' },
              { label: 'Review by the membership team' },
              { label: 'Confirmation & onboarding' },
            ]}
            footerSlot={<TextLink href="#" direction="end" size="sm">Change tier</TextLink>}
          />
        </div>
      </Section>

      <Section title="ClosingCTASection" description="The standard site-wide closing CTA: image collage + heading + one primary Button + one secondary TextLink (never two equal buttons). Replaces the retired flat-black CTABanner dark variant. Defaults to a reused image trio; override via images.">
        <ClosingCTASection
          eyebrow="Join ADCCI"
          title="Become a member today"
          body="Join a network of over 95,000 businesses shaping Abu Dhabi's economy."
          primaryCta={{ label: 'Apply now', href: '#' }}
          secondaryCta={{ label: 'Contact us', href: '#' }}
        />
      </Section>
    </>
  );
}
