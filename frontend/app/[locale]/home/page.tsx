import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTABanner from '@/components/blocks/CTABanner';
import StatsBar from '@/components/blocks/StatsBar';
import Card from '@/components/Card';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Button from '@/components/Button';
import HomeTabSection from './HomeTabSection';

export default async function HomePage() {
  const t = await getTranslations('home');
  const tNav = await getTranslations('nav');

  return (
    <>
      <Navbar />

      {/* Hero */}
      <PageHero
        title={t('hero.title')}
        cta={{ label: t('hero.cta'), href: '/about' }}
        size="full"
        imageLabel="Abu Dhabi City — Full Bleed"
      />

      {/* About 2-col */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <ImagePlaceholder className="h-[520px] rounded-lg" label="About ADCCI" />
          <div>
            <SectionHeader
              eyebrow={t('about.eyebrow')}
              title={t('about.title')}
              body={t('about.body')}
            />
            <Button variant="outline-dark" size="md" href="/about" className="mt-8">
              {t('about.cta')}
            </Button>
          </div>
        </div>
      </section>

      {/* Services 4-col */}
      <section className="relative py-24 border-b border-black/8">
        <div className="page-x mb-10">
          <SectionHeader eyebrow={t('services.eyebrow')} title={t('services.title')} />
        </div>
        <div className="page-x grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-black/10">
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i} className={i === 0 ? 'pe-6' : i === 3 ? 'ps-6' : 'px-6'}>
              <Card
                badge={t(`services.s${i}Badge`)}
                title={t(`services.s${i}Title`)}
                body={t(`services.s${i}Body`)}
                imageLabel={t(`services.s${i}Badge`)}
                href="/services"
              />
            </div>
          ))}
        </div>
        <div className="page-x mt-8">
          <Button variant="outline-dark" size="md" href="/services">
            {t('services.cta')}
          </Button>
        </div>
      </section>

      {/* Tab section — How We Support You */}
      <HomeTabSection />

      {/* Events 3-col */}
      <section className="relative page-x py-24 border-t border-black/8">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader eyebrow={t('events.eyebrow')} title={t('events.title')} />
          <Button variant="outline-dark" size="sm" href="/events">
            {t('events.cta')}
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <Card
              key={i}
              variant="event"
              badge="Event"
              title={`${tNav('whatsOn')} ${i + 1}`}
              date="May 2025"
              location="Abu Dhabi"
              href="/events"
              imageLabel="Event"
            />
          ))}
        </div>
      </section>

      {/* Stats bar */}
      <StatsBar
        variant="dark"
        stats={[
          { label: t('stats.s0Label'), value: t('stats.s0Value'), desc: t('stats.s0Desc') },
          { label: t('stats.s1Label'), value: t('stats.s1Value'), desc: t('stats.s1Desc') },
          { label: t('stats.s2Label'), value: t('stats.s2Value'), desc: t('stats.s2Desc') },
          { label: t('stats.s3Label'), value: t('stats.s3Value'), desc: t('stats.s3Desc') },
        ]}
      />

      {/* Network */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader
            eyebrow={t('network.eyebrow')}
            title={t('network.title')}
            body={t('network.body')}
          />
          <Button variant="outline-dark" size="sm" href="/network">
            {t('network.cta')}
          </Button>
        </div>
        {/* Logo marquee */}
        <div className="flex gap-4 overflow-x-auto pb-2">
          {['arbitrateAD', 'SKEA', 'ADYBC', 'ADBWC', 'EFA', 'ADSM & UAE Academy', 'ADFBC'].map((name) => (
            <div
              key={name}
              className="shrink-0 w-36 h-16 bg-black/5 border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-wider"
            >
              {name}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/join' }}
        secondaryCta={{ label: t('cta.servicesCta'), href: '/services' }}
      />

      <Footer />
    </>
  );
}
