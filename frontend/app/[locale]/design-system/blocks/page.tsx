import { FileBadge, Stamp, Scale, Globe } from 'lucide-react';
import { Section } from '../_helpers';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import StatsBar from '@/components/blocks/StatsBar';
import CTABanner from '@/components/blocks/CTABanner';
import TextLink from '@/components/TextLink';
import FilterTabs from '@/components/FilterTabs';
import {
  NewsletterBlock,
  FAQSection,
  LogoMarquee,
  PartnerLogoWall,
  EcosystemSection,
  CardGrid,
  MasonryCardGrid,
  EditorialCardGrid,
  CoverCardGrid,
  ResourceList,
  FilteredListing,
  ArchiveIndex,
  MediaGallery,
  LeadStory,
  ArticleBody,
  EventDetailMeta,
  DirectoryGrid,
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
  ServiceCardGrid,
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

      <Section title="PartnerLogoWall" description="Static grouped logo wall for partner pages. Tiles show logo images or text monogram placeholders. No animation, no looping. Groups by partner type with a category label.">
        <PartnerLogoWall
          eyebrow="Global Partners"
          title="International Chambers & Trade Bodies"
          ariaLabel="ADCCI partner organisations"
          groups={[
            {
              label: 'Bilateral Council Partners',
              items: ['German–Arab Chamber', 'British–Arab Chamber', 'US–UAE Business Council', 'French–Arab Chamber', 'India–UAE Business Council'].map((label, i) => ({ id: `bc-${i}`, label })),
            },
            {
              label: 'Financial & Trade Bodies',
              items: ['ICC', 'World Bank Group', 'IFC', 'WTO', 'UNCTAD', 'OECD'].map((label, i) => ({ id: `ft-${i}`, label })),
            },
          ]}
        />
      </Section>

      <Section title="EcosystemSection" description="Two-column full-bleed dark section: left = editorial content + mini-stats, right = frosted-glass partner list. Uses bg-glass-35 backdrop-blur-overlay token — no inline backdrop-filter. For Abu Dhabi institutional ecosystem context.">
        <EcosystemSection
          bgImage="/images/about/about-page-bg.png"
          eyebrow="Government & Institutional Network"
          title="Abu Dhabi's Strategic Ecosystem"
          body="Abu Dhabi's business landscape is shaped by a coordinated network of government agencies, free zones, and national institutions. ADCCI sits at the centre — formally linked to each."
          miniStats={[
            { value: '12+', label: 'Government bodies' },
            { value: '6', label: 'Strategic authorities' },
          ]}
          partners={[
            { name: 'Abu Dhabi Department of Economic Development', desc: 'Primary authority for economic planning, licensing, and business registration.', type: 'Government' },
            { name: 'Abu Dhabi Investment Office', desc: 'Attracting and enabling foreign direct investment into Abu Dhabi.', type: 'Government' },
            { name: 'Khalifa Fund for Enterprise Development', desc: 'Supporting SME growth through financing, training, and advisory.', type: 'Financial' },
            { name: 'Hub71', desc: "Abu Dhabi's global technology ecosystem connecting startups to capital.", type: 'Innovation' },
            { name: 'Abu Dhabi Global Market', desc: 'International financial centre with world-class regulatory environment.', type: 'Financial' },
          ]}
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

      <Section title="MasonryCardGrid" description="The opportunity/tender listing block (sibling of EditorialCardGrid — that one for date-led editorial listings, this one for opportunity/tender). Pinterest-style multi-column flow with an optional sticky left-rail header. Two card treatments — a borderless image card and a filled brand-accent card — mixed on an alternating rhythm (every 3rd → accent) unless an item sets `variant`. Image cards cycle varied aspect ratios for a true masonry stagger. Used for opportunity / tender / destination listings (Global Tenders, Trade Missions).">
        <MasonryCardGrid
          header={{ eyebrow: 'Illustrative', title: 'Opportunities in focus' }}
          items={[
            { id: '0', badge: 'Closes 30 Jun 2026', title: 'Infrastructure works framework agreement', location: 'Abu Dhabi', image: '/images/arbitratead-about-left.png', ctaLabel: 'View details', href: '#' },
            { id: '1', badge: 'Dates TBC', title: 'China — trade mission', body: 'Illustrative destination card.', image: '/images/arbitratead-about-right.png', ctaLabel: 'Register interest', href: '#' },
            { id: '2', badge: 'Closes 15 Jul 2026', title: 'Renewable energy co-investment', location: 'GCC', image: '/images/arbitrateAD/arbitrate-about-1.png', ctaLabel: 'View details', href: '#' },
          ]}
        />
      </Section>

      <Section title="EditorialCardGrid" description="The canonical editorial listing grid: a uniform two-up (or three-up) flow of large 'broadsheet' cards — date kicker, display-scale title, optional 'by {author}', excerpt, foot meta (reading time / location), and a read link. Which fields render is driven by the variant's `fields` map (lib/editorial-variants.ts). Uniform, not masonry — sibling of MasonryCardGrid (which keeps mixed-height + accent cards for opportunity/tender listings). Consumed by What's On → News, Events, Publications, Resources.">
        <EditorialCardGrid
          header={{ eyebrow: 'Newsroom', title: 'More stories' }}
          fields={{ date: true, author: true, type: true, location: false, excerpt: true, readingTime: true }}
          authorLabel="by"
          readLinkLabel="Read article"
          items={[
            { id: '0', date: '15 May 2025', type: 'Insights', title: "Abu Dhabi's non-oil economy grows 8.2% in Q1", author: 'Business Environment Intelligence', excerpt: 'The quarterly bulletin highlights key growth sectors and investment trends across the emirate.', readingTime: '3 min read', image: '/images/arbitrateAD/world-map.png', href: '#' },
            { id: '1', date: '10 May 2025', type: 'News', title: 'arbitrateAD joins International Arbitration Council', author: 'ADCCI Newsroom', excerpt: "Abu Dhabi's arbitration centre is accepted as a member of the global council.", readingTime: '2 min read', image: '/images/arbitrateAD/arbitrate-about-1.png', href: '#' },
          ]}
        />
      </Section>

      <Section title="CoverCardGrid" description="The cover listing variant for publications and reports: portrait aspect-[3/4] cover, type tag, title, and a 'date · {n} pages' meta line, in a 3-up grid. Sibling of EditorialCardGrid (broadsheet) and MasonryCardGrid (opportunity). Borderless — lift via cover + shadow. CoverCard is server-renderable; the grid owns motion.">
        <CoverCardGrid
          readLinkLabel="Read publication"
          items={[
            { id: '0', title: 'Abu Dhabi Economic Bulletin — Q1 2025', type: 'Economic Bulletin', date: 'May 2025', pageCount: '48 pages', image: '/images/about/about-page-01.png', href: '#' },
            { id: '1', title: 'Private Sector Contribution to Non-Oil GDP', type: 'Research Paper', date: 'April 2025', pageCount: '32 pages', image: '/images/about/about-page-02.png', href: '#' },
            { id: '2', title: 'Manufacturing Sector Policy Brief 2025', type: 'Policy Brief', date: 'March 2025', pageCount: '16 pages', image: '/images/arbitrateAD/world-map.png', href: '#' },
          ]}
        />
      </Section>

      <Section title="ResourceList" description="The link/document listing variant: light rows (title + meta · format chip · download/open) separated by internal hairline rules, no cover art. The whole row is the single click target; outbound links carry ↗ and open in a new tab, documents show a download glyph. Consumed by What's On → Resources.">
        <ResourceList
          downloadLabel="Download"
          openLabel="Open"
          items={[
            { id: '0', title: 'ADCCI Annual Report 2024', meta: 'Report · 2025', format: 'PDF', href: '#' },
            { id: '1', title: 'Business Environment Survey Dataset', meta: 'Report · 2025', format: 'XLSX', href: '#' },
            { id: '2', title: 'UAE Federal Trade Portal', meta: 'External resource', format: 'Link', href: 'https://u.ae/en', external: true },
          ]}
        />
      </Section>

      <Section title="FilteredListing + FilterBar" description="The live, in-column listing orchestrator (try the pills — they filter on click, no Apply button). One section: header → FilterBar → index rendered by `layout` (cards / rows / cover / resources), filtered live via useFacetFilter with an honest empty state. A facet whose items resolve to a single value collapses. Consumed by News, Upcoming, Publications, Reports, Resources.">
        <FilteredListing
          layout="cards"
          items={[
            { id: '0', date: '15 Jun 2025', type: 'Conference', title: 'Abu Dhabi Business Summit 2025', location: 'ADNEC', image: '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png', href: '#', facets: { format: ['Conference'] } },
            { id: '1', date: '28 May 2025', type: 'Workshop', title: 'Sustainability Label Certification Workshop', location: 'ADCCI HQ', image: '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png', href: '#', facets: { format: ['Workshop'] } },
            { id: '2', date: '10 Jun 2025', type: 'Trade Mission', title: 'Business Mission to India', location: 'Mumbai & Delhi', image: '/images/arbitrateAD/events/event-business-connect-london-118928.png', href: '#', facets: { format: ['Trade Mission'] } },
          ]}
          fields={{ date: true, author: false, type: true, location: true, excerpt: false, readingTime: false }}
          authorLabel="by"
          readLinkLabel="View event"
          facetDefs={[{ id: 'format', label: 'Format' }]}
          allLabel="All"
          emptyText="Nothing matches these filters yet."
        />
      </Section>

      <Section title="ArchiveIndex + YearSpine" description="The past-events archive shell: a narrow sticky year spine (real #year anchor links + scroll-spy highlight) beside type pills and a year-grouped editorial index. Live type filtering drops empty years from the spine; no lead feature (an archive is for browsing). The narrow rail does real work — the sanctioned exception to the no-dead-void rule.">
        <ArchiveIndex
          typeFacet={{ id: 'type', label: 'Type' }}
          allLabel="All"
          spineAriaLabel="Jump to year"
          emptyText="Nothing matches these filters yet."
          items={[
            { id: '0', year: '2025', dateBlock: { primary: 'Nov' }, title: 'Abu Dhabi Economic Forum 2025', meta: 'Conference · ADNEC', image: '/images/home/event-summit-01.png', href: '#', facets: { type: ['Conference'] } },
            { id: '1', year: '2025', dateBlock: { primary: 'Oct' }, title: 'SME Digital Transformation Workshop', meta: 'Workshop · ADCCI HQ', image: '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png', href: '#', facets: { type: ['Workshop'] } },
            { id: '2', year: '2024', dateBlock: { primary: 'Dec' }, title: 'Abu Dhabi Investment Forum 2024', meta: 'Conference · ADNEC', image: '/images/home/event-summit-02.png', href: '#', facets: { type: ['Conference'] } },
            { id: '3', year: '2024', dateBlock: { primary: 'Jun' }, title: 'Business Delegation to Singapore', meta: 'Trade Mission · Singapore', image: '/images/arbitrateAD/world-map.png', href: '#', facets: { type: ['Trade Mission'] } },
          ]}
        />
      </Section>

      <Section title="MediaGallery" description="The editorial photo-archive block: a full-width masonry of real photography with hover captions that opens into an accessible lightbox (keyboard nav, focus return, body-scroll lock, RTL-flipped arrows, reduced-motion guarded). Varied aspect ratios + staggered column offsets give a true masonry stagger. The first reach for any image archive (event recaps, milestones) — consumed by What's On → Gallery.">
        <MediaGallery
          prevAriaLabel="Previous photo"
          nextAriaLabel="Next photo"
          closeAriaLabel="Close gallery viewer"
          items={[
            { src: '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png', alt: 'Trade summit', caption: 'On the floor at a global trade summit', date: 'Conferences' },
            { src: '/images/home/event-summit-01.png', alt: 'Chamber forum', caption: 'Delegates convene at a chamber forum', date: 'Events' },
            { src: '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png', alt: 'Working session', caption: 'A working session at chamber headquarters', date: 'Workshops' },
            { src: '/images/about/about-page-01.png', alt: 'Between sessions', caption: 'Members in conversation between sessions', date: 'Networking' },
            { src: '/images/home/event-summit-02.png', alt: 'Main stage', caption: 'Panel discussion on the main stage', date: 'Events' },
            { src: '/images/arbitrateAD/world-map.png', alt: 'Global markets', caption: 'Connecting Abu Dhabi to global markets', date: 'Trade missions' },
          ]}
        />
      </Section>

      <Section title="LeadStory" description="The single editorial spotlight block: an oversized image with scrim-backed category pills overlaid at its foot, a neutral date eyebrow, a display-scale headline, a standfirst, and a primary button (only the button is the click target) + an optional secondary external link. Asymmetric 7/5 at desktop, stacked on mobile. `embedded` drops the section wrapper so callers can stack several; the `spotlight` variant outsizes the headline. Serves What's On leads AND affiliate / opportunity spotlights — supersedes the retired AffiliateSpotlightSection.">
        <LeadStory
          eyebrow="20 May 2025"
          title="ADCCI signs MoU with Singapore Business Federation"
          standfirst="Abu Dhabi Chamber of Commerce and Industry has signed a Memorandum of Understanding with the Singapore Business Federation, opening new trade corridors between the UAE and Singapore."
          tags={['Latest', 'Press Release', 'Abu Dhabi']}
          image="/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png"
          href="#"
          ctaLabel="Read the full story"
          secondaryCta={{ label: 'Visit website', href: '#' }}
        />
      </Section>

      <Section title="FilterTabs" description="Quiet editorial filter — a single underline tab row, the restrained alternative to a heavy filter bar. One animated underline tracks the active control; a control that could only ever hold one value collapses (renders nothing). Presentational selector this slice — wiring to a live feed is a HUMAN-TASK.">
        <FilterTabs
          ariaLabel="Filter news by category"
          options={[
            { value: 'all', label: 'All' },
            { value: 'news', label: 'News' },
            { value: 'insights', label: 'Insights' },
            { value: 'press', label: 'Press Releases' },
            { value: 'stories', label: 'Member Stories' },
          ]}
        />
      </Section>

      <Section title="ArticleBody" description="The typographic long-form treatment for a news article or event recap. A wide lead image over a constrained reading measure (max-w-prose) with kicker, larger standfirst, byline, body paragraphs and an optional brand-edged pull-quote. The antidote to an unstyled content dump on detail pages.">
        <ArticleBody
          kicker="Press Release · 20 May 2025"
          byline="ADCCI Newsroom · 4 min read"
          standfirst="Abu Dhabi Chamber of Commerce and Industry has signed a Memorandum of Understanding with the Singapore Business Federation, opening new trade corridors between the UAE and Singapore."
          image="/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png"
          paragraphs={[
            'The agreement establishes a framework for joint trade missions, shared market intelligence, and a referral channel for members of both organisations.',
            'Singapore is among Abu Dhabi’s fastest-growing non-oil trade partners, and the MoU formalises a relationship built through sector delegations over the past two years.',
          ]}
          pullQuote="Open corridors, not just memoranda — the test is the deals members close through them."
        />
      </Section>

      <Section title="EventDetailMeta" description="The calm raised rail beside an event recap/registration. Same family, two emphases: upcoming leads with date + a primary register button (add-to-calendar as a secondary link); past reframes to a quiet 'concluded' status with a recap link. Surface lift via bg-surface-raised + shadow, no hairline edge.">
        <div className="grid gap-8 md:grid-cols-2">
          <EventDetailMeta
            variant="upcoming"
            title="Event Details"
            dateLabel="Date"
            timeLabel="Time"
            venueLabel="Venue"
            date="12–15 Oct 2026"
            time="09:00 – 17:00 GST"
            venue="ADNEC, Abu Dhabi"
            registerLabel="Register to attend"
            registerHref="#"
            calendarLabel="Add to calendar"
            calendarHref="#"
          />
          <EventDetailMeta
            variant="past"
            title="Event Details"
            dateLabel="Date"
            venueLabel="Venue"
            date="Nov 2025"
            venue="ADNEC, Abu Dhabi"
            statusLabel="This event has concluded."
            recapLabel="View the gallery"
            recapHref="#"
          />
        </div>
      </Section>

      <Section title="DirectoryGrid" description="Identity directory — a responsive grid of named entities (councils, partners, member orgs). Tiles lift via surface + soft shadow (no hairline edge); each shows a real logo when supplied, otherwise an honest two-letter monogram (never a fabricated mark). Linked tiles wrap in next/link with a focus ring. The first reach for a names-only directory where no per-item body or image exists.">
        <DirectoryGrid
          header={{ eyebrow: 'Our network', title: 'International Business Councils' }}
          items={[
            { id: '0', name: 'British Business Council', href: '#' },
            { id: '1', name: 'Canadian Business Council', href: '#' },
            { id: '2', name: 'American Business Council', href: '#' },
            { id: '3', name: 'French Business Council', href: '#' },
            { id: '4', name: 'German Industry & Commerce', href: '#' },
            { id: '5', name: 'Indian Business Council', href: '#' },
          ]}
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

      <Section title="ServiceCardGrid" description="Icon-led service catalogue with a featured lead and live, in-column category filtering (try the pills — no Apply button). Abstract services get a consistent icon + category tag + title + description on a surface (no grey image box, no hairline edge); each tile is one external click target, the featured service leads in a larger two-column card. One filter axis → a single pill row, per the editorial-filter rule. Consumed by the Services page.">
        <ServiceCardGrid
          header={{ eyebrow: 'Our services', title: 'Services tailored to you' }}
          allLabel="All services"
          categoryLabel="Service category"
          applyCtaLabel="Apply now"
          featuredTag="Most used"
          newTabLabel="(opens in a new tab)"
          items={[
            { icon: <FileBadge />, category: 'Trade & Documentation', title: 'Certificate of Origin', body: 'Certified documentation for exports, issued and tracked online.', href: 'https://www.adcci.gov.ae', featured: true },
            { icon: <Stamp />, category: 'Trade & Documentation', title: 'Commercial Attestation', body: 'Authenticate business documents for government and trade.', href: 'https://www.adcci.gov.ae' },
            { icon: <Scale />, category: 'Legal & Dispute Resolution', title: 'Dispute Resolution', body: 'Mediation, conciliation, and arbitration through arbitrateAD.', href: 'https://www.arbitratead.ae' },
            { icon: <Globe />, category: 'Business Development', title: 'Market Access', body: 'Open new markets via trade corridors and global B2B matching.', href: 'https://www.adcci.gov.ae' },
          ]}
        />
      </Section>

      <Section title="TestimonialGrid" description="Quote grid in two registers. Default (`card`): honest monogram avatars on lifted surfaces — note surfaces the placeholder disclosure in-UI. `variant='bare'`: unboxed editorial pull-quotes straight on the page (big quote mark, larger quote, attribution), no box.">
        <TestimonialGrid
          header={{ eyebrow: 'Member voices', title: 'What members say' }}
          note="Placeholder quotes — real member testimonials are a HUMAN-TASK."
          items={[
            { quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.', name: 'Lorem Ipsum', role: 'Founder, Demo Co.', sector: 'Manufacturing' },
            { quote: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.', name: 'Dolor Sit', role: 'CEO, Example Group', sector: 'Logistics' },
            { quote: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.', name: 'Amet Consectetur', role: 'Director, Sample LLC', sector: 'Technology' },
          ]}
        />
        <TestimonialGrid
          variant="bare"
          header={{ eyebrow: 'Member voices', title: 'Unboxed pull-quotes (variant="bare")' }}
          items={[
            { quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.', name: 'Lorem Ipsum', role: 'Founder, Demo Co.' },
            { quote: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.', name: 'Dolor Sit', role: 'CEO, Example Group' },
            { quote: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.', name: 'Amet Consectetur', role: 'Director, Sample LLC' },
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
