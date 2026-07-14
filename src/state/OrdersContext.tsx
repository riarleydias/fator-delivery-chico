import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Order, OrderStatus } from '../types/order';
import { STORAGE_KEYS } from '../storage/keys';
import { readLocal, writeLocal, subscribeLocal } from '../storage/local';
import { generateId, generateOrderCode } from '../utils/id';

export const STATUS_SEQUENCE: OrderStatus[] = [
  'recebido',
  'confirmado',
  'em_preparo',
  'pronto_retirada',
  'saiu_entrega',
  'concluido',
];

export const STATUS_LABEL: Record<OrderStatus, string> = {
  recebido: 'Pedido recebido',
  confirmado: 'Pedido confirmado',
  em_preparo: 'Em preparação',
  pronto_retirada: 'Pronto para retirada',
  saiu_entrega: 'Saiu para entrega',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
};

interface OrdersContextValue {
  orders: Order[];
  createOrder: (input: Omit<Order, 'id' | 'code' | 'createdAt' | 'status' | 'statusHistory' | 'seenByAdmin'>) => Order;
  updateStatus: (orderId: string, status: OrderStatus) => void;
  cancelOrder: (orderId: string, reason: string) => void;
  markAllSeen: () => void;
  getOrder: (orderId: string) => Order | undefined;
  unseenCount: number;
}

const OrdersContext = createContext<OrdersContextValue | undefined>(undefined);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => readLocal(STORAGE_KEYS.orders, []));

  // Reage a pedidos criados em outra aba (ex.: cliente pedindo enquanto o admin está aberto)
  useEffect(() => {
    return subscribeLocal(STORAGE_KEYS.orders, () => {
      setOrders(readLocal(STORAGE_KEYS.orders, []));
    });
  }, []);

  const persist = (next: Order[]) => {
    setOrders(next);
    writeLocal(STORAGE_KEYS.orders, next);
  };

  const createOrder: OrdersContextValue['createOrder'] = (input) => {
    const order: Order = {
      ...input,
      id: generateId('order'),
      code: generateOrderCode(),
      createdAt: new Date().toISOString(),
      status: 'recebido',
      statusHistory: [{ status: 'recebido', at: new Date().toISOString() }],
      seenByAdmin: false,
    };
    persist([order, ...readLocal(STORAGE_KEYS.orders, orders)]);
    return order;
  };

  const updateStatus: OrdersContextValue['updateStatus'] = (orderId, status) => {
    const current = readLocal(STORAGE_KEYS.orders, orders);
    persist(
      current.map((o) =>
        o.id === orderId
          ? { ...o, status, statusHistory: [...o.statusHistory, { status, at: new Date().toISOString() }] }
          : o,
      ),
    );
  };

  const cancelOrder: OrdersContextValue['cancelOrder'] = (orderId, reason) => {
    const current = readLocal(STORAGE_KEYS.orders, orders);
    persist(
      current.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'cancelado' as OrderStatus,
              cancelReason: reason,
              statusHistory: [...o.statusHistory, { status: 'cancelado' as OrderStatus, at: new Date().toISOString() }],
            }
          : o,
      ),
    );
  };

  const markAllSeen = () => {
    const current = readLocal(STORAGE_KEYS.orders, orders);
    persist(current.map((o) => ({ ...o, seenByAdmin: true })));
  };

  const getOrder: OrdersContextValue['getOrder'] = (orderId) => orders.find((o) => o.id === orderId);

  const value: OrdersContextValue = {
    orders,
    createOrder,
    updateStatus,
    cancelOrder,
    markAllSeen,
    getOrder,
    unseenCount: orders.filter((o) => !o.seenByAdmin).length,
  };

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders(): OrdersContextValue {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error('useOrders precisa estar dentro de OrdersProvider');
  return ctx;
}
