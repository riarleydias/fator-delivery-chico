import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { CartItem } from '../types/order';
import { STORAGE_KEYS } from '../storage/keys';
import { readLocal, writeLocal } from '../storage/local';
import { cartSubtotal, cartHasAlcohol } from '../services/pricing';
import { generateId } from '../utils/id';

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'cartItemId'>) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  updateNote: (cartItemId: string, note: string) => void;
  removeItem: (cartItemId: string) => void;
  clear: () => void;
  subtotal: number;
  hasAlcohol: boolean;
  isEmpty: boolean;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readLocal(STORAGE_KEYS.cart, []));

  useEffect(() => {
    writeLocal(STORAGE_KEYS.cart, items);
  }, [items]);

  const addItem: CartContextValue['addItem'] = (item) => {
    setItems((prev) => [...prev, { ...item, cartItemId: generateId('item') }]);
  };

  const updateQuantity: CartContextValue['updateQuantity'] = (cartItemId, quantity) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => i.cartItemId !== cartItemId)
        : prev.map((i) => (i.cartItemId === cartItemId ? { ...i, quantity } : i)),
    );
  };

  const updateNote: CartContextValue['updateNote'] = (cartItemId, note) => {
    setItems((prev) => prev.map((i) => (i.cartItemId === cartItemId ? { ...i, note } : i)));
  };

  const removeItem: CartContextValue['removeItem'] = (cartItemId) => {
    setItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  };

  const clear = () => setItems([]);

  const value: CartContextValue = {
    items,
    addItem,
    updateQuantity,
    updateNote,
    removeItem,
    clear,
    subtotal: cartSubtotal(items),
    hasAlcohol: cartHasAlcohol(items),
    isEmpty: items.length === 0,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart precisa estar dentro de CartProvider');
  return ctx;
}
