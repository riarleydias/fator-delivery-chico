import { useMemo, useState } from 'react';
import { categories, beverageSubgroups } from '../data/categories';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { storeConfig } from '../data/store';
import { useEffectiveProducts } from '../hooks/useProducts';

export function HomePage() {
  const [query, setQuery] = useState('');
  const products = useEffectiveProducts();

  const featured = useMemo(() => products.filter((p) => p.featured && p.available), [products]);

  const filtered = useMemo(() => {
    if (!query.trim()) return null;
    const q = query.trim().toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [query, products]);

  return (
    <div className="stack">
      <h1 className="sr-only">Cardápio Chico Truck</h1>
      <div className="info-bar" style={{ border: 'none', padding: '0' }}>
        <span>⏱ {storeConfig.estimatedPrepTime}</span>
        <span>🛵 {storeConfig.deliveryEnabled ? 'Entrega disponível' : 'Só retirada'}</span>
        <span>🏠 {storeConfig.pickupEnabled ? 'Retirada disponível' : 'Só entrega'}</span>
      </div>

      <div className="search-box">
        <span aria-hidden="true">🔎</span>
        <label htmlFor="busca-cardapio" className="sr-only">
          Buscar produto pelo nome
        </label>
        <input
          id="busca-cardapio"
          type="search"
          placeholder="Buscar no cardápio…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <nav className="category-nav" aria-label="Categorias do cardápio">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            className="category-chip"
            onClick={() => {
              // Não usar <a href="#cat-...">: sob HashRouter, um href com "#" vira uma
              // ROTA nova (não uma âncora de rolagem) e cai em 404 — achado real do
              // gate de QA. Rolagem é feita por JS, sem tocar a URL/hash da rota.
              document.getElementById(`cat-${c.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            {c.name}
          </button>
        ))}
      </nav>

      {filtered && (
        <section>
          <div className="section-title">
            <h2>Resultado da busca</h2>
          </div>
          {filtered.length === 0 ? (
            <EmptyState title={`Nenhum resultado para "${query}"`} description="Veja o cardápio completo abaixo." />
          ) : (
            <div className="product-grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>
      )}

      {!filtered && featured.length > 0 && (
        <section>
          <div className="section-title">
            <h2>Destaques</h2>
          </div>
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {!filtered &&
        categories.map((category) => {
          const items = products.filter((p) => p.categoryId === category.id);
          if (items.length === 0) return null;

          if (category.id === 'bebidas') {
            return (
              <section id={`cat-${category.id}`} key={category.id}>
                <div className="section-title">
                  <div>
                    <h2>{category.name}</h2>
                    <p>{category.description}</p>
                  </div>
                </div>
                {beverageSubgroups.map((sub) => {
                  const subItems = items.filter((p) => p.subgroupId === sub.id);
                  if (subItems.length === 0) return null;
                  return (
                    <div key={sub.id} style={{ marginBottom: 24 }}>
                      <h3 style={{ marginBottom: 8 }}>{sub.name}</h3>
                      <div className="product-grid">
                        {subItems.map((p) => (
                          <ProductCard key={p.id} product={p} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </section>
            );
          }

          return (
            <section id={`cat-${category.id}`} key={category.id}>
              <div className="section-title">
                <div>
                  <h2>{category.name}</h2>
                  <p>{category.description}</p>
                </div>
              </div>
              <div className="product-grid">
                {items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          );
        })}
    </div>
  );
}
