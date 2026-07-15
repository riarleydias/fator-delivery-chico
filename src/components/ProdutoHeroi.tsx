import { Link } from 'react-router-dom';
import { Flame } from 'lucide-react';
import type { Product } from '../types/menu';
import { categoryIcon } from '../utils/categoryIcon';
import { formatCurrency } from '../utils/format';

function displayPrice(product: Product): { value: number; provisional: boolean } {
  if (product.variantGroups.length > 0) {
    const first = product.variantGroups[0].options[0];
    return { value: first.price ?? product.basePrice, provisional: Boolean(first.priceProvisional) };
  }
  return { value: product.basePrice, provisional: Boolean(product.basePriceProvisional) };
}

/**
 * Único bloco da Home, além do hero, que usa vermelho/carvão como fundo de
 * área — critério de escolha do produto em docs/v3.1/04_PRODUTOS_HEROIS.md.
 */
export function ProdutoHeroi({ product }: { product: Product }) {
  const price = displayPrice(product);
  const Icon = categoryIcon(product.categoryId);
  const fromLabel = product.variantGroups.length > 0 ? 'a partir de' : 'preço';

  return (
    <section className="produto-heroi" aria-labelledby="produto-heroi-nome">
      <div>
        <span className="produto-heroi__eyebrow">
          <Flame size={13} aria-hidden="true" /> O mais pedido do Chico
        </span>
        <h2 id="produto-heroi-nome" className="produto-heroi__title">{product.name}</h2>
        <p className="produto-heroi__desc">{product.shortDescription}</p>
        <div className="produto-heroi__price-row">
          <span className="produto-heroi__price-label">{fromLabel}</span>
          <span className="produto-heroi__price">{price.provisional ? 'a confirmar' : formatCurrency(price.value)}</span>
        </div>
        <Link to={`/produto/${product.id}`} className="produto-heroi__cta">
          Montar meu lanche
        </Link>
      </div>
      <div className="produto-heroi__media" aria-hidden="true">
        <Icon size={44} strokeWidth={1.5} />
      </div>
    </section>
  );
}
