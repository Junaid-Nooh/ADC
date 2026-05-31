import Accordion from '../Accordion';
import SectionHeader from '../SectionHeader';
import TextLink from '../TextLink';

interface FAQSectionProps {
  eyebrow?: string;
  title: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: { question: string; answer: string }[];
}

export default function FAQSection({
  eyebrow,
  title,
  body,
  ctaLabel,
  ctaHref,
  items,
}: FAQSectionProps) {
  return (
    <section className="page-x section-y-md">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionHeader eyebrow={eyebrow} title={title} body={body} />
          {ctaLabel && ctaHref && (
            <TextLink href={ctaHref} direction="end" size="md" className="mt-6">
              {ctaLabel}
            </TextLink>
          )}
        </div>
        <div className="lg:col-span-7">
          <Accordion items={items} />
        </div>
      </div>
    </section>
  );
}
