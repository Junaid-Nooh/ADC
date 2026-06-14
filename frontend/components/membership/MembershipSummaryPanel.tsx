'use client';

import { useTranslations, useLocale } from 'next-intl';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import ReceiptPanel from '@/components/blocks/ReceiptPanel';
import { isMembershipTierId, DEFAULT_TIER_ID, getMembershipTier } from '@/lib/membership-tiers';
import { useMembershipForm } from './MembershipFormProvider';

/**
 * Live "Your selection" + "What to expect" + help panel for the Join page.
 * Reads the shared form state so the selected tier updates the moment it changes
 * in the form. Rendered into FormPageTemplate's sidePanelSlot.
 */
export default function MembershipSummaryPanel() {
  const t = useTranslations('membership.apply.summary');
  const tTiers = useTranslations('membership.tiers');
  const locale = useLocale();
  const { state, goTo } = useMembershipForm();

  const rawTier = state.values.tier;
  const tierId = isMembershipTierId(typeof rawTier === 'string' ? rawTier : undefined)
    ? (rawTier as 'standard' | 'advanced' | 'corporate')
    : DEFAULT_TIER_ID;
  const tierName = tTiers(`${tierId}.name`);
  const tierAbbr = getMembershipTier(tierId).abbr;

  return (
    <div className="lg:sticky lg:top-28 flex flex-col gap-6">
      {/* Selection + what-to-expect as a single elegant receipt surface */}
      <ReceiptPanel
        eyebrow={t('title')}
        title={tierName}
        badge={tierAbbr}
        caption={
          <>
            {t('annualFeeLabel')}: <span className="text-foreground-muted">{tTiers('priceTbc')}</span>
            <span className="block text-ui-sm mt-1">{tTiers('priceTbcNote')}</span>
          </>
        }
        stepsTitle={t('whatToExpectTitle')}
        steps={[0, 1, 2, 3].map((i) => ({ label: t(`e${i}`) }))}
        footerSlot={
          <TextLink size="sm" direction="end" onClick={() => goTo(0)}>
            {t('changeTier')}
          </TextLink>
        }
      />

      {/* What you'll need — sets document expectations from step 1, not step 3 */}
      <div className="px-2">
        <p className="text-ui-md text-foreground-subtle mb-4">{t('needTitle')}</p>
        <ul className="flex flex-col gap-2">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex items-start gap-2 text-body-sm text-foreground-muted">
              <span aria-hidden className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-brand/40" />
              {t(`need${i}`)}
            </li>
          ))}
        </ul>
      </div>

      {/* Help — a quiet brand-tinted accent surface, not a bordered box */}
      <div className="rounded-card bg-brand/5 p-6">
        <p className="text-body-sm font-medium text-foreground mb-2">{t('helpTitle')}</p>
        <p className="text-body-sm text-foreground-muted mb-4">{t('helpBody')}</p>
        <Button variant="outline-dark" size="sm" href={`/${locale}/contact`}>
          {t('helpCta')}
        </Button>
      </div>
    </div>
  );
}
