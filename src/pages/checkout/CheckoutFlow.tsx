import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useCart } from '../../state/CartContext';
import { isStoreOpenNow } from '../../data/store';
import { CheckoutProvider } from './CheckoutContext';

const STEPS = [
  { path: '/checkout', label: 'Entrega' },
  { path: '/checkout/identificacao', label: 'Seus dados' },
  { path: '/checkout/endereco', label: 'Endereço' },
  { path: '/checkout/pagamento', label: 'Pagamento' },
  { path: '/checkout/revisao', label: 'Revisão' },
];

export function CheckoutFlow() {
  const { isEmpty } = useCart();
  const open = isStoreOpenNow();
  const location = useLocation();

  if (isEmpty) return <Navigate to="/carrinho" replace />;
  if (!open) return <Navigate to="/carrinho" replace />;

  const currentIndex = Math.max(
    0,
    STEPS.findIndex((s) => s.path === location.pathname),
  );

  return (
    <CheckoutProvider>
      <div className="stack">
        <div className="row" style={{ gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
          {STEPS.map((step, index) => (
            <span
              key={step.path}
              className="tag"
              style={{
                background: index === currentIndex ? 'var(--ink)' : 'var(--paper-2)',
                color: index === currentIndex ? 'var(--paper)' : 'var(--ink-soft)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {String(index + 1).padStart(2, '0')} {step.label}
            </span>
          ))}
        </div>
        <Outlet />
      </div>
    </CheckoutProvider>
  );
}
