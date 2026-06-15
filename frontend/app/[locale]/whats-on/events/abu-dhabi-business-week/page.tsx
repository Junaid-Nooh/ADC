import { getTranslations } from 'next-intl/server';
import { DetailPageTemplate } from '@/components/templates';
import { ArticleBody, EditorialIndex, EventDetailMeta } from '@/components/blocks';
import type { EditorialIndexItem } from '@/components/blocks';
import Card from '@/components/Card';
import ScrollCarousel from '@/components/primitives/ScrollCarousel';
import SectionHeader from '@/components/SectionHeader';
import TextLink from '@/components/TextLink';
import { getEditorialDetail } from '@/lib/editorial-variants';

// Atmospheric stand-ins — real ADCCI event photography to be supplied (HUMAN-TASK).
const EVENT_IMAGES = [
  '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png',
  '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
  '/images/arbitrateAD/events/event-business-connect-london-118928.png',
  '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png',
];

// Placeholder canonical URL for share intents — real public URL pending (HUMAN-TASK).
const SHARE_URL = 'https://www.adcci.gov.ae';

export default async function EventDetailPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const detail = getEditorialDetail('events');
  const t = await getTranslations({ locale, namespace: 'events' });

  const eventsHref = `/${locale}/whats-on/events`;
  const detailHref = `/${locale}/whats-on/events/abu-dhabi-business-week`;

  // Programme — four days rendered as a date-anchored editorial agenda.
  const programme: EditorialIndexItem[] = [0, 1, 2, 3].map((i) => {
    const [primary, secondary] = t(`programme.d${i}Time`).split('·').map((s) => s.trim());
    return {
      dateBlock: { primary, secondary },
      title: t(`programme.d${i}Title`),
      body: t(`programme.d${i}Body`),
    };
  });

  // Related — the other upcoming events as a forward path out of the detail page.
  const related = [1, 2, 3].map((i) => ({
    id: `e${i}`,
    badge: t(`e${i}Type`),
    title: t(`e${i}Title`),
    date: t(`e${i}Date`),
    location: t(`e${i}Location`),
    imageSrc: EVENT_IMAGES[i % EVENT_IMAGES.length],
    href: detailHref,
  }));

  const enc = encodeURIComponent(SHARE_URL);
  const share = detail.share
    ? {
        label: t('detail.share.label'),
        items: [
          { network: t('detail.share.linkedin'), href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc}` },
          { network: t('detail.share.x'), href: `https://twitter.com/intent/tweet?url=${enc}` },
          { network: t('detail.share.email'), href: `mailto:?body=${enc}` },
        ],
      }
    : undefined;

  return (
    <DetailPageTemplate
      hero={{
        title: t('detail.title'),
        body: t('detail.standfirst'),
        imageSrc: '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png',
        imageLabel: 'Abu Dhabi Business Week',
        breadcrumb: [
          { label: t('hero.title'), href: eventsHref },
          { label: t('detail.title') },
        ],
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.joinCta'), href: `/${locale}/membership` },
        secondaryCta: { label: t('cta.calendarCta'), href: `/${locale}/whats-on/events/upcoming` },
      }}
    >
      <section className="page-x section-y-md">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Recap / about — shared long-form treatment (same block as News) */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <ArticleBody
              layout="flush"
              kicker={t('detail.kicker')}
              standfirst={t('detail.standfirst')}
              byline={t('detail.byline')}
              share={share}
              paragraphs={[t('detail.para0'), t('detail.para1'), t('detail.para2')]}
              pullQuote={t('detail.pullQuote')}
            />
            <div>
              <TextLink href={eventsHref} direction="start">
                {t('detail.backCta')}
              </TextLink>
            </div>
          </div>

          {/* Registration rail — rendered only for the event detail variant (metaRail) */}
          {detail.metaRail === 'event' && (
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <EventDetailMeta
                  variant="upcoming"
                  title={t('detail.metaTitle')}
                  dateLabel={t('detail.dateLabel')}
                  timeLabel={t('detail.timeLabel')}
                  venueLabel={t('detail.venueLabel')}
                  date={t('detail.date')}
                  time={t('detail.time')}
                  venue={t('detail.venue')}
                  registerLabel={t('detail.registerCta')}
                  registerHref={`/${locale}/contact`}
                  calendarLabel={t('detail.calendarCta')}
                  calendarHref={`/${locale}/contact`}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Programme — day-by-day agenda */}
      <EditorialIndex
        header={{ eyebrow: t('programme.eyebrow'), title: t('programme.title') }}
        ordinalMode="date"
        items={programme}
      />

      {/* Related — forward path (relatedSource from the detail variant) */}
      {detail.relatedSource !== 'none' && (
      <section className="page-x section-y-md overflow-hidden">
        <SectionHeader size="lg" eyebrow={t('related.eyebrow')} title={t('related.title')} className="mb-12" />
        <ScrollCarousel>
          {related.map((ev) => (
            <div key={ev.id} className="shrink-0 snap-start carousel-item-process">
              <Card
                variant="event"
                imageSrc={ev.imageSrc}
                imageLabel={ev.title}
                badge={ev.badge}
                title={ev.title}
                date={ev.date}
                location={ev.location}
                href={ev.href}
              />
            </div>
          ))}
        </ScrollCarousel>
      </section>
      )}
    </DetailPageTemplate>
  );
}
