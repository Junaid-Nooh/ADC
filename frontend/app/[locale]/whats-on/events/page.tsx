import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Card from '@/components/Card';
import Button from '@/components/Button';

const EVENTS = [0, 1, 2, 3] as const;

export default async function EventsPage() {
  const t = await getTranslations('events');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="ADCCI Events"
      />

      {/* Filter bar */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-black/8 page-x flex gap-3 overflow-x-auto py-4">
        {(['all', 'conferences', 'workshops', 'missions', 'networking', 'webinars'] as const).map((f) => (
          <button
            key={f}
            className="text-[13px] px-4 py-1.5 rounded-full border border-black/15 text-black/60 hover:text-black whitespace-nowrap transition-colors"
          >
            {t(`filter.${f}`)}
          </button>
        ))}
      </div>

      {/* Upcoming events */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader eyebrow={t('upcoming.eyebrow')} title={t('upcoming.title')} />
          <Button variant="outline-dark" size="sm" href="/whats-on/events/upcoming">
            {t('upcoming.cta')}
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {EVENTS.map((i) => (
            <Card
              key={i}
              variant="event"
              badge={t(`e${i}Type`)}
              title={t(`e${i}Title`)}
              date={t(`e${i}Date`)}
              location={t(`e${i}Location`)}
              imageLabel={t(`e${i}Type`)}
              href="/whats-on/events"
            />
          ))}
        </div>
      </section>

      {/* Past events */}
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader eyebrow={t('past.eyebrow')} title={t('past.title')} />
          <Button variant="outline-dark" size="sm" href="/whats-on/events/past">
            {t('past.cta')}
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <Card
              key={i}
              variant="event"
              badge="Past"
              title={`Past Event ${i + 1}`}
              date="2025"
              location="Abu Dhabi"
              imageLabel="Past Event"
              href="/whats-on/events/past"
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
