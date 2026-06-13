import { getTranslations } from 'next-intl/server';
import FormPageTemplate from '@/components/templates/FormPageTemplate';
import FAQSection from '@/components/blocks/FAQSection';
import CTABanner from '@/components/blocks/CTABanner';
import { MembershipFormProvider } from '@/components/membership/MembershipFormProvider';
import MembershipApplicationForm from '@/components/membership/MembershipApplicationForm';
import MembershipSummaryPanel from '@/components/membership/MembershipSummaryPanel';
import { DEFAULT_TIER_ID, isMembershipTierId } from '@/lib/membership-tiers';

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function MembershipJoinPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { tier } = await searchParams;
  const initialTier = isMembershipTierId(tier) ? tier : DEFAULT_TIER_ID;

  const t = await getTranslations({ locale, namespace: 'membership' });
  const faqItems = [0, 1, 2, 3, 4].map((i) => ({ question: t(`faqs.q${i}`), answer: t(`faqs.a${i}`) }));

  return (
    <MembershipFormProvider initialTier={initialTier}>
      <FormPageTemplate
        hero={{
          eyebrow: t('apply.hero.eyebrow'),
          title: t('apply.hero.title'),
          body: t('apply.hero.body'),
          imageLabel: t('apply.hero.imageLabel'),
        }}
        formSlot={<MembershipApplicationForm />}
        sidePanelSlot={<MembershipSummaryPanel />}
      >
        <FAQSection eyebrow={t('faqs.eyebrow')} title={t('faqs.title')} items={faqItems} />
        <CTABanner
          eyebrow={t('cta.eyebrow')}
          title={t('cta.title')}
          body={t('cta.body')}
          primaryCta={{ label: t('cta.primaryCta'), href: `/${locale}/membership/join` }}
          secondaryCta={{ label: t('cta.secondaryCta'), href: `/${locale}/contact` }}
          variant="dark"
        />
      </FormPageTemplate>
    </MembershipFormProvider>
  );
}
