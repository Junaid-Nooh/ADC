import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Card from '@/components/Card';

export default async function PastEventsPage() {
  const t = await getTranslations('events');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('past.eyebrow')}
        title={t('past.title')}
        size="sm"
        imageLabel="Past Events"
      />

      <section className="relative page-x py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {Array.from({ length: 9 }).map((_, i) => (
            <Card
              key={i}
              variant="event"
              badge="Past Event"
              title={`Past Event ${i + 1}`}
              date="2024–2025"
              location="Abu Dhabi"
              imageLabel="Past Event"
              href="/whats-on/events"
            />
          ))}
        </div>
      </section>

      <ClosingCTASection
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
        secondaryCta={{ label: t('upcoming.cta'), href: '/whats-on/events/upcoming' }}
      />

      <Footer />
    </>
  );
}
