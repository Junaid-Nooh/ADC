import { getTranslations } from 'next-intl/server';
import { DetailPageTemplate } from '@/components/templates';
import { ArticleBody } from '@/components/blocks';
import Card from '@/components/Card';
import ScrollCarousel from '@/components/primitives/ScrollCarousel';
import SectionHeader from '@/components/SectionHeader';
import TextLink from '@/components/TextLink';
import { getEditorialDetail } from '@/lib/editorial-variants';

// Atmospheric stand-ins — real newsroom imagery to be supplied (HUMAN-TASK).
const NEWS_IMAGES = [
  '/images/arbitrateAD/world-map.png',
  '/images/arbitrateAD/arbitrate-about-1.png',
  '/images/arbitrateAD/arbitrate-about-2.png',
];

// Placeholder canonical URL for share intents — real public URL pending (HUMAN-TASK).
const SHARE_URL = 'https://www.adcci.gov.ae';

export default async function NewsArticlePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const detail = getEditorialDetail('news');
  const t = await getTranslations({ locale, namespace: 'news' });

  const newsHref = `/${locale}/whats-on/media/news`;
  const articleHref = `/${locale}/whats-on/media/news/adcci-singapore-mou`;

  // Related — the other stories as a forward path out of the article.
  const related = [1, 2, 3].map((i) => ({
    id: `n${i}`,
    badge: t(`n${i}Type`),
    title: t(`n${i}Title`),
    date: t(`n${i}Date`),
    imageSrc: NEWS_IMAGES[(i - 1) % NEWS_IMAGES.length],
    href: articleHref,
  }));

  const enc = encodeURIComponent(SHARE_URL);
  const share = detail.share
    ? {
        label: t('article.share.label'),
        items: [
          { network: t('article.share.linkedin'), href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc}` },
          { network: t('article.share.x'), href: `https://twitter.com/intent/tweet?url=${enc}` },
          { network: t('article.share.email'), href: `mailto:?body=${enc}` },
        ],
      }
    : undefined;

  return (
    <DetailPageTemplate
      hero={{
        title: t('n0Title'),
        body: t('n0Body'),
        imageSrc: '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png',
        imageLabel: 'Press Release',
        breadcrumb: [
          { label: t('hero.eyebrow'), href: newsHref },
          { label: t('n0Title') },
        ],
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.joinCta'), href: `/${locale}/membership` },
        secondaryCta: { label: t('cta.pressEmail'), href: `/${locale}/contact` },
      }}
    >
      <ArticleBody
        kicker={t('article.kicker')}
        byline={t('article.byline')}
        share={share}
        standfirst={t('article.standfirst')}
        paragraphs={[t('article.para0'), t('article.para1'), t('article.para2')]}
        pullQuote={t('article.pullQuote')}
      />

      <div className="page-x pb-16 lg:pb-24">
        <TextLink href={newsHref} direction="start">
          {t('article.backCta')}
        </TextLink>
      </div>

      {/* Related — forward path (relatedSource from the detail variant) */}
      {detail.relatedSource !== 'none' && (
        <section className="page-x section-y-md overflow-hidden">
          <SectionHeader size="lg" eyebrow={t('related.eyebrow')} title={t('related.title')} className="mb-12" />
          <ScrollCarousel>
            {related.map((n) => (
              <div key={n.id} className="shrink-0 snap-start carousel-item-process">
                <Card
                  variant="news"
                  imageSrc={n.imageSrc}
                  imageLabel={n.title}
                  badge={n.badge}
                  title={n.title}
                  date={n.date}
                  href={n.href}
                />
              </div>
            ))}
          </ScrollCarousel>
        </section>
      )}
    </DetailPageTemplate>
  );
}
