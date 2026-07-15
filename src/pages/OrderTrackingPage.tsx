import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Check, MessageCircle } from 'lucide-react';
import { useOrders, STATUS_SEQUENCE, STATUS_LABEL } from '../state/OrdersContext';
import { useCart } from '../state/CartContext';
import { EmptyState } from '../components/EmptyState';
import { formatCurrency, formatDateTime } from '../utils/format';
import { statusTagClass } from '../utils/statusTag';
import { storeConfig } from '../data/store';

export function OrderTrackingPage() {
  const { orderId } = useParams();
  const [searchParams] = useSearchParams();
  const { getOrder } = useOrders();
  const { clear } = useCart();
  const confirmado = searchParams.get('confirmado') === '1';

  useEffect(() => {
    if (confirmado) clear();
  }, []);
  const order = orderId ? getOrder(orderId) : undefined;

  if (!order) {
    return (
      <EmptyState
        asPageTitle
        title="Não encontramos esse pedido"
        description="Verifique o número ou fale com o estabelecimento."
        action={
          <Link to="/" className="btn btn--primary">
            Voltar ao cardápio
          </Link>
        }
      />
    );
  }

  const lastUpdate = order.statusHistory[order.statusHistory.length - 1];
  const isCancelled = order.status === 'cancelado';
  const relevantSteps = STATUS_SEQUENCE.filter((s) =>
    order.fulfillment === 'delivery' ? s !== 'pronto_retirada' : s !== 'saiu_entrega',
  );
  const currentIndex = relevantSteps.indexOf(order.status);

  return (
    <div className="stack">
      {confirmado && !isCancelled && (
        <div className="alert alert--recompensa">
          <span className="alert__icon" aria-hidden="true">
            <Check size={20} strokeWidth={3} />
          </span>
          <span>
            <strong>Pedido enviado! O Chico já recebeu.</strong>
            <span className="alert__sub">Acompanhe o preparo aqui embaixo — {storeConfig.estimatedPrepTime}.</span>
          </span>
        </div>
      )}

      <div className="row row--between">
        <h1>Pedido {order.code}</h1>
        <span className={statusTagClass(order.status)}>{STATUS_LABEL[order.status]}</span>
      </div>
      <p className="muted">Última atualização: {formatDateTime(lastUpdate.at)}</p>

      {!isCancelled && (
        <ol className="stack" style={{ listStyle: 'none', padding: 0 }}>
          {relevantSteps.map((step, index) => {
            const done = index <= currentIndex;
            return (
              <li key={step} className="row" style={{ opacity: done ? 1 : 0.45 }}>
                <span
                  aria-hidden="true"
                  className="checkout-step__num"
                  style={{ width: 24, height: 24, background: done ? 'var(--sucesso)' : 'var(--linha)', color: done ? '#fff' : 'var(--carvao)' }}
                >
                  {done ? <Check size={13} strokeWidth={3} /> : index + 1}
                </span>
                <span>{STATUS_LABEL[step]}</span>
              </li>
            );
          })}
        </ol>
      )}
      {isCancelled && (
        <div className="alert alert--error">Pedido cancelado. {order.cancelReason ? `Motivo: ${order.cancelReason}` : ''}</div>
      )}

      <p className="muted">Estimativa: {storeConfig.estimatedPrepTime}</p>

      <div className="stack">
        <h3>Itens</h3>
        {order.items.map((item) => (
          <div key={item.cartItemId} className="row row--between">
            <span>
              {item.quantity}x {item.productName}
              {item.variantLabel && <span className="muted"> — {item.variantLabel}</span>}
            </span>
            <span style={{ fontWeight: 700, color: 'var(--vermelho)' }}>{formatCurrency(item.unitPrice * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="price-row">
        <span className="price-row__label" style={{ fontWeight: 800, color: 'var(--carvao)' }}>Total</span>
        <span className="price-row__value">{formatCurrency(order.total)}</span>
      </div>

      <p className="muted">
        {order.fulfillment === 'delivery' && order.address
          ? `Entrega em ${order.address.rua}, ${order.address.numero} — ${order.address.bairro}`
          : `Retirada em ${storeConfig.pickupAddress}`}
      </p>

      <a href={`https://wa.me/${storeConfig.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn--secondary btn--block">
        <MessageCircle size={18} aria-hidden="true" /> Falar com o Chico no WhatsApp
      </a>
    </div>
  );
}
