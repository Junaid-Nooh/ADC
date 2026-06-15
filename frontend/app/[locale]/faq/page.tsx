import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import FaqsSection from './FaqsSection';

export default async function FaqsPage() {
  const t = await getTranslations('faqs');

  const items = [
    { question: t('membership.q0'), answer: t('membership.a0'), facets: { category: [t('cats.membership')] } },
    { question: t('membership.q1'), answer: t('membership.a1'), facets: { category: [t('cats.membership')] } },
    { question: t('membership.q2'), answer: t('membership.a2'), facets: { category: [t('cats.membership')] } },
    { question: t('membership.q3'), answer: t('membership.a3'), facets: { category: [t('cats.membership')] } },
    { question: t('services.q0'),   answer: t('services.a0'),   facets: { category: [t('cats.services')]   } },
    { question: t('services.q1'),   answer: t('services.a1'),   facets: { category: [t('cats.services')]   } },
    { question: t('services.q2'),   answer: t('services.a2'),   facets: { category: [t('cats.services')]   } },
    { question: t('events.q0'),     answer: t('events.a0'),     facets: { category: [t('cats.events')]     } },
    { question: t('events.q1'),     answer: t('events.a1'),     facets: { category: [t('cats.events')]     } },
    { question: t('general.q0'),    answer: t('general.a0'),    facets: { category: [t('cats.general')]    } },
  ];

  return (
    <>
      <Navbar />

      <PageHero
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageSrc="/images/home/support-bg.png"
      />

      <div className="relative z-[20] bg-surface">
        <FaqsSection
          allLabel={t('cats.all')}
          filterLabel={t('cats.filterLabel')}
          items={items}
        />

        <ClosingCTASection
          eyebrow={t('cta.eyebrow')}
          title={t('cta.title')}
          body={t('cta.body')}
          primaryCta={{ label: t('cta.contactCta'), href: '/contact' }}
          secondaryCta={{ label: t('cta.memberCta'), href: '/membership' }}
        />

        <Footer />
      </div>
    </>
  );
}
