import StoryRowIndex from "./StoryRowIndex";

export interface ImpactStoryItem {
  id: string;
  category: string;
  headline: string;
  imageSrc: string;
  href: string;
}

interface HomeImpactStoriesSectionProps {
  eyebrow?: string;
  title: string;
  cta?: string;
  ctaHref?: string;
  items: ImpactStoryItem[];
}

/**
 * Homepage impact strip ("Real Business. Real Results.") — a thin adapter over the
 * shared {@link StoryRowIndex}. Maps each story's `category` to the row's leading
 * label and paints `bg-surface z-[20]` so the strip covers the global line track.
 */
export default function HomeImpactStoriesSection({
  eyebrow,
  title,
  cta,
  ctaHref,
  items,
}: HomeImpactStoriesSectionProps) {
  return (
    <StoryRowIndex
      className="relative z-[20] bg-surface"
      header={{ eyebrow, title }}
      cta={cta ? { label: cta, href: ctaHref } : undefined}
      items={items.map((i) => ({
        id: i.id,
        label: i.category,
        headline: i.headline,
        imageSrc: i.imageSrc,
        href: i.href,
      }))}
    />
  );
}
