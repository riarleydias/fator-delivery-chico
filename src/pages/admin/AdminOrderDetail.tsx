import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Printer, MessageCircle, XCircle } from 'lucide-react';
import { useOrders, STATUS_LABEL } from '../../state/OrdersContext';
import type { OrderStatus } from '../../types/order';
import { EmptyState } from '../../components/EmptyState';
import { PrintComanda } from '../../components/PrintComanda';
import { formatCurrency, formatDateTime } from '../../utils/format';
import { statusTagClass } from '../../utils/statusTag';

const PAYMENT_LABEL: Record<string, string> = {
  pix: 'PIX',
  dinheiro: 'Dinheiro',
  debito: 'Cartão de débito',
  credito: 'Cartão de crédito',
};

function nextStatus(order: { status: OrderStatus; fulfillment: 'delivery' | 'pickup' }): OrderStatus | null {
  const map: Record<OrderStatus, OrderStatus | null> = {
    recebido: 'confirmado',
    confirmado: 'em_preparo',
    em_preparo: order.fulfillment === 'delivery' ? 'saiu_entrega' : 'pronto_retirada',
    pronto_retirada: 'concluido',
    saiu_entrega: 'concluido',
    concluido: null,
    cancelado: null,
  };
  return map[order.status];
}

export function AdminOrderDetail() {
  const { orderId } = useParams();
  const { getOrder, updateStatus, cancelOrder } = useOrders();
  const order = orderId ? getOrder(orderId) : undefined;
  const [showCancelForm, setShowCancelForm] = useState(false);
  const [reason, setReason] = useState('');

  if (!order) {
    return (
      <EmptyState
        asPageTitle
        title="Pedido não encontrado"
        action={
          <Link to="/admin/pedidos" className="btn btn--primary">
            Voltar à lista
          </Link>
        }
      />
    );
  }

  const next = nextStatus(order);
  const canCancel = order.status === 'recebido' || order.status === 'confirmado';

  function handleCancel() {
    if (!order || !reason.trim()) return;
    cancelOrder(order.id, reason.trim());
    setShowCancelForm(false);
  }

  return (
    <div className="stack">
      <div className="row row--between">
        <h1>Pedido {order.code}</h1>
        <span className={statusTagClass(order.status)}>{STATUS_LABEL[order.status]}</span>
      </div>
      <p className="muted">{formatDateTime(order.createdAt)}</p>

      <div className="stack">
        <h3>Cliente</h3>
        <p>{order.customerName} — {order.customerPhone}</p>
        <p>
          {order.fulfillment === 'delivery' && order.address
            ? `Entrega: ${order.address.rua}, ${order.address.numero} — ${order.address.bairro}${order.address.complemento ? ` (${order.address.complemento})` : ''}`
            : 'Retirada no estabelecimento'}
        </p>
        {order.address?.referencia && <p className="muted">Referência: {order.address.referencia}</p>}
      </div>

      <div className="stack">
        <h3>Itens</h3>
        {order.items.map((item) => (
          <div key={item.cartItemId} className="row row--between">
            <span>
              {item.quantity}x {item.productName}
              {item.variantLabel && <span className="muted"> — {item.variantLabel}</span>}
              {item.addons.length > 0 && <span className="muted"> + {item.addons.map((a) => a.name).join(', ')}</span>}
              {item.note && <div className="muted" style={{ fontSize: 13 }}>Obs.: {item.note}</div>}
            </span>
            <span style={{ fontWeight: 700, color: 'var(--vermelho)' }}>{formatCurrency(item.unitPrice * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="price-row">
        <span className="price-row__label" style={{ fontWeight: 800, color: 'var(--carvao)' }}>Total</span>
        <span className="price-row__value">{formatCurrency(order.total)}</span>
      </div>
      <p>
        Pagamento: {PAYMENT_LABEL[order.payment]}
        {order.changeFor ? ` — troco para ${formatCurrency(order.changeFor)}` : ''}
      </p>

      {order.status === 'cancelado' ? (
        <div className="alert alert--error">Cancelado — {order.cancelReason}</div>
      ) : (
        <div className="row">
          {next && (
            <button type="button" className="btn btn--primary" onClick={() => updateStatus(order.id, next)}>
              Avançar para "{STATUS_LABEL[next]}"
            </button>
          )}
          <button type="button" className="btn btn--secondary" onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" /> Imprimir comanda
          </button>
          {canCancel && (
            <button type="button" className="btn btn--danger" onClick={() => setShowCancelForm(true)}>
              <XCircle size={16} aria-hidden="true" /> Cancelar pedido
            </button>
          )}
          <a href={`https://wa.me/${order.customerPhone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="btn btn--secondary">
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp do cliente
          </a>
        </div>
      )}

      {showCancelForm && (
        <div className="field">
          <label htmlFor="motivo">Motivo do cancelamento</label>
          <input id="motivo" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Ex.: item esgotado" />
          <div className="row" style={{ marginTop: 8 }}>
            <button type="button" className="btn btn--danger btn--sm" disabled={!reason.trim()} onClick={handleCancel}>
              Confirmar cancelamento
            </button>
            <button type="button" className="btn btn--secondary btn--sm" onClick={() => setShowCancelForm(false)}>
              Voltar
            </button>
          </div>
        </div>
      )}

      <div className="stack">
        <h3>Histórico</h3>
        {order.statusHistory.map((h, index) => (
          <p key={index} className="muted" style={{ fontSize: 13 }}>
            {formatDateTime(h.at)} — {STATUS_LABEL[h.status]}
          </p>
        ))}
      </div>

      <PrintComanda order={order} />
    </div>
  );
}
