import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { QrCode, Banknote, CreditCard, Check } from 'lucide-react';
import { useCheckoutDraft } from './CheckoutContext';
import { useCart } from '../../state/CartContext';
import { storeConfig, getNeighborhoodByName } from '../../data/store';
import { formatCurrency } from '../../utils/format';
import type { PaymentMethod } from '../../types/order';

const PAYMENT_ICON: Record<string, typeof QrCode> = {
  pix: QrCode,
  dinheiro: Banknote,
  debito: CreditCard,
  credito: CreditCard,
};

export function PaymentStep() {
  const { draft, setPayment, setNeedsChange, setChangeFor, setAgeConfirmed } = useCheckoutDraft();
  const { subtotal, hasAlcohol } = useCart();
  const navigate = useNavigate();
  const [touched, setTouched] = useState(false);
  const [changeInput, setChangeInput] = useState('');

  if (!draft.fulfillment) return <Navigate to="/checkout" replace />;
  if (draft.fulfillment === 'delivery' && !draft.address) return <Navigate to="/checkout/endereco" replace />;

  const fee = draft.fulfillment === 'delivery' && draft.address ? getNeighborhoodByName(draft.address.bairro)?.fee ?? 0 : 0;
  const total = subtotal + fee;

  const changeValue = changeInput ? Number(changeInput.replace(',', '.')) : null;
  const changeValid = !draft.needsChange || (changeValue !== null && changeValue >= total);

  const canContinue =
    Boolean(draft.payment) &&
    (draft.payment !== 'dinheiro' || changeValid) &&
    (!hasAlcohol || draft.ageConfirmed);

  function handleContinue() {
    setTouched(true);
    if (draft.needsChange && changeValue !== null) setChangeFor(changeValue);
    if (!canContinue) return;
    navigate('/checkout/revisao');
  }

  return (
    <div className="stack">
      <h1>Como você vai pagar?</h1>

      <div className="radio-group">
        {storeConfig.paymentMethods.map((m) => {
          const checked = draft.payment === m.id;
          const Icon = PAYMENT_ICON[m.id] ?? Banknote;
          return (
            <label key={m.id} className="radio-option" data-checked={checked || undefined}>
              <input type="radio" name="pagamento" checked={checked} onChange={() => setPayment(m.id as PaymentMethod)} className="sr-only" />
              <Icon size={20} color={checked ? 'var(--vermelho)' : 'var(--cinza-medio)'} aria-hidden="true" />
              <span style={{ flex: 1 }}>{m.label}</span>
              {checked && <Check size={18} color="var(--vermelho)" aria-hidden="true" />}
            </label>
          );
        })}
      </div>

      {draft.payment === 'pix' && (
        <div className="alert alert--info">
          Chave PIX do Chico será exibida na tela de confirmação. O pagamento é combinado diretamente com o Chico — este protótipo não processa pagamento real.
        </div>
      )}

      {draft.payment === 'dinheiro' && (
        <div className="stack">
          <label className="checkbox-option" data-checked={draft.needsChange || undefined}>
            <input type="checkbox" checked={draft.needsChange} onChange={(e) => setNeedsChange(e.target.checked)} className="sr-only" />
            <span className="selection-dot selection-dot--square" aria-hidden="true">
              {draft.needsChange && <Check size={13} color="#fff" strokeWidth={3} />}
            </span>
            <span>Preciso de troco</span>
          </label>
          {draft.needsChange && (
            <div className="field">
              <label htmlFor="troco">Troco para quanto?</label>
              <input
                id="troco"
                inputMode="decimal"
                placeholder="Ex.: 50"
                value={changeInput}
                onChange={(e) => setChangeInput(e.target.value)}
                aria-invalid={touched && !changeValid || undefined}
              />
              {touched && !changeValid && (
                <span className="field__error">O valor precisa ser maior ou igual ao total ({formatCurrency(total)}).</span>
              )}
            </div>
          )}
        </div>
      )}

      {hasAlcohol && (
        <div className="alert alert--warn stack" style={{ alignItems: 'flex-start' }}>
          <label className="checkbox-option" data-checked={draft.ageConfirmed || undefined} style={{ background: 'transparent', border: 'none', padding: 0 }}>
            <input type="checkbox" checked={draft.ageConfirmed} onChange={(e) => setAgeConfirmed(e.target.checked)} className="sr-only" />
            <span className="selection-dot selection-dot--square" aria-hidden="true">
              {draft.ageConfirmed && <Check size={13} color="#fff" strokeWidth={3} />}
            </span>
            <span>Confirmo que tenho 18 anos ou mais.</span>
          </label>
          <span style={{ fontSize: 12 }}>A entrega de bebidas alcoólicas poderá exigir confirmação de idade no recebimento.</span>
          {touched && hasAlcohol && !draft.ageConfirmed && (
            <span className="field__error">Confirme a maioridade para continuar.</span>
          )}
        </div>
      )}

      <button type="button" className="btn btn--primary btn--block" onClick={handleContinue}>
        Continuar
      </button>
    </div>
  );
}
