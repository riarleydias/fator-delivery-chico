import type { OrderStatus } from '../types/order';

/**
 * Cor semântica por status de pedido (DCG, V3.1) — util de apresentação,
 * não altera state/OrdersContext.tsx (congelado). Ver docs/v3.1/02_CONCEITO_DCG.md.
 */
export function statusTagClass(status: OrderStatus): string {
  switch (status) {
    case 'recebido':
      return 'tag tag--recebido';
    case 'concluido':
      return 'tag tag--sucesso';
    case 'cancelado':
      return 'tag tag--cancelado';
    default:
      return 'tag tag--andamento';
  }
}
