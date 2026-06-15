import { getTranslations } from 'next-intl/server';
import FormPageTemplate from '@/components/templates/FormPageTemplate';
import SectionHeader from '@/components/SectionHeader';
import TextLink from '@/components/TextLink';
import FadeUp from '@/components/primitives/FadeUp';
import ContactForm from '@/components/contact/ContactForm';
import ContactMapLoader from '@/components/contact/ContactMapLoader';
import type { MapOffice } from '@/components/contact/ContactMap';

// Approximate office coordinates — exact pins are flagged in HUMAN-TASKS.md.
const OFFICE_COORDS: Record<string, { lng: number; lat: number }> = {
  hq: { lng: 54.3573, lat: 24.4871 }, // Abu Dhabi Chamber Tower, Corniche
  eastern: { lng: 55.727, lat: 24.2336 }, // Al Ain — Jimi area
  western: { lng: 53.705, lat: 23.6566 }, // Al Dhafra — Zayed City
};

const mapsHref = (lng: number, lat: number) =>
  `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

export default async function ContactPage() {
  const t = await getTranslations('contact');

  const offices = [
    { id: 'hq', region: t('locations.hqRegion'), city: t('locations.hqCity'), address: t('locations.hqAddress'), email: t('locations.hqEmail'), sub: null },
    { id: 'eastern', region: t('locations.easternRegion'), city: t('locations.easternCity'), address: t('locations.easternAddress'), email: t('locations.easternEmail'), sub: t('locations.easternSub') },
    { id: 'western', region: t('locations.westernRegion'), city: t('locations.westernCity'), address: t('locations.westernAddress'), email: t('locations.westernEmail'), sub: t('locations.westernSub') },
  ].map((o) => ({ ...o, ...OFFICE_COORDS[o.id] }));

  const sharedPhone = t('locations.phone');

  const mapOffices: MapOffice[] = offices.map((o) => ({
    id: o.id,
    name: `${o.region} · ${o.city}`,
    address: o.address.replace(/\n/g, ', '),
    lng: o.lng,
    lat: o.lat,
  }));

  // Structured data — NAP consistent with the verified chamber details.
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Abu Dhabi Chamber of Commerce and Industry',
      url: 'https://www.abudhabichamber.ae',
      email: 'contact.us@adcci.gov.ae',
      telephone: '+971800555',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Abu Dhabi Chamber Tower, Corniche Road',
        postOfficeBoxNumber: '662',
        addressLocality: 'Abu Dhabi',
        addressCountry: 'AE',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: t('header.title'),
      url: 'https://www.abudhabichamber.ae/contact',
    },
  ];

  const infoRows = [
    { label: t('info.officeLabel'), content: t('info.officeAddress'), href: undefined },
    { label: t('info.phoneLabel'), content: t('info.phone'), href: `tel:${t('info.phone').replace(/\s/g, '')}` },
    { label: t('info.emailLabel'), content: t('info.email'), href: `mailto:${t('info.email')}` },
    { label: t('info.hoursLabel'), content: t('info.hours'), href: undefined },
  ];

  const sidePanelSlot = (
    // Sticky wrapper outside FadeUp so the transform doesn't break position:sticky.
    <div className="lg:sticky lg:top-28">
    <FadeUp className="rounded-card bg-surface shadow-card p-8" delay={0.1}>
      <h2 className="text-display-2 text-foreground mb-2">{t('info.title')}</h2>
      <p className="text-body-md text-foreground-muted mb-8">{t('info.intro')}</p>
      <dl className="flex flex-col gap-6">
        {infoRows.map((row) => (
          <div key={row.label}>
            <dt className="text-ui-md text-foreground-subtle mb-1">{row.label}</dt>
            <dd className="text-body-md text-foreground whitespace-pre-line">
              {row.href ? (
                <a
                  href={row.href}
                  className="hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                >
                  {row.content}
                </a>
              ) : (
                row.content
              )}
            </dd>
          </div>
        ))}
      </dl>
    </FadeUp>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FormPageTemplate
        hero={{
          title: t('header.title'),
          body: t('header.intro'),
          imageSrc: '/images/placeholder-hero.png',
        }}
        formSlot={<ContactForm />}
        sidePanelSlot={sidePanelSlot}
      >
        {/* Map + regional office cards */}
        <section className="page-x section-y-md">
          <SectionHeader
            eyebrow={t('locations.eyebrow')}
            title={t('locations.title')}
            body={t('locations.intro')}
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ContactMapLoader
              offices={mapOffices}
              ariaLabel={t('locations.mapAriaLabel')}
              className="h-[420px] lg:h-[640px] lg:sticky lg:top-28"
            />

            <div className="flex flex-col gap-6">
              {offices.map((office) => (
                <FadeUp
                  key={office.id}
                  as="article"
                  className="rounded-card bg-surface shadow-card hover:shadow-card-hover transition-shadow p-8"
                >
                  <p className="text-ui-md text-foreground-subtle mb-1">{office.region}</p>
                  <h3 className="text-display-3 text-foreground mb-4">{office.city}</h3>
                  <p className="text-body-md text-foreground-muted whitespace-pre-line">{office.address}</p>

                  {office.sub && (
                    <p className="text-body-sm text-foreground-subtle mt-4">
                      <span className="font-medium">{t('locations.subLabel')}:</span> {office.sub}
                    </p>
                  )}

                  <dl className="mt-4 flex flex-col gap-1 text-body-sm">
                    <div className="flex gap-2">
                      <dt className="text-foreground-subtle">{t('locations.phoneLabel')}:</dt>
                      <dd>
                        <a
                          href={`tel:${sharedPhone.replace(/\s/g, '')}`}
                          className="text-foreground hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm"
                        >
                          {sharedPhone}
                        </a>
                      </dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-foreground-subtle">{t('locations.emailLabel')}:</dt>
                      <dd>
                        <a
                          href={`mailto:${office.email}`}
                          className="text-foreground hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-sm break-all"
                        >
                          {office.email}
                        </a>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4">
                    <TextLink
                      href={mapsHref(office.lng, office.lat)}
                      size="sm"
                      direction="northeast"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t('locations.openInMaps')}
                    </TextLink>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      </FormPageTemplate>
    </>
  );
}
