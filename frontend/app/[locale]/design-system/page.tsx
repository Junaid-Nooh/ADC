import Link from 'next/link';
import { getLocale } from 'next-intl/server';

const SECTIONS = [
  {
    slug: 'tokens',
    title: 'Tokens',
    body: 'Colors, typography, spacing, radii, blur, shadow, motion — the design system primitives.',
  },
  {
    slug: 'primitives',
    title: 'Primitives',
    body: 'Container, Section, Stack, Grid, Spacer — token-aware layout building blocks.',
  },
  {
    slug: 'components',
    title: 'Components',
    body: 'Button, Card, Badge, Accordion, Tabs, Carousel, Breadcrumb, form fields, IconArrow.',
  },
  {
    slug: 'blocks',
    title: 'Blocks',
    body: 'Named compositions that drop into wireframe slots — PageHero, FAQSection, NewsletterBlock, LogoMarquee, CalendarGrid, ProgrammeStrip, and more.',
  },
  {
    slug: 'templates',
    title: 'Templates',
    body: 'Page-level shells — Detail, Listing, Hub, Form, Content. Combine hero, blocks and footer.',
  },
];

export default async function DesignSystemHome() {
  const locale = await getLocale();
  return (
    <div className="page-x section-y-md">
      <h1 className="text-display-1 mb-4">Design System</h1>
      <p className="text-body-lg font-light text-foreground-muted max-w-2xl mb-12">
        A live, dev-only reference. Toggle locale in the header to flip between LTR and RTL — every
        primitive, component, block and template should render correctly in both.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SECTIONS.map((s) => (
          <Link
            key={s.slug}
            href={`/${locale}/design-system/${s.slug}`}
            className="block border border-divider rounded-card p-6 hover:border-foreground transition-colors"
          >
            <h2 className="text-display-3 font-medium mb-2">{s.title}</h2>
            <p className="text-body-md text-foreground-muted">{s.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
