import { useNavigate } from 'react-router-dom';
import { Bike, Store } from 'lucide-react';
import { useCheckoutDraft } from './CheckoutContext';
import { storeConfig } from '../../data/store';

export function FulfillmentStep() {
  const { draft, setFulfillment } = useCheckoutDraft();
  const navigate = useNavigate();

  function choose(mode: 'delivery' | 'pickup') {
    setFulfillment(mode);
    navigate('/checkout/identificacao');
  }

  return (
    <div className="stack">
      <h1>Como você quer receber?</h1>
      <div className="radio-group">
        <button
          type="button"
          className="radio-option"
          data-checked={draft.fulfillment === 'delivery' || undefined}
          onClick={() => storeConfig.deliveryEnabled && choose('delivery')}
          disabled={!storeConfig.deliveryEnabled}
          style={{ textAlign: 'left' }}
        >
          <Bike size={22} color="var(--vermelho)" aria-hidden="true" />
          <span style={{ flex: 1 }}>
            <strong>Entrega</strong>
            <div className="muted" style={{ fontSize: 13 }}>Taxa calculada pelo bairro no próximo passo.</div>
          </span>
        </button>
        <button
          type="button"
          className="radio-option"
          data-checked={draft.fulfillment === 'pickup' || undefined}
          onClick={() => storeConfig.pickupEnabled && choose('pickup')}
          disabled={!storeConfig.pickupEnabled}
          style={{ textAlign: 'left' }}
        >
          <Store size={22} color="var(--vermelho)" aria-hidden="true" />
          <span style={{ flex: 1 }}>
            <strong>Retirada</strong>
            <div className="muted" style={{ fontSize: 13 }}>{storeConfig.pickupAddress}</div>
          </span>
        </button>
      </div>
    </div>
  );
}
