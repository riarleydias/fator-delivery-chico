import { Navigate, useNavigate } from 'react-router-dom';
import { useCheckoutDraft } from './CheckoutContext';
import { useCart } from '../../state/CartContext';
import { useCustomer } from '../../state/CustomerContext';
import { useOrders } from '../../state/OrdersContext';
import { getNeighborhoodByName, storeConfig } from '../../data/store';
import { formatCurrency } from '../../utils/format';

const PAYMENT_LABEL: Record<string, string> = {
  pix: 'PIX',
  dinheiro: 'Dinheiro',
  debito: 'Cartão de débito',
  credito: 'Cartão de crédito',
};

export function ReviewStep() {
  const { draft } = useCheckoutDraft();
  const { items, subtotal } = useCart();
  const { customer } = useCustomer();
  const { createOrder } = useOrders();
  const navigate = useNavigate();

  if (!draft.fulfillment || !draft.payment) return <Navigate to="/checkout" replace />;
  if (draft.fulfillment === 'delivery' && !draft.address) return <Navigate to="/checkout/endereco" replace />;

  const fee = draft.fulfillment === 'delivery' && draft.address ? getNeighborhoodByName(draft.address.bairro)?.fee ?? 0 : 0;
  const total = subtotal + fee;

  function handleConfirm() {
    if (!draft.fulfillment || !draft.payment) return;
    const order = createOrder({
      customerName: customer.name,
      customerPhone: customer.phone,
      fulfillment: draft.fulfillment,
      address: draft.fulfillment === 'delivery' ? draft.address ?? undefined : undefined,
      items,
      subtotal,
      deliveryFee: fee,
      total,
      payment: draft.payment,
      changeFor: draft.changeFor ?? undefined,
      ageConfirmed: draft.ageConfirmed,
    });
    // O carrinho só é limpo dentro da OrderTrackingPage (após montar de verdade) — limpar
    // aqui faria o CheckoutFlow, ainda montado nesta mesma passada de render, reagir a
    // "carrinho vazio" e redirecionar de volta pro carrinho, competindo com esta navegação.
    navigate(`/pedido/${order.id}?confirmado=1`);
  }

  return (
    <div className="stack">
      <h1>Revise seu pedido</h1>

      <div className="stack">
        {items.map((item) => (
          <div key={item.cartItemId} className="row row--between">
            <span>
              {item.quantity}x {item.productName}
              {item.variantLabel && <span className="muted"> — {item.variantLabel}</span>}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>{formatCurrency(item.unitPrice * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="alert alert--info">
        {draft.fulfillment === 'delivery' && draft.address
          ? `Entrega em ${draft.address.rua}, ${draft.address.numero} — ${draft.address.bairro}`
          : `Retirada em ${storeConfig.pickupAddress}`}
      </div>

      <div className="alert alert--info">
        Pagamento: {PAYMENT_LABEL[draft.payment]}
        {draft.needsChange && draft.changeFor ? ` — troco para ${formatCurrency(draft.changeFor)}` : ''}
      </div>

      <div className="price-row">
        <span className="price-row__label">Subtotal</span>
        <span className="price-row__dots" aria-hidden="true" />
        <span className="price-row__value">{formatCurrency(subtotal)}</span>
      </div>
      {fee > 0 && (
        <div className="price-row">
          <span className="price-row__label">Taxa de entrega</span>
          <span className="price-row__dots" aria-hidden="true" />
          <span className="price-row__value">{formatCurrency(fee)}</span>
        </div>
      )}
      <div className="price-row">
        <span className="price-row__label" style={{ fontWeight: 700 }}>Total</span>
        <span className="price-row__dots" aria-hidden="true" />
        <span className="price-row__value" style={{ fontSize: 20 }}>{formatCurrency(total)}</span>
      </div>

      <button type="button" className="btn btn--primary btn--block" onClick={handleConfirm}>
        Confirmar pedido
      </button>
    </div>
  );
}
