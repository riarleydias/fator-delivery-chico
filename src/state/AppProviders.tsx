import type { ReactNode } from 'react';
import { CartProvider } from './CartContext';
import { CustomerProvider } from './CustomerContext';
import { OrdersProvider } from './OrdersContext';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <CustomerProvider>
      <CartProvider>
        <OrdersProvider>{children}</OrdersProvider>
      </CartProvider>
    </CustomerProvider>
  );
}
