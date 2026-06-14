import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import CTABanner from '@/components/blocks/CTABanner';
import FaqsSection from './FaqsSection';

export default async function FaqsPage() {
  const t = await getTranslations('faqs');

  const allFaqs = {
    membership: [
      { question: t('membership.q0'), answer: t('membership.a0') },
      { question: t('membership.q1'), answer: t('membership.a1') },
      { question: t('membership.q2'), answer: t('membership.a2') },
      { question: t('membership.q3'), answer: t('membership.a3') },
    ],
    services: [
      { question: t('services.q0'), answer: t('services.a0') },
      { question: t('services.q1'), answer: t('services.a1') },
      { question: t('services.q2'), answer: t('services.a2') },
    ],
    events: [
      { question: t('events.q0'), answer: t('events.a0') },
      { question: t('events.q1'), answer: t('events.a1') },
    ],
    general: [
      { question: t('general.q0'), answer: t('general.a0') },
    ],
  };

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="FAQs"
      />

      <FaqsSection
        cats={{
          all: t('cats.all'),
          membership: t('cats.membership'),
          services: t('cats.services'),
          events: t('cats.events'),
          general: t('cats.general'),
        }}
        allFaqs={allFaqs}
        searchEyebrow={t('search.eyebrow')}
        searchPlaceholder={t('search.placeholder')}
        searchHint={t('search.hint')}
      />

      <CTABanner
        eyebrow={t('cta.eyebrow')}
        title={t('cta.title')}
        body={t('cta.body')}
        primaryCta={{ label: t('cta.contactCta'), href: '/contact' }}
        secondaryCta={{ label: t('cta.memberCta'), href: '/membership' }}
        variant="light"
      />

      <Footer />
    </>
  );
}
