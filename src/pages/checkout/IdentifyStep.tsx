import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useCustomer } from '../../state/CustomerContext';
import { useCheckoutDraft } from './CheckoutContext';
import { formatPhoneInput, isValidPhone } from '../../utils/format';

export function IdentifyStep() {
  const { draft } = useCheckoutDraft();
  const { customer, hasSavedData, setIdentity } = useCustomer();
  const navigate = useNavigate();

  const [useSaved, setUseSaved] = useState(hasSavedData);
  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [touched, setTouched] = useState(false);

  if (!draft.fulfillment) return <Navigate to="/checkout" replace />;

  const nameValid = name.trim().length > 1;
  const phoneValid = isValidPhone(phone);
  const canContinue = nameValid && phoneValid && privacyAccepted;

  function handleContinue() {
    setTouched(true);
    if (!canContinue) return;
    setIdentity(name.trim(), phone);
    navigate(draft.fulfillment === 'delivery' ? '/checkout/endereco' : '/checkout/pagamento');
  }

  function handleUseSaved() {
    // Dado já salvo neste dispositivo — o aceite já aconteceu num pedido anterior,
    // não repetimos a pergunta a cada pedido novo.
    navigate(draft.fulfillment === 'delivery' ? '/checkout/endereco' : '/checkout/pagamento');
  }

  return (
    <div className="stack">
      <h1>Quem está fazendo o pedido?</h1>

      {hasSavedData && useSaved ? (
        <div className="alert alert--info stack" style={{ alignItems: 'flex-start' }}>
          <span>
            Olá, <strong>{customer.name}</strong>. Deseja usar novamente seus dados salvos neste dispositivo?
          </span>
          <div className="row" style={{ marginTop: 8 }}>
            <button type="button" className="btn btn--primary btn--sm" onClick={handleUseSaved}>
              Usar meus dados
            </button>
            <button type="button" className="btn btn--secondary btn--sm" onClick={() => setUseSaved(false)}>
              Informar outros dados
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="field">
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={touched && !nameValid || undefined}
              autoComplete="name"
            />
            {touched && !nameValid && <span className="field__error">Informe seu nome.</span>}
          </div>
          <div className="field">
            <label htmlFor="telefone">Telefone (WhatsApp)</label>
            <input
              id="telefone"
              type="tel"
              inputMode="tel"
              placeholder="(00) 00000-0000"
              value={phone}
              onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
              aria-invalid={touched && !phoneValid || undefined}
              autoComplete="tel"
            />
            {touched && !phoneValid && <span className="field__error">Informe um telefone válido, com DDD.</span>}
          </div>

          <label className="checkbox-option" data-checked={privacyAccepted || undefined}>
            <input type="checkbox" checked={privacyAccepted} onChange={(e) => setPrivacyAccepted(e.target.checked)} />
            <span style={{ fontSize: 13 }}>
              Autorizo o uso do meu nome, telefone e endereço só para viabilizar este pedido — sem cadastro, sem senha.
            </span>
          </label>
          {touched && !privacyAccepted && <span className="field__error">Confirme a autorização acima para continuar.</span>}

          <button type="button" className="btn btn--primary btn--block" onClick={handleContinue}>
            Continuar pedido
          </button>
        </>
      )}
    </div>
  );
}
