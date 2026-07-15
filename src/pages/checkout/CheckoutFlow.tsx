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
        <nav className="checkout-stepper" aria-label="Etapas do pedido">
          {STEPS.map((step, index) => {
            const state = index === currentIndex ? 'active' : index < currentIndex ? 'done' : 'pending';
            return (
              <span key={step.path} className="checkout-step" data-state={state}>
                <span className="checkout-step__num">{index + 1}</span>
                {step.label}
              </span>
            );
          })}
        </nav>
        <Outlet />
      </div>
    </CheckoutProvider>
  );
}
