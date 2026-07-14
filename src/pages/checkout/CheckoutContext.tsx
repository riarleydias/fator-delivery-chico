import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Address, FulfillmentMode, PaymentMethod } from '../../types/order';

export interface CheckoutDraft {
  fulfillment: FulfillmentMode | null;
  address: Address | null;
  payment: PaymentMethod | null;
  needsChange: boolean;
  changeFor: number | null;
  ageConfirmed: boolean;
}

interface CheckoutContextValue {
  draft: CheckoutDraft;
  setFulfillment: (mode: FulfillmentMode) => void;
  setAddress: (address: Address) => void;
  setPayment: (payment: PaymentMethod) => void;
  setNeedsChange: (needs: boolean) => void;
  setChangeFor: (value: number | null) => void;
  setAgeConfirmed: (confirmed: boolean) => void;
}

const initialDraft: CheckoutDraft = {
  fulfillment: null,
  address: null,
  payment: null,
  needsChange: false,
  changeFor: null,
  ageConfirmed: false,
};

const CheckoutContext = createContext<CheckoutContextValue | undefined>(undefined);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<CheckoutDraft>(initialDraft);

  const value: CheckoutContextValue = {
    draft,
    setFulfillment: (mode) => setDraft((d) => ({ ...d, fulfillment: mode })),
    setAddress: (address) => setDraft((d) => ({ ...d, address })),
    setPayment: (payment) => setDraft((d) => ({ ...d, payment })),
    setNeedsChange: (needsChange) => setDraft((d) => ({ ...d, needsChange, changeFor: needsChange ? d.changeFor : null })),
    setChangeFor: (changeFor) => setDraft((d) => ({ ...d, changeFor })),
    setAgeConfirmed: (ageConfirmed) => setDraft((d) => ({ ...d, ageConfirmed })),
  };

  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>;
}

export function useCheckoutDraft(): CheckoutContextValue {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error('useCheckoutDraft precisa estar dentro de CheckoutProvider');
  return ctx;
}
