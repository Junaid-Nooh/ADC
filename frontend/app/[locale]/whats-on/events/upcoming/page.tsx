import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Card from '@/components/Card';

export default async function UpcomingEventsPage() {
  const t = await getTranslations('events');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('upcoming.eyebrow')}
        title={t('upcoming.title')}
        size="sm"
        imageLabel="Upcoming Events"
      />

      <section className="relative page-x py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[0, 1, 2, 3].map((i) => (
            <Card
              key={i}
              variant="event"
              badge={t(`e${i}Type` as Parameters<typeof t>[0])}
              title={t(`e${i}Title` as Parameters<typeof t>[0])}
              date={t(`e${i}Date` as Parameters<typeof t>[0])}
              location={t(`e${i}Location` as Parameters<typeof t>[0])}
              imageLabel="Event"
              href="/whats-on/events"
            />
          ))}
        </div>
      </section>

      <ClosingCTASection
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
        secondaryCta={{ label: t('cta.calendarCta'), href: '/events' }}
      />

      <Footer />
    </>
  );
}
