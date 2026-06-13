import Link from 'next/link';
import { Section } from '../_helpers';
import { getLocale } from 'next-intl/server';

const TEMPLATES = [
  {
    slug: 'detail',
    title: 'DetailPageTemplate',
    body: 'Hero + intro + content blocks + closing CTA + footer. Used for affiliate detail, programme detail, news article.',
  },
  {
    slug: 'listing',
    title: 'ListingPageTemplate',
    body: 'Hero + search/filters slot + card grid + pagination slot. Used for events, news, publications, directory.',
  },
  {
    slug: 'hub',
    title: 'HubPageTemplate',
    body: 'Hero + sticky anchor sub-nav + alternating feature sections + closing CTA. Used for affiliates-hub, programmes overview.',
  },
  {
    slug: 'form',
    title: 'FormPageTemplate',
    body: 'Hero + form slot + optional side panel. Used for contact, join/apply.',
  },
  {
    slug: 'membership-application',
    title: 'FormPageTemplate — multi-step application',
    body: 'The flagship multi-step membership form: Stepper + per-step validation + live summary panel + in-page success. Reusable pattern for any multi-step form.',
  },
  {
    slug: 'content',
    title: 'ContentPageTemplate',
    body: 'Hero + section children. Used for about, chairmans-message, vision-and-mission, leadership.',
  },
];

export default async function TemplatesIndexPage() {
  const locale = await getLocale();
  return (
    <Section title="Page templates" description="Live demos render each template with placeholder content.">
      <ul className="space-y-4">
        {TEMPLATES.map((t) => (
          <li key={t.slug} className="border border-divider rounded-card p-6">
            <Link
              href={`/${locale}/design-system/templates/${t.slug}`}
              className="text-display-3 font-medium hover:text-brand"
            >
              {t.title}
            </Link>
            <p className="text-body-md text-foreground-muted mt-2">{t.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
