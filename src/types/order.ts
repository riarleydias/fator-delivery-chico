export type FulfillmentMode = 'delivery' | 'pickup';

export type PaymentMethod = 'pix' | 'dinheiro' | 'debito' | 'credito';

export type OrderStatus =
  | 'recebido'
  | 'confirmado'
  | 'em_preparo'
  | 'pronto_retirada'
  | 'saiu_entrega'
  | 'concluido'
  | 'cancelado';

export interface Address {
  id: string;
  label: string;
  rua: string;
  numero: string;
  bairro: string;
  complemento?: string;
  referencia?: string;
  isPrimary?: boolean;
}

export interface Customer {
  name: string;
  phone: string;
  addresses: Address[];
}

export interface CartAddonSelection {
  groupId: string;
  optionId: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  productName: string;
  /** id da variação escolhida por grupo (groupId -> optionId) */
  selectedVariants: Record<string, string>;
  variantLabel: string;
  addons: CartAddonSelection[];
  quantity: number;
  note?: string;
  unitPrice: number;
  alcohol: boolean;
}

export interface StatusHistoryEntry {
  status: OrderStatus;
  at: string; // ISO
}

export interface Order {
  id: string;
  code: string;
  createdAt: string; // ISO
  customerName: string;
  customerPhone: string;
  fulfillment: FulfillmentMode;
  address?: Address;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  payment: PaymentMethod;
  changeFor?: number;
  status: OrderStatus;
  statusHistory: StatusHistoryEntry[];
  cancelReason?: string;
  ageConfirmed?: boolean;
  seenByAdmin?: boolean;
}
