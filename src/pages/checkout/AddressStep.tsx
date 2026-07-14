import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useCustomer } from '../../state/CustomerContext';
import { useCheckoutDraft } from './CheckoutContext';
import { neighborhoods } from '../../data/store';
import { formatCurrency } from '../../utils/format';

export function AddressStep() {
  const { draft, setAddress, setFulfillment } = useCheckoutDraft();
  const { customer, upsertAddress } = useCustomer();
  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState<string | null>(customer.addresses.find((a) => a.isPrimary)?.id ?? null);
  const [creating, setCreating] = useState(customer.addresses.length === 0);
  const [rua, setRua] = useState('');
  const [numero, setNumero] = useState('');
  const [bairroId, setBairroId] = useState('');
  const [complemento, setComplemento] = useState('');
  const [referencia, setReferencia] = useState('');
  const [touched, setTouched] = useState(false);

  if (!draft.fulfillment) return <Navigate to="/checkout" replace />;
  if (draft.fulfillment !== 'delivery') return <Navigate to="/checkout/pagamento" replace />;

  const bairro = neighborhoods.find((n) => n.id === bairroId);
  const bairroNaoAtendido = Boolean(bairroId) && bairro && !bairro.available;

  const valid = rua.trim() && numero.trim() && bairroId && bairro?.available;

  function useSaved(id: string) {
    const addr = customer.addresses.find((a) => a.id === id);
    if (!addr) return;
    setAddress(addr);
    navigate('/checkout/pagamento');
  }

  function handleContinue() {
    setTouched(true);
    if (!valid || !bairro) return;
    const saved = upsertAddress({ label: 'Endereço', rua, numero, bairro: bairro.name, complemento, referencia });
    setAddress(saved);
    navigate('/checkout/pagamento');
  }

  return (
    <div className="stack">
      <h1>Endereço de entrega</h1>

      {customer.addresses.length > 0 && !creating && (
        <div className="radio-group">
          {customer.addresses.map((addr) => (
            <label key={addr.id} className="radio-option" data-checked={selectedId === addr.id || undefined}>
              <input
                type="radio"
                name="endereco-salvo"
                checked={selectedId === addr.id}
                onChange={() => setSelectedId(addr.id)}
              />
              <span style={{ flex: 1 }}>
                {addr.rua}, {addr.numero} — {addr.bairro}
              </span>
            </label>
          ))}
          <div className="row">
            <button type="button" className="btn btn--primary" disabled={!selectedId} onClick={() => selectedId && useSaved(selectedId)}>
              Usar este endereço
            </button>
            <button type="button" className="btn btn--secondary" onClick={() => setCreating(true)}>
              Novo endereço
            </button>
          </div>
        </div>
      )}

      {creating && (
        <>
          <div className="field">
            <label htmlFor="rua">Rua</label>
            <input id="rua" value={rua} onChange={(e) => setRua(e.target.value)} aria-invalid={touched && !rua.trim() || undefined} />
          </div>
          <div className="row">
            <div className="field" style={{ flex: 1 }}>
              <label htmlFor="numero">Número</label>
              <input id="numero" value={numero} onChange={(e) => setNumero(e.target.value)} aria-invalid={touched && !numero.trim() || undefined} />
            </div>
            <div className="field" style={{ flex: 2 }}>
              <label htmlFor="bairro">Bairro</label>
              <select id="bairro" value={bairroId} onChange={(e) => setBairroId(e.target.value)} aria-invalid={touched && !bairroId || undefined}>
                <option value="">Selecione…</option>
                {neighborhoods.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="complemento">Complemento (opcional)</label>
            <input id="complemento" value={complemento} onChange={(e) => setComplemento(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="referencia">Ponto de referência (opcional)</label>
            <input id="referencia" value={referencia} onChange={(e) => setReferencia(e.target.value)} />
          </div>

          {bairro?.available && (
            <div className="alert alert--info">Taxa de entrega para {bairro.name}: {formatCurrency(bairro.fee)}</div>
          )}

          {bairroNaoAtendido && (
            <div className="alert alert--error stack" style={{ alignItems: 'flex-start' }}>
              <span>Ainda não entregamos nesse bairro.</span>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => {
                  setFulfillment('pickup');
                  navigate('/checkout/pagamento');
                }}
              >
                Trocar para retirada
              </button>
            </div>
          )}

          {touched && !valid && !bairroNaoAtendido && <p className="field__error">Preencha rua, número e bairro atendido.</p>}

          <button type="button" className="btn btn--primary btn--block" disabled={!bairro?.available} onClick={handleContinue}>
            Continuar
          </button>
          {customer.addresses.length > 0 && (
            <button type="button" className="btn btn--secondary btn--block" onClick={() => setCreating(false)}>
              Usar endereço salvo
            </button>
          )}
        </>
      )}
    </div>
  );
}
