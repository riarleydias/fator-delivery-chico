import { Link } from 'react-router-dom';
import type { Product } from '../types/menu';
import { PriceRow } from './PriceRow';

function displayPrice(product: Product): { value: number; provisional: boolean } {
  if (product.variantGroups.length > 0) {
    const first = product.variantGroups[0].options[0];
    return { value: first.price ?? product.basePrice, provisional: Boolean(first.priceProvisional) };
  }
  return { value: product.basePrice, provisional: Boolean(product.basePriceProvisional) };
}

export function ProductCard({ product }: { product: Product }) {
  const price = displayPrice(product);
  const fromLabel = product.variantGroups.length > 0 ? 'a partir de' : 'preço';

  return (
    <Link
      to={`/produto/${product.id}`}
      className="product-card"
      data-unavailable={!product.available || undefined}
      aria-disabled={!product.available || undefined}
    >
      <div className="product-card__media">
        {product.imageStatus === 'missing' ? 'Foto em atualização' : product.name}
      </div>
      <div className="product-card__body">
        <span className="product-card__name">{product.name}</span>
        <span className="product-card__desc">{product.shortDescription}</span>
        {!product.available && <span className="tag tag--provisorio">Esgotado no momento</span>}
        <PriceRow label={fromLabel} value={price.value} provisional={price.provisional} />
      </div>
    </Link>
  );
}
