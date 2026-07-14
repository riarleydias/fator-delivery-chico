import { useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getAddonGroup } from '../data/addonGroups';
import { useEffectiveProduct } from '../hooks/useProducts';
import { useCart } from '../state/CartContext';
import { QuantityStepper } from '../components/QuantityStepper';
import { PriceRow } from '../components/PriceRow';
import { EmptyState } from '../components/EmptyState';
import {
  collectAddonSelections,
  computeUnitPrice,
  computeVariantLabel,
  isSelectionComplete,
} from '../services/pricing';

export function ProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = useEffectiveProduct(productId);

  const [variants, setVariants] = useState<Record<string, string>>({});
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  const groupLimits = useMemo(() => {
    if (!product) return [];
    return product.addonGroupIds
      .map((id) => getAddonGroup(id))
      .filter((g): g is NonNullable<typeof g> => Boolean(g));
  }, [product]);

  if (!product) {
    return (
      <EmptyState
        asPageTitle
        title="Produto não encontrado"
        description="Esse item pode ter sido removido do cardápio."
        action={
          <Link to="/" className="btn btn--primary">
            Voltar ao cardápio
          </Link>
        }
      />
    );
  }

  const complete = isSelectionComplete(product, variants);
  const unitPrice = computeUnitPrice(product, variants, addonIds);
  // Achado real do gate de QA: sem isso, item com preço ainda não confirmado
  // (ex.: Cerveja Original 600ml) mostrava "R$ 0,00" e podia ir pro carrinho de graça.
  const priceProvisional =
    product.variantGroups.length > 0
      ? product.variantGroups.some((g) => g.options.find((o) => o.id === variants[g.id])?.priceProvisional)
      : Boolean(product.basePriceProvisional);

  function toggleAddon(groupId: string, optionId: string, max: number | null) {
    setAddonIds((prev) => {
      if (prev.includes(optionId)) return prev.filter((id) => id !== optionId);
      const group = getAddonGroup(groupId);
      const selectedInGroup = prev.filter((id) => group?.options.some((o) => o.id === id));
      if (max !== null && selectedInGroup.length >= max) return prev;
      return [...prev, optionId];
    });
  }

  function handleAdd() {
    if (!product || !complete || !product.available) return;
    const addons = collectAddonSelections(product, addonIds);
    addItem({
      productId: product.id,
      productName: product.name,
      selectedVariants: variants,
      variantLabel: computeVariantLabel(product, variants),
      addons,
      quantity,
      note: note.trim() || undefined,
      unitPrice,
      alcohol: product.alcohol === 'alcoholic',
    });
    setAdded(true);
    setTimeout(() => navigate('/carrinho'), 500);
  }

  return (
    <div className="stack">
      <div className="product-card__media" style={{ borderRadius: 'var(--radius-card)', border: '1px solid var(--linha)' }}>
        {product.imageStatus === 'missing' ? 'Foto em atualização' : product.name}
      </div>

      <div>
        <h1>{product.name}</h1>
        {product.fullDescription && <p className="muted" style={{ marginTop: 8 }}>{product.fullDescription}</p>}
      </div>

      {!product.available && <div className="alert alert--error">Esse item está esgotado no momento.</div>}

      {product.variantGroups.map((group) => (
        <fieldset key={group.id} style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 700, marginBottom: 8 }}>
            {group.name} {group.required && <span className="muted">— obrigatório</span>}
          </legend>
          <div className="radio-group">
            {group.options.map((opt) => (
              <label key={opt.id} className="radio-option" data-checked={variants[group.id] === opt.id || undefined}>
                <input
                  type="radio"
                  name={group.id}
                  value={opt.id}
                  checked={variants[group.id] === opt.id}
                  onChange={() => setVariants((prev) => ({ ...prev, [group.id]: opt.id }))}
                />
                <span style={{ flex: 1 }}>
                  {group.id === 'tipo-hamburguer' ? (
                    <span className={`tag ${opt.id === 'tradicional' ? 'tag--tradicional' : 'tag--artesanal'}`}>
                      {opt.label}
                    </span>
                  ) : (
                    opt.label
                  )}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  {opt.priceProvisional ? 'a confirmar' : opt.price !== undefined ? `R$ ${opt.price.toFixed(2).replace('.', ',')}` : ''}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      {groupLimits.map((group) => (
        <fieldset key={group.id} style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 700, marginBottom: 8 }}>
            {group.name}
            {group.max !== null && <span className="muted"> — até {group.max}</span>}
          </legend>
          <div className="checkbox-row">
            {group.options.map((opt) => (
              <label key={opt.id} className="checkbox-option" data-checked={addonIds.includes(opt.id) || undefined}>
                <input
                  type="checkbox"
                  checked={addonIds.includes(opt.id)}
                  onChange={() => toggleAddon(group.id, opt.id, group.max)}
                />
                <span style={{ flex: 1 }}>{opt.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>+ R$ {opt.price.toFixed(2).replace('.', ',')}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <div className="field">
        <label htmlFor="obs">Observação (opcional)</label>
        <textarea
          id="obs"
          placeholder="Ex.: sem cebola, ponto da carne bem passado…"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={200}
        />
      </div>

      <div className="row row--between">
        <QuantityStepper value={quantity} onChange={setQuantity} label="Quantidade" />
        <PriceRow label="Subtotal" value={unitPrice * quantity} provisional={priceProvisional} />
      </div>

      {!complete && <p className="field__error">Escolha as opções obrigatórias acima para continuar.</p>}
      {priceProvisional && (
        <p className="field__error">Preço ainda não confirmado com o Chico — este item não pode ser adicionado agora.</p>
      )}

      <button
        type="button"
        className="btn btn--primary btn--block"
        disabled={!complete || !product.available || priceProvisional}
        onClick={handleAdd}
      >
        {added ? 'Adicionado!' : 'Adicionar ao carrinho'}
      </button>
    </div>
  );
}
