import { useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { getAddonGroup } from '../data/addonGroups';
import { useEffectiveProduct } from '../hooks/useProducts';
import { useCart } from '../state/CartContext';
import { QuantityStepper } from '../components/QuantityStepper';
import { PriceRow } from '../components/PriceRow';
import { EmptyState } from '../components/EmptyState';
import { categoryIcon } from '../utils/categoryIcon';
import { formatCurrency } from '../utils/format';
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
  const priceProvisional =
    product.variantGroups.length > 0
      ? product.variantGroups.some((g) => g.options.find((o) => o.id === variants[g.id])?.priceProvisional)
      : Boolean(product.basePriceProvisional);
  const Icon = categoryIcon(product.categoryId);
  const disabled = !complete || !product.available || priceProvisional;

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
    if (!product || disabled) return;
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
      <div className="pdp-media">
        <Icon size={40} strokeWidth={1.5} aria-hidden="true" />
        <span className="pdp-media-label">Foto em atualização</span>
      </div>

      <div>
        <h1>{product.name}</h1>
        {product.fullDescription && (
          <p className="muted" style={{ marginTop: 8 }}>
            {product.fullDescription}
          </p>
        )}
      </div>

      {!product.available && <div className="alert alert--error">Esse item está esgotado no momento.</div>}

      {product.variantGroups.map((group) => (
        <fieldset key={group.id} className="pdp-fieldset">
          <legend className="pdp-legend">
            {group.name} {group.required && <span className="muted">— obrigatório</span>}
          </legend>
          <div className="radio-group">
            {group.options.map((opt) => {
              const checked = variants[group.id] === opt.id;
              return (
                <label key={opt.id} className="radio-option" data-checked={checked || undefined}>
                  <input
                    type="radio"
                    name={group.id}
                    value={opt.id}
                    checked={checked}
                    onChange={() => setVariants((prev) => ({ ...prev, [group.id]: opt.id }))}
                    className="sr-only"
                  />
                  <span className="selection-dot" aria-hidden="true">
                    {checked && <Check size={13} color="#fff" strokeWidth={3} />}
                  </span>
                  <span style={{ flex: 1 }}>{opt.label}</span>
                  <span className="pdp-option-price">
                    {opt.priceProvisional ? 'a confirmar' : opt.price !== undefined ? formatCurrency(opt.price) : ''}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      {groupLimits.map((group) => (
        <fieldset key={group.id} className="pdp-fieldset">
          <legend className="pdp-legend">
            {group.name}
            {group.max !== null && <span className="muted"> — até {group.max}</span>}
          </legend>
          <div className="checkbox-row">
            {group.options.map((opt) => {
              const checked = addonIds.includes(opt.id);
              return (
                <label key={opt.id} className="checkbox-option" data-checked={checked || undefined}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAddon(group.id, opt.id, group.max)}
                    className="sr-only"
                  />
                  <span className="selection-dot selection-dot--square" aria-hidden="true">
                    {checked && <Check size={13} color="#fff" strokeWidth={3} />}
                  </span>
                  <span style={{ flex: 1 }}>{opt.name}</span>
                  <span className="pdp-option-price">+ {formatCurrency(opt.price)}</span>
                </label>
              );
            })}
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

      {!complete && <p className="field__error">Escolha as opções obrigatórias acima para continuar.</p>}
      {priceProvisional && (
        <p className="field__error">Preço ainda não confirmado com o Chico — este item não pode ser adicionado agora.</p>
      )}

      <div className="pdp-sticky-cta">
        <div className="row row--between" style={{ marginBottom: 12 }}>
          <QuantityStepper value={quantity} onChange={setQuantity} label="Quantidade" />
          <PriceRow label="Subtotal" value={unitPrice * quantity} provisional={priceProvisional} />
        </div>
        <button type="button" className="btn btn--primary btn--block" disabled={disabled} onClick={handleAdd}>
          {added ? 'Adicionado!' : `Adicionar — ${priceProvisional ? 'a confirmar' : formatCurrency(unitPrice * quantity)}`}
        </button>
      </div>
    </div>
  );
}
