import { Link } from 'react-router-dom';
import { useOrders, STATUS_LABEL } from '../../state/OrdersContext';
import { formatCurrency, formatDateTime } from '../../utils/format';

const DASHBOARD_STATUSES = ['recebido', 'confirmado', 'em_preparo', 'pronto_retirada', 'saiu_entrega', 'concluido'] as const;

export function AdminDashboard() {
  const { orders } = useOrders();

  const todayStr = new Date().toDateString();
  const todayOrders = orders.filter((o) => new Date(o.createdAt).toDateString() === todayStr && o.status !== 'cancelado');
  const totalToday = todayOrders.reduce((sum, o) => sum + o.total, 0);
  const avgTicket = todayOrders.length > 0 ? totalToday / todayOrders.length : 0;

  const counts = Object.fromEntries(DASHBOARD_STATUSES.map((s) => [s, orders.filter((o) => o.status === s).length]));

  const recent = [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 8);

  return (
    <div className="stack">
      <h1>Dashboard</h1>

      <div className="product-grid">
        {DASHBOARD_STATUSES.map((status) => (
          <div key={status} className="product-card" style={{ padding: 16 }}>
            <span className="muted" style={{ fontSize: 12 }}>{STATUS_LABEL[status]}</span>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 30 }}>{counts[status]}</div>
          </div>
        ))}
        <div className="product-card" style={{ padding: 16 }}>
          <span className="muted" style={{ fontSize: 12 }}>Valor do dia</span>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24 }}>{formatCurrency(totalToday)}</div>
        </div>
        <div className="product-card" style={{ padding: 16 }}>
          <span className="muted" style={{ fontSize: 12 }}>Ticket médio (hoje)</span>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24 }}>{formatCurrency(avgTicket)}</div>
        </div>
      </div>

      <h2>Pedidos recentes</h2>
      {recent.length === 0 ? (
        <p className="muted">Nenhum pedido ainda. Faça um pedido de teste na loja para ver aparecer aqui.</p>
      ) : (
        <div className="stack">
          {recent.map((order) => (
            <Link
              key={order.id}
              to={`/admin/pedidos/${order.id}`}
              className="product-card row row--between"
              style={{ padding: 12, textDecoration: 'none', color: 'inherit' }}
            >
              <span>
                {!order.seenByAdmin && <strong style={{ color: 'var(--erro)' }}>● </strong>}
                <strong>{order.code}</strong> — {order.customerName || 'Cliente'}
                <span className="muted"> · {formatDateTime(order.createdAt)}</span>
              </span>
              <span className="tag tag--tradicional">{STATUS_LABEL[order.status]}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
