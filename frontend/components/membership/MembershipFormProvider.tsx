'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { useMultiStepForm } from '@/components/form/useMultiStepForm';
import type { MembershipTierId } from '@/lib/membership-tiers';
import { MEMBERSHIP_STEPS, createInitialValues } from './membershipFormConfig';

type MembershipFormApi = ReturnType<typeof useMultiStepForm>;

const MembershipFormContext = createContext<MembershipFormApi | null>(null);

/**
 * Wraps the Join page so the form (rendered into FormPageTemplate's `formSlot`)
 * and the live summary (rendered into `sidePanelSlot`) — two sibling subtrees —
 * share one state machine. The template itself stays generic and never sees this
 * context. `initialTier` is resolved on the server from `?tier=` and seeded here.
 */
export function MembershipFormProvider({
  initialTier,
  children,
}: {
  initialTier: MembershipTierId;
  children: ReactNode;
}) {
  const form = useMultiStepForm(MEMBERSHIP_STEPS, createInitialValues(initialTier));
  return <MembershipFormContext.Provider value={form}>{children}</MembershipFormContext.Provider>;
}

export function useMembershipForm(): MembershipFormApi {
  const ctx = useContext(MembershipFormContext);
  if (!ctx) {
    throw new Error('useMembershipForm must be used within a MembershipFormProvider');
  }
  return ctx;
}
