import { AlertTriangle, Check } from 'lucide-react';
import { categories } from '../../data/categories';
import { useEffectiveProducts } from '../../hooks/useProducts';
import { setMenuOverride } from '../../storage/menuOverrides';
import { formatCurrency } from '../../utils/format';

export function AdminMenu() {
  const products = useEffectiveProducts();

  return (
    <div className="stack">
      <h1>Cardápio</h1>
      <p className="muted">
        Demonstração de edição — alternar disponibilidade/destaque aqui já reflete na loja (mesmo navegador). Edição completa
        de preço/foto/descrição fica para o sistema real.
      </p>

      {categories.map((category) => {
        const items = products.filter((p) => p.categoryId === category.id);
        if (items.length === 0) return null;
        return (
          <div key={category.id} className="stack">
            <h2>{category.name}</h2>
            {items.map((product) => (
              <div key={product.id} className="admin-row" style={{ flexWrap: 'wrap' }}>
                <div>
                  <strong>{product.name}</strong>
                  <div className="muted" style={{ fontSize: 13 }}>
                    {product.variantGroups.length > 0
                      ? `A partir de ${product.basePriceProvisional ? 'a confirmar' : formatCurrency(product.variantGroups[0].options[0].price ?? product.basePrice)}`
                      : product.basePriceProvisional
                        ? 'Preço a confirmar'
                        : formatCurrency(product.basePrice)}
                  </div>
                  {product.internalNote && (
                    <div className="muted" style={{ fontSize: 12, marginTop: 4, display: 'flex', alignItems: 'flex-start', gap: 4 }}>
                      <AlertTriangle size={13} style={{ marginTop: 2, flexShrink: 0 }} aria-hidden="true" />
                      {product.internalNote}
                    </div>
                  )}
                </div>
                <div className="row">
                  <label className="checkbox-option" data-checked={product.featured || undefined} style={{ padding: '6px 10px' }}>
                    <input
                      type="checkbox"
                      checked={product.featured}
                      onChange={(e) => setMenuOverride(product.id, { featured: e.target.checked })}
                      className="sr-only"
                    />
                    <span className="selection-dot selection-dot--square" aria-hidden="true">
                      {product.featured && <Check size={12} color="#fff" strokeWidth={3} />}
                    </span>
                    <span style={{ fontSize: 13 }}>Destaque</span>
                  </label>
                  <label className="checkbox-option" data-checked={product.available || undefined} style={{ padding: '6px 10px' }}>
                    <input
                      type="checkbox"
                      checked={product.available}
                      onChange={(e) => setMenuOverride(product.id, { available: e.target.checked })}
                      className="sr-only"
                    />
                    <span className="selection-dot selection-dot--square" aria-hidden="true">
                      {product.available && <Check size={12} color="#fff" strokeWidth={3} />}
                    </span>
                    <span style={{ fontSize: 13 }}>Disponível</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
