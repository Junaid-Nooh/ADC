import { Section, Row, Label } from '../_helpers';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Badge from '@/components/Badge';
import Breadcrumb from '@/components/Breadcrumb';
import IconArrow from '@/components/IconArrow';
import Accordion from '@/components/Accordion';
import ImageAccordion from '@/components/blocks/ImageAccordion';
import Tabs from '@/components/Tabs';
import Carousel from '@/components/Carousel';
import { Input, Textarea, Select, FieldLabel, FieldError, FormField } from '@/components/form';
import MembershipComparison from '@/components/blocks/MembershipComparison';
import StepperDemo from './StepperDemo';

export default function ComponentsPage() {
  return (
    <>
      <Section title="Button" description="5 variants × 3 sizes. Token-aware. Renders as <Link> when href is provided.">
        <Label>Variants (md)</Label>
        <Row>
          <Button variant="outline-light">outline-light</Button>
          <Button variant="outline-dark">outline-dark</Button>
          <Button variant="brand">brand</Button>
          <Button variant="solid-dark">solid-dark</Button>
          <Button variant="solid-light">solid-light</Button>
        </Row>
        <div className="mt-6">
          <Label>Sizes (brand)</Label>
          <Row>
            <Button variant="brand" size="sm">Small</Button>
            <Button variant="brand" size="md">Medium</Button>
            <Button variant="brand" size="lg">Large</Button>
          </Row>
        </div>
      </Section>

      <Section title="Badge" description="Default, brand, dark, glass, category, and event-type variants.">
        <Row>
          <Badge>Default</Badge>
          <Badge variant="brand">Brand</Badge>
          <Badge variant="dark">Dark</Badge>
          <Badge variant="glass-light">Glass light</Badge>
          <Badge variant="glass-dark">Glass dark</Badge>
          <Badge variant="category">Category</Badge>
        </Row>
        <div className="mt-6">
          <Label>Event types</Label>
          <Row>
            <Badge variant="event-type" eventType="conference">Conference</Badge>
            <Badge variant="event-type" eventType="workshop">Workshop</Badge>
            <Badge variant="event-type" eventType="networking">Networking</Badge>
            <Badge variant="event-type" eventType="training">Training</Badge>
            <Badge variant="event-type" eventType="open-day">Open day</Badge>
          </Row>
        </div>
      </Section>

      <Section title="IconArrow" description="Auto-flips for RTL when direction is start/end.">
        <Row>
          <span className="inline-flex items-center gap-2 text-body-md">end <IconArrow direction="end" /></span>
          <span className="inline-flex items-center gap-2 text-body-md">start <IconArrow direction="start" /></span>
          <span className="inline-flex items-center gap-2 text-body-md">up <IconArrow direction="up" /></span>
          <span className="inline-flex items-center gap-2 text-body-md">down <IconArrow direction="down" /></span>
        </Row>
      </Section>

      <Section title="Breadcrumb">
        <Breadcrumb items={[
          { label: 'Home', href: '/' },
          { label: 'Network', href: '/network' },
          { label: 'arbitrateAD' },
        ]} />
      </Section>

      <Section title="Card" description="Variants: service, event, news, person, affiliate, business.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="service" title="Trade Documentation" body="Certificates of origin and attestations." badge="Service" />
          <Card variant="event" title="Innovation Forum 2026" body="Half-day forum on AI & SMEs." date="Mar 12" location="ADNEC" badge="Conference" />
          <Card variant="news" title="Q1 trade report published" body="Headline indicators rising 12%." date="Mar 04" badge="Insights" />
          <Card variant="person" title="—" name="Sara Al Hosani" role="Chairperson" body="Industry veteran, 20+ years experience." />
          <Card variant="affiliate" title="arbitrateAD" body="Dispute resolution and arbitration centre." eyebrow="Affiliate" badge="Arbitration" />
          <Card variant="business" title="Acme Trading LLC" body="Wholesale distribution & logistics." eyebrow="SME" badge="Trade" location="Abu Dhabi" />
        </div>
      </Section>

      <Section title="Accordion" description="Auto +/× icon rotation. Token-driven divider.">
        <Accordion items={[
          { question: 'How do I apply for membership?', answer: 'Complete the application form online; you will receive a response within 5 business days.' },
          { question: 'What documents are required?', answer: 'Trade licence, passport copy, and proof of business address.' },
          { question: 'Can I cancel my membership?', answer: 'Yes, with 30 days written notice prior to the renewal date.' },
        ]} />
      </Section>

      <Section title="ImageAccordion" description="Image panel crossfades as active item changes. Framer Motion height + opacity reveal. Primary CTA + optional TextLink secondary. No leading icon on primary button.">
        <ImageAccordion
          items={[
            {
              title: 'Institutional Arbitration',
              body: 'Arbitration administered through standard rules — providing binding resolution by appointed arbitrators. Suitable for commercial disputes of all scales.',
              features: ['Binding resolution under standard rules', 'Appointed arbitrators from international panel', 'Full administrative support throughout proceedings'],
              image: '/images/arbitratead-offerings.png',
              ctaLabel: 'Register New Case',
              secondaryLabel: 'Learn More',
              secondaryHref: '#',
            },
            {
              title: 'Ad-hoc Arbitration',
              body: 'Parties set their own arbitration rules — offering maximum flexibility for complex or cross-border disputes.',
              features: ['Party-defined procedural rules', 'Ideal for complex cross-border cases', 'Administrative support available on request'],
              image: '/images/arbitrateAD/arbitrate-about-1.png',
              ctaLabel: 'Request Info',
              secondaryLabel: 'Learn More',
              secondaryHref: '#',
            },
            {
              title: 'Mediation — Sharaka',
              body: 'Structured commercial mediation for faster, lower-cost dispute resolution without the formality of full arbitration proceedings.',
              features: ['Faster resolution than arbitration', 'Confidential, non-adversarial process', 'Certified commercial mediators'],
              image: '/images/arbitrateAD/arbitrate-about-2.png',
              ctaLabel: 'Register Mediation Case',
            },
          ]}
        />
      </Section>

      <Section title="Tabs" description="Horizontal and sidebar layouts. Token-aware active states. Replaces the legacy VisionMissionTab / OfferingsTab pattern.">
        <Label>Horizontal</Label>
        <Tabs
          tabs={[
            { id: 'one', label: 'Overview', content: <p className="text-body-md text-foreground-muted">Overview panel content.</p> },
            { id: 'two', label: 'Services', content: <p className="text-body-md text-foreground-muted">Services panel content.</p> },
            { id: 'three', label: 'Team', content: <p className="text-body-md text-foreground-muted">Team panel content.</p> },
          ]}
        />
        <div className="mt-12">
          <Label>Sidebar</Label>
          <Tabs
            layout="sidebar"
            tabs={[
              { id: 'one', label: 'Vision', content: <p className="text-body-md text-foreground-muted">Vision panel content.</p> },
              { id: 'two', label: 'Mission', content: <p className="text-body-md text-foreground-muted">Mission panel content.</p> },
            ]}
          />
        </div>
      </Section>

      <Section title="Carousel" description="Horizontal snap scroll. Logical-direction aware — try toggling locale.">
        <Carousel ariaLabel="Featured events" prevAriaLabel="Previous" nextAriaLabel="Next" itemWidth={300}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="snap-start shrink-0 w-72 border border-divider rounded-card overflow-hidden bg-card p-5"
            >
              <p className="text-ui-md text-foreground-subtle mb-2">Mar {i + 1} · ADNEC</p>
              <h4 className="text-heading-1 font-medium">Event title {i + 1}</h4>
            </div>
          ))}
        </Carousel>
      </Section>

      <Section title="Form fields" description="Input, Textarea, Select with FieldLabel and FieldError.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
          <div>
            <FieldLabel htmlFor="ds-name" required>Name</FieldLabel>
            <Input id="ds-name" placeholder="Enter your name" />
          </div>
          <div>
            <FieldLabel htmlFor="ds-email" required>Email</FieldLabel>
            <Input id="ds-email" type="email" placeholder="you@example.com" invalid />
            <FieldError message="Please enter a valid email." />
          </div>
          <div>
            <FieldLabel htmlFor="ds-tier">Membership tier</FieldLabel>
            <Select id="ds-tier">
              <option value="">Choose…</option>
              <option value="standard">Standard</option>
              <option value="advanced">Advanced</option>
              <option value="corporate">Corporate</option>
            </Select>
          </div>
          <div className="md:col-span-2">
            <FieldLabel htmlFor="ds-msg">Message</FieldLabel>
            <Textarea id="ds-msg" placeholder="How can we help?" />
          </div>
        </div>
      </Section>

      <Section title="FormField" description="Generic label + control + error/hint composite. Render-prop wires id, aria-invalid, and aria-describedby onto any control (Input, Select, Textarea, or a custom upload widget).">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
          <FormField id="ff-name" label="Name" required hint="As registered on your trade licence.">
            {(a) => <Input {...a} placeholder="Enter your name" />}
          </FormField>
          <FormField id="ff-email" label="Email" required error="Please enter a valid email address.">
            {(a) => <Input {...a} type="email" placeholder="you@example.com" />}
          </FormField>
        </div>
      </Section>

      <Section title="Stepper" description="Generic multi-step progress indicator. Animated layoutId active fill (spring; instant under reduced-motion). Visited steps are clickable. RTL-safe. Reused by the membership application form.">
        <StepperDemo />
      </Section>

      <Section title="MembershipComparison" description="Editorial tier comparison matrix (feature rows × tier columns) — the anti-SaaS replacement for a 3-up card grid. The recommended tier reads through a quiet brand-tinted column + badge; pricing is stated once in the header. Desktop renders a semantic table; mobile collapses to stacked per-tier panels. CTA hierarchy: one primary button (recommended) + text links.">
        <MembershipComparison
          eyebrow="Membership Tiers"
          title="Choose Your Membership"
          body="Pricing to be confirmed — contact the membership team for current rates."
          recommendedLabel="Recommended"
          includedAria="Included"
          notIncludedAria="Not included"
          caption="Membership tier comparison"
          tiers={[
            { id: 'standard', tagline: 'Standard', name: 'Standard Membership', description: 'Ideal for individual businesses, startups, and entrepreneurs.', recommended: false, ctaLabel: 'Apply — Standard', ctaHref: '#' },
            { id: 'advanced', tagline: 'Advanced', name: 'Advanced Membership', description: 'For growing businesses seeking deeper engagement.', recommended: true, ctaLabel: 'Apply — Advanced', ctaHref: '#' },
            { id: 'corporate', tagline: 'Corporate', name: 'Corporate Membership', description: 'For large enterprises seeking maximum engagement.', recommended: false, ctaLabel: 'Apply — Corporate', ctaHref: '#' },
          ]}
          groups={[
            {
              label: 'Core membership',
              features: [
                { label: 'Chamber membership certificate', included: { standard: true, advanced: true, corporate: true } },
                { label: 'Access to ADCCI events and networking', included: { standard: true, advanced: true, corporate: true } },
                { label: 'Publications and reports library', included: { standard: true, advanced: true, corporate: true } },
              ],
            },
            {
              label: 'Growth & engagement',
              features: [
                { label: 'Priority event registration', included: { standard: false, advanced: true, corporate: true } },
                { label: 'Access to matchmaking programmes', included: { standard: false, advanced: true, corporate: true } },
                { label: 'Dedicated account manager', included: { standard: false, advanced: true, corporate: true } },
              ],
            },
            {
              label: 'Enterprise & influence',
              features: [
                { label: 'Board-level engagement and roundtables', included: { standard: false, advanced: false, corporate: true } },
                { label: 'Custom research and sector reports', included: { standard: false, advanced: false, corporate: true } },
                { label: 'Dedicated advisory team', included: { standard: false, advanced: false, corporate: true } },
              ],
            },
          ]}
        />
      </Section>
    </>
  );
}
