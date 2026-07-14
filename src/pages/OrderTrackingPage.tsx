import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useOrders, STATUS_SEQUENCE, STATUS_LABEL } from '../state/OrdersContext';
import { useCart } from '../state/CartContext';
import { EmptyState } from '../components/EmptyState';
import { formatCurrency, formatDateTime } from '../utils/format';
import { storeConfig } from '../data/store';

export function OrderTrackingPage() {
  const { orderId } = useParams();
  const [searchParams] = useSearchParams();
  const { getOrder } = useOrders();
  const { clear } = useCart();
  const confirmado = searchParams.get('confirmado') === '1';

  // Limpa o carrinho só depois que esta tela (fora do fluxo de checkout) já montou —
  // ver nota em ReviewStep sobre a corrida de navegação que isso evita.
  useEffect(() => {
    if (confirmado) clear();
    // Intencional: só na montagem desta tela de confirmação, não a cada render.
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
        <div className="alert alert--info">
          <strong>Pedido enviado! O Chico já recebeu.</strong>
        </div>
      )}

      <div className="row row--between">
        <h1>Pedido {order.code}</h1>
        <span className="tag tag--tradicional">{STATUS_LABEL[order.status]}</span>
      </div>
      <p className="muted">Última atualização: {formatDateTime(lastUpdate.at)}</p>

      {!isCancelled && (
        <ol className="stack" style={{ listStyle: 'none', padding: 0 }}>
          {relevantSteps.map((step, index) => (
            <li key={step} className="row" style={{ opacity: index <= currentIndex ? 1 : 0.4 }}>
              <span
                aria-hidden="true"
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: index <= currentIndex ? 'var(--verde)' : 'var(--paper-2)',
                  color: index <= currentIndex ? '#fff' : 'var(--ink-soft)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  flex: '0 0 auto',
                }}
              >
                {index + 1}
              </span>
              <span>{STATUS_LABEL[step]}</span>
            </li>
          ))}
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
            <span style={{ fontFamily: 'var(--font-mono)' }}>{formatCurrency(item.unitPrice * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="price-row">
        <span className="price-row__label" style={{ fontWeight: 700 }}>Total</span>
        <span className="price-row__dots" aria-hidden="true" />
        <span className="price-row__value">{formatCurrency(order.total)}</span>
      </div>

      <p className="muted">
        {order.fulfillment === 'delivery' && order.address
          ? `Entrega em ${order.address.rua}, ${order.address.numero} — ${order.address.bairro}`
          : `Retirada em ${storeConfig.pickupAddress}`}
      </p>

      <a href={`https://wa.me/${storeConfig.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn--secondary btn--block">
        Falar com o Chico no WhatsApp
      </a>
    </div>
  );
}
