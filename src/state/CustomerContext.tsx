import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Address, Customer } from '../types/order';
import { STORAGE_KEYS } from '../storage/keys';
import { readLocal, writeLocal } from '../storage/local';
import { generateId } from '../utils/id';

const emptyCustomer: Customer = { name: '', phone: '', addresses: [] };

interface CustomerContextValue {
  customer: Customer;
  hasSavedData: boolean;
  setIdentity: (name: string, phone: string) => void;
  upsertAddress: (address: Omit<Address, 'id'> & { id?: string }) => Address;
  removeAddress: (id: string) => void;
  forgetMe: () => void;
}

const CustomerContext = createContext<CustomerContextValue | undefined>(undefined);

export function CustomerProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<Customer>(() => readLocal(STORAGE_KEYS.customer, emptyCustomer));

  useEffect(() => {
    writeLocal(STORAGE_KEYS.customer, customer);
  }, [customer]);

  const setIdentity: CustomerContextValue['setIdentity'] = (name, phone) => {
    setCustomer((prev) => ({ ...prev, name, phone }));
  };

  const upsertAddress: CustomerContextValue['upsertAddress'] = (address) => {
    const id = address.id ?? generateId('addr');
    const full: Address = { ...address, id };
    setCustomer((prev) => {
      const exists = prev.addresses.some((a) => a.id === id);
      const addresses = exists
        ? prev.addresses.map((a) => (a.id === id ? full : a))
        : [...prev.addresses, full];
      return { ...prev, addresses };
    });
    return full;
  };

  const removeAddress: CustomerContextValue['removeAddress'] = (id) => {
    setCustomer((prev) => ({ ...prev, addresses: prev.addresses.filter((a) => a.id !== id) }));
  };

  const forgetMe = () => setCustomer(emptyCustomer);

  const value: CustomerContextValue = {
    customer,
    hasSavedData: Boolean(customer.name && customer.phone),
    setIdentity,
    upsertAddress,
    removeAddress,
    forgetMe,
  };

  return <CustomerContext.Provider value={value}>{children}</CustomerContext.Provider>;
}

export function useCustomer(): CustomerContextValue {
  const ctx = useContext(CustomerContext);
  if (!ctx) throw new Error('useCustomer precisa estar dentro de CustomerProvider');
  return ctx;
}
