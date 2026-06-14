import SectionHeader from '../SectionHeader';
import ImageAccordion, { type ImageAccordionItem } from './ImageAccordion';

export interface HubOfferingsSectionProps {
  header: { eyebrow?: string; title: string; body?: string };
  items: ImageAccordionItem[];
}

/**
 * The hub "ways we help" services section: a SectionHeader above an ImageAccordion
 * (shared crossfading image left, expandable items right). Generalises the arbitrateAD
 * OfferingsTab pattern so every /grow hub presents its services identically.
 */
export default function HubOfferingsSection({ header, items }: HubOfferingsSectionProps) {
  return (
    <section className="relative page-x section-y-md">
      <SectionHeader
        eyebrow={header.eyebrow}
        title={header.title}
        body={header.body}
        size="xl"
        className="mb-12"
      />
      <ImageAccordion items={items} />
    </section>
  );
}
