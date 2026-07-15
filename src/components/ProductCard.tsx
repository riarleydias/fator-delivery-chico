import { Link } from 'react-router-dom';
import { Sandwich, Pizza, Flame, CupSoda, ImageOff } from 'lucide-react';
import type { Product } from '../types/menu';
import { PriceRow } from './PriceRow';

function displayPrice(product: Product): { value: number; provisional: boolean } {
  if (product.variantGroups.length > 0) {
    const first = product.variantGroups[0].options[0];
    return { value: first.price ?? product.basePrice, provisional: Boolean(first.priceProvisional) };
  }
  return { value: product.basePrice, provisional: Boolean(product.basePriceProvisional) };
}

const CATEGORY_ICON: Record<string, typeof Sandwich> = {
  lanches: Sandwich,
  sanduiches: Sandwich,
  pasteis: Pizza,
  espetinhos: Flame,
  bebidas: CupSoda,
};

export function ProductCard({ product, highlight }: { product: Product; highlight?: 'mais-pedido' | 'destaque' }) {
  const price = displayPrice(product);
  const fromLabel = product.variantGroups.length > 0 ? 'a partir de' : 'preço';
  const Icon = CATEGORY_ICON[product.categoryId] ?? ImageOff;
  const ctaLabel = product.variantGroups.length > 0 ? 'Escolher opções' : 'Adicionar';

  return (
    <Link
      to={`/produto/${product.id}`}
      className="product-card"
      data-unavailable={!product.available || undefined}
      aria-disabled={!product.available || undefined}
    >
      <div className="product-card__media">
        {!product.available && <span className="selo selo--indisponivel">Esgotado</span>}
        {product.available && highlight === 'mais-pedido' && <span className="selo selo--mais-pedido">Mais pedido</span>}
        {product.available && highlight === 'destaque' && <span className="selo selo--destaque">Destaque</span>}
        <Icon size={28} strokeWidth={1.5} className="product-card__media-icon" aria-hidden="true" />
        <span className="product-card__media-label">Foto em atualização</span>
      </div>
      <div className="product-card__body">
        <span className="product-card__name">{product.name}</span>
        <span className="product-card__desc">{product.shortDescription}</span>
        <div className="product-card__footer">
          <PriceRow label={fromLabel} value={price.value} provisional={price.provisional} />
          <span className="btn btn--dark btn--sm" aria-hidden="true" style={{ pointerEvents: 'none' }}>
            {ctaLabel}
          </span>
        </div>
      </div>
    </Link>
  );
}
