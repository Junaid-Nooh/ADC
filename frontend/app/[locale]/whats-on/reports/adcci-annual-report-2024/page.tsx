import { getTranslations } from 'next-intl/server';
import { Download } from 'lucide-react';
import { DetailPageTemplate } from '@/components/templates';
import { ArticleBody, CoverCardGrid } from '@/components/blocks';
import type { CoverCardItem } from '@/components/blocks';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import SectionHeader from '@/components/SectionHeader';

// Atmospheric stand-ins — bespoke report cover art + PDF to be supplied (HUMAN-TASK).
const HERO_IMAGE = '/images/arbitrateAD/arbitrate-about-1.png';
const RELATED_COVERS = ['/images/about/about-page-01.png', '/images/about/about-page-02.png', '/images/arbitrateAD/world-map.png'];
// Placeholder download target — the real report PDF is a HUMAN-TASK.
const DOWNLOAD_HREF = 'https://www.adcci.gov.ae';

export default async function ReportDetailPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'reports' });
  const L = (p: string) => `/${locale}${p}`;
  const listHref = L('/whats-on/reports');

  const related: CoverCardItem[] = [1, 2, 3].map((i, idx) => ({
    id: `r${i}`,
    title: t(`r${i}Title`),
    type: t(`r${i}Type`),
    date: t(`r${i}Date`),
    pageCount: t(`r${i}Pages`),
    image: RELATED_COVERS[idx % RELATED_COVERS.length],
    imageAlt: t(`r${i}Title`),
    href: listHref,
  }));

  return (
    <DetailPageTemplate
      hero={{
        title: t('r0Title'),
        body: t('r0Body'),
        imageSrc: HERO_IMAGE,
        imageLabel: t('detail.imageLabel'),
        breadcrumb: [{ label: t('hero.title'), href: listHref }, { label: t('r0Title') }],
      }}
    >
      <section className="page-x section-y-md">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <ArticleBody
              layout="flush"
              kicker={t('detail.kicker')}
              byline={t('detail.byline')}
              standfirst={t('detail.standfirst')}
              paragraphs={[t('detail.para0'), t('detail.para1'), t('detail.para2')]}
            />
          </div>

          <aside className="lg:col-span-4">
            <div className="flex flex-col gap-6 rounded-card bg-surface-raised p-8 shadow-card lg:sticky lg:top-28">
              <dl className="flex flex-col gap-4">
                {[
                  { k: t('detail.typeLabel'), v: t('detail.type') },
                  { k: t('detail.dateLabel'), v: t('detail.date') },
                  { k: t('detail.pagesLabel'), v: t('detail.pages') },
                ].map((row) => (
                  <div key={row.k} className="flex flex-col gap-1 border-b border-divider pb-3 last:border-b-0 last:pb-0">
                    <dt className="text-body-sm text-foreground-subtle">{row.k}</dt>
                    <dd className="text-body-md text-foreground">{row.v}</dd>
                  </div>
                ))}
              </dl>
              <Button variant="brand" size="md" href={DOWNLOAD_HREF} target="_blank" rel="noopener noreferrer">
                {t('detail.downloadCta')}
                <Download size={16} strokeWidth={1.75} />
              </Button>
              <TextLink href={listHref} direction="start" size="sm">
                {t('detail.backCta')}
              </TextLink>
            </div>
          </aside>
        </div>
      </section>

      {/* Keep exploring — a forward path of related reports */}
      <section className="page-x section-y-md">
        <SectionHeader size="lg" eyebrow={t('detail.relatedEyebrow')} title={t('detail.relatedTitle')} className="mb-12" />
        <CoverCardGrid bare items={related} readLinkLabel={t('featured.cta')} />
      </section>
    </DetailPageTemplate>
  );
}
