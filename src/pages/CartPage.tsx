import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../state/CartContext';
import { QuantityStepper } from '../components/QuantityStepper';
import { EmptyState } from '../components/EmptyState';
import { formatCurrency } from '../utils/format';
import { isStoreOpenNow } from '../data/store';
import { useEffectiveProducts } from '../hooks/useProducts';

export function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, isEmpty } = useCart();
  const products = useEffectiveProducts();
  const navigate = useNavigate();
  const open = isStoreOpenNow();

  if (isEmpty) {
    return (
      <EmptyState
        asPageTitle
        title="Seu carrinho está vazio"
        description="Vamos escolher algo gostoso?"
        action={
          <Link to="/" className="btn btn--primary">
            Ver cardápio
          </Link>
        }
      />
    );
  }

  const productById = new Map(products.map((p) => [p.id, p]));
  const unavailableInCart = items.filter((item) => {
    const product = productById.get(item.productId);
    return !product || !product.available;
  });

  return (
    <div className="stack">
      <h1>Seu carrinho</h1>

      {unavailableInCart.length > 0 && (
        <div className="alert alert--error">
          Um ou mais itens do seu carrinho não estão mais disponíveis — remova para continuar.
        </div>
      )}

      <div className="stack">
        {items.map((item) => {
          const product = productById.get(item.productId);
          const unavailable = !product || !product.available;
          return (
            <div key={item.cartItemId} className="product-card" style={{ padding: 12 }}>
              <div className="row row--between">
                <div>
                  <strong>{item.productName}</strong>
                  {item.variantLabel && <div className="muted" style={{ fontSize: 13 }}>{item.variantLabel}</div>}
                  {item.addons.length > 0 && (
                    <div className="muted" style={{ fontSize: 13 }}>
                      + {item.addons.map((a) => a.name).join(', ')}
                    </div>
                  )}
                  {item.note && <div className="muted" style={{ fontSize: 13 }}>Obs.: {item.note}</div>}
                  {unavailable && <div className="tag tag--pendente" style={{ marginTop: 6 }}>Item indisponível</div>}
                </div>
                <strong style={{ color: 'var(--vermelho)' }}>{formatCurrency(item.unitPrice * item.quantity)}</strong>
              </div>
              <div className="row row--between" style={{ marginTop: 12 }}>
                <QuantityStepper
                  value={item.quantity}
                  onChange={(q) => updateQuantity(item.cartItemId, q)}
                  label={`Quantidade de ${item.productName}`}
                />
                <button type="button" className="btn btn--secondary btn--sm" onClick={() => removeItem(item.cartItemId)}>
                  Remover
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="price-row">
        <span className="price-row__label" style={{ fontWeight: 800, fontSize: 14, color: 'var(--carvao)' }}>Subtotal</span>
        <span className="price-row__value" style={{ fontSize: 'var(--fs-hero)', fontFamily: 'var(--font-display)' }}>
          {formatCurrency(subtotal)}
        </span>
      </div>
      <p className="muted" style={{ fontSize: 12 }}>
        Taxa de entrega calculada na próxima etapa, conforme o bairro.
      </p>

      {!open && (
        <div className="alert alert--warn">
          Estamos fechados agora — você pode continuar montando o carrinho, mas só dá pra finalizar o pedido quando abrirmos.
        </div>
      )}

      <button
        type="button"
        className="btn btn--primary btn--block"
        disabled={!open || unavailableInCart.length > 0}
        onClick={() => navigate('/checkout')}
      >
        Continuar pedido
      </button>
      <Link to="/" className="btn btn--secondary btn--block">
        Continuar comprando
      </Link>
    </div>
  );
}
