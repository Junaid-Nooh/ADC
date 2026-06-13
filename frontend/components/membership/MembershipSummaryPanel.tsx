'use client';

import { useTranslations, useLocale } from 'next-intl';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import { isMembershipTierId, DEFAULT_TIER_ID } from '@/lib/membership-tiers';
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
  const tierTagline = tTiers(`${tierId}.tagline`);

  return (
    <div className="lg:sticky lg:top-28 flex flex-col gap-6">
      {/* Your selection */}
      <div className="rounded-card border border-divider bg-surface p-6">
        <p className="text-ui-md text-foreground-subtle mb-4">{t('title')}</p>
        <div className="flex items-center gap-3 mb-4">
          <span className="flex items-center justify-center w-11 h-11 rounded-card bg-brand text-surface text-ui-md font-medium uppercase">
            {tierTagline.slice(0, 3)}
          </span>
          <span className="flex flex-col">
            <span className="text-body-md font-medium text-foreground">{tierName}</span>
            <span className="text-ui-md text-foreground-subtle">{t('annualFeeLabel')}</span>
          </span>
        </div>
        <div className="rounded-card bg-scrim-5 p-4 mb-4">
          <p className="text-ui-md text-foreground-subtle mb-1">{t('annualFeeLabel')}</p>
          <p className="text-body-lg font-medium text-brand">{tTiers('priceTbc')}</p>
          <p className="text-ui-sm text-foreground-subtle mt-1">{tTiers('priceTbcNote')}</p>
        </div>
        <TextLink size="sm" direction="end" onClick={() => goTo(0)}>
          {t('changeTier')}
        </TextLink>
      </div>

      {/* What to expect */}
      <div className="rounded-card border border-divider bg-surface p-6">
        <p className="text-ui-md text-foreground-subtle mb-4">{t('whatToExpectTitle')}</p>
        <ol className="flex flex-col gap-4">
          {[0, 1, 2, 3].map((i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex items-center justify-center shrink-0 w-6 h-6 rounded-full bg-brand/10 text-brand text-ui-sm font-medium mt-0.5">
                {i + 1}
              </span>
              <p className="text-body-sm text-foreground-muted">{t(`e${i}`)}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Help */}
      <div className="rounded-card border border-brand/20 bg-brand/5 p-6">
        <p className="text-body-sm font-medium text-foreground mb-2">{t('helpTitle')}</p>
        <p className="text-body-sm text-foreground-muted mb-4">{t('helpBody')}</p>
        <Button variant="outline-dark" size="sm" href={`/${locale}/contact`}>
          {t('helpCta')}
        </Button>
      </div>
    </div>
  );
}
