import { getTranslations } from 'next-intl/server';
import FormPageTemplate from '@/components/templates/FormPageTemplate';
import { MembershipFormProvider } from '@/components/membership/MembershipFormProvider';
import MembershipApplicationForm from '@/components/membership/MembershipApplicationForm';
import MembershipSummaryPanel from '@/components/membership/MembershipSummaryPanel';
import { DEFAULT_TIER_ID } from '@/lib/membership-tiers';

interface Props {
  params: Promise<{ locale: string }>;
}

/**
 * Design-system demo of the flagship multi-step application pattern hosted in
 * FormPageTemplate: Stepper + per-step validation + live summary panel + in-page
 * success. This is the same composition the live /membership/join page uses.
 */
export default async function MembershipApplicationTemplateDemo({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'membership.apply' });

  return (
    <MembershipFormProvider initialTier={DEFAULT_TIER_ID}>
      <FormPageTemplate
        hero={{
          eyebrow: t('hero.eyebrow'),
          title: t('hero.title'),
          body: t('hero.body'),
          imageLabel: t('hero.imageLabel'),
        }}
        formSlot={<MembershipApplicationForm />}
        sidePanelSlot={<MembershipSummaryPanel />}
      />
    </MembershipFormProvider>
  );
}
