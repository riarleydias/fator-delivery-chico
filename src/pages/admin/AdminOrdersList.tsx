import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useOrders, STATUS_LABEL } from '../../state/OrdersContext';
import type { OrderStatus } from '../../types/order';
import { EmptyState } from '../../components/EmptyState';
import { formatCurrency, formatDateTime } from '../../utils/format';
import { statusTagClass } from '../../utils/statusTag';

const FILTERS: (OrderStatus | 'todos')[] = [
  'todos',
  'recebido',
  'confirmado',
  'em_preparo',
  'pronto_retirada',
  'saiu_entrega',
  'concluido',
  'cancelado',
];

export function AdminOrdersList() {
  const { orders, markAllSeen } = useOrders();
  const [filter, setFilter] = useState<OrderStatus | 'todos'>('todos');

  useEffect(() => {
    markAllSeen();
    // Intencional: só marcar como visto uma vez, ao abrir a lista — não a cada render.
  }, []);

  const filtered = filter === 'todos' ? orders : orders.filter((o) => o.status === filter);
  const sorted = [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="stack">
      <h1>Pedidos</h1>

      <div className="category-nav">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className="category-chip"
            aria-current={filter === f ? 'page' : undefined}
            onClick={() => setFilter(f)}
          >
            {f === 'todos' ? 'Todos' : STATUS_LABEL[f]}
          </button>
        ))}
      </div>

      {sorted.length === 0 ? (
        <EmptyState title="Nenhum pedido nesse filtro" />
      ) : (
        <div className="stack">
          {sorted.map((order) => (
            <Link key={order.id} to={`/admin/pedidos/${order.id}`} className="admin-row">
              <span>
                <strong>{order.code}</strong> — {order.customerName || 'Cliente'}
                <span className="muted"> · {formatDateTime(order.createdAt)} · {formatCurrency(order.total)}</span>
              </span>
              <span className={statusTagClass(order.status)}>{STATUS_LABEL[order.status]}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
