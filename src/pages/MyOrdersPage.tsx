import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useOrders, STATUS_LABEL } from '../state/OrdersContext';
import { useCustomer } from '../state/CustomerContext';
import { useCart } from '../state/CartContext';
import { EmptyState } from '../components/EmptyState';
import { formatCurrency, formatDateTime } from '../utils/format';
import { statusTagClass } from '../utils/statusTag';
import { useEffectiveProducts } from '../hooks/useProducts';
import { computeUnitPrice, computeVariantLabel, collectAddonSelections } from '../services/pricing';

export function MyOrdersPage() {
  const { orders } = useOrders();
  const { customer, forgetMe, hasSavedData } = useCustomer();
  const { addItem, clear } = useCart();
  const products = useEffectiveProducts();
  const navigate = useNavigate();
  const [repeatWarning, setRepeatWarning] = useState<string | null>(null);

  const myOrders = orders.filter((o) => o.customerPhone && o.customerPhone === customer.phone);

  function repeatOrder(orderId: string) {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    setRepeatWarning(null);
    clear();
    const skipped: string[] = [];
    for (const item of order.items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product || !product.available) {
        skipped.push(item.productName);
        continue;
      }
      const addonOptionIds = item.addons.map((a) => a.optionId);
      const unitPrice = computeUnitPrice(product, item.selectedVariants, addonOptionIds);
      addItem({
        productId: product.id,
        productName: product.name,
        selectedVariants: item.selectedVariants,
        variantLabel: computeVariantLabel(product, item.selectedVariants),
        addons: collectAddonSelections(product, addonOptionIds),
        quantity: item.quantity,
        note: item.note,
        unitPrice,
        alcohol: product.alcohol === 'alcoholic',
      });
    }
    if (skipped.length > 0) {
      setRepeatWarning(
        `${skipped.join(', ')} não ${skipped.length > 1 ? 'estão' : 'está'} mais disponível — os demais itens foram para o carrinho, com o preço atual. Revise antes de finalizar.`,
      );
    } else {
      navigate('/carrinho');
    }
  }

  if (!hasSavedData) {
    return (
      <EmptyState
        asPageTitle
        title="Você ainda não fez nenhum pedido"
        description="Seus pedidos aparecem aqui depois da primeira compra neste dispositivo."
        action={
          <Link to="/" className="btn btn--primary">
            Ver cardápio
          </Link>
        }
      />
    );
  }

  return (
    <div className="stack">
      <h1>Meus pedidos</h1>
      <p className="muted">Dados salvos neste dispositivo para {customer.name} — sem login, sem senha.</p>

      {repeatWarning && <div className="alert alert--warn">{repeatWarning}</div>}

      {myOrders.length === 0 ? (
        <EmptyState title="Nenhum pedido ainda" description="Seu histórico aparece aqui depois da primeira compra." />
      ) : (
        <div className="stack">
          {myOrders.map((order) => (
            <div key={order.id} className="product-card" style={{ padding: 12 }}>
              <div className="row row--between">
                <strong>{order.code}</strong>
                <span className={statusTagClass(order.status)}>{STATUS_LABEL[order.status]}</span>
              </div>
              <p className="muted" style={{ fontSize: 13 }}>{formatDateTime(order.createdAt)}</p>
              <p style={{ marginTop: 4 }}>{formatCurrency(order.total)}</p>
              <div className="row" style={{ marginTop: 8 }}>
                <Link to={`/pedido/${order.id}`} className="btn btn--secondary btn--sm">
                  Ver detalhes
                </Link>
                <button type="button" className="btn btn--primary btn--sm" onClick={() => repeatOrder(order.id)}>
                  Repetir pedido
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button type="button" className="btn btn--secondary btn--block" onClick={forgetMe}>
        Esquecer meus dados neste dispositivo
      </button>
    </div>
  );
}
