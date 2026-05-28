import Card from '../Card';
import SectionHeader from '../SectionHeader';
import Grid from '../primitives/Grid';

type CardVariant = 'service' | 'event' | 'news' | 'person' | 'affiliate' | 'business';

interface CardData {
  id: string;
  title: string;
  body?: string;
  badge?: string;
  eyebrow?: string;
  date?: string;
  location?: string;
  imageLabel?: string;
  href?: string;
  ctaLabel?: string;
  name?: string;
  role?: string;
}

interface CardGridProps {
  header?: { eyebrow?: string; title: string; body?: string };
  items: CardData[];
  variant?: CardVariant;
  columns?: 2 | 3 | 4;
}

export default function CardGrid({
  header,
  items,
  variant = 'service',
  columns = 3,
}: CardGridProps) {
  return (
    <section className="page-x section-y-md">
      {header && (
        <div className="mb-10">
          <SectionHeader {...header} />
        </div>
      )}
      <Grid cols={1} mdCols={2} lgCols={columns} gap={8}>
        {items.map((item) => (
          <Card key={item.id} variant={variant} {...item} />
        ))}
      </Grid>
    </section>
  );
}
