import { useMemo, useState } from 'react';
import { Search, X, Clock, Bike, Store } from 'lucide-react';
import { categories, beverageSubgroups } from '../data/categories';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { storeConfig, isStoreOpenNow } from '../data/store';
import { useEffectiveProducts } from '../hooks/useProducts';

export function HomePage() {
  const [query, setQuery] = useState('');
  const products = useEffectiveProducts();
  const open = isStoreOpenNow();

  const featured = useMemo(() => products.filter((p) => p.featured && p.available), [products]);

  const filtered = useMemo(() => {
    if (!query.trim()) return null;
    const q = query.trim().toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [query, products]);

  return (
    <div>
      <h1 className="sr-only">Cardápio Chico Truck</h1>

      {/* Abertura de marca — achado AVS-01/AVS-03: Home não tinha nenhuma seção de
          Impacto/Narrativa; hero resolve isso sem depender de foto real do produto. */}
      <section className="hero hero--card">
        <span className="hero__mark">
          <img src="brand/chico-logo-256.webp" alt="" />
        </span>
        <h2 className="hero__title">Lanches, pastéis e espetinhos feitos do jeito do Chico.</h2>
        <p className="hero__lead">Comida de verdade, feita na chapa e no espeto — peça pelo app oficial do truck.</p>
        <div className="hero__meta">
          <span className={`status-pill ${open ? 'open' : 'closed'}`}>{open ? 'Aberto agora' : 'Fechado agora'}</span>
          <span className="hero__meta-item">
            <Clock size={15} aria-hidden="true" /> {storeConfig.estimatedPrepTime}
          </span>
          <span className="hero__meta-item">
            <Bike size={15} aria-hidden="true" /> {storeConfig.deliveryEnabled ? 'Entrega' : 'Só retirada'}
          </span>
          <span className="hero__meta-item">
            <Store size={15} aria-hidden="true" /> {storeConfig.pickupEnabled ? 'Retirada' : 'Só entrega'}
          </span>
        </div>
      </section>

      <div className="stack">
        <div className="search-box">
          <Search size={18} color="var(--cinza-medio)" aria-hidden="true" />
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
          {query && (
            <button type="button" className="search-box__clear" onClick={() => setQuery('')} aria-label="Limpar busca">
              <X size={16} aria-hidden="true" />
            </button>
          )}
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
              <div>
                <h2>Os preferidos da casa</h2>
                <p>Mais pedidos do cardápio</p>
              </div>
            </div>
            <div className="product-grid">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} highlight="mais-pedido" />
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
    </div>
  );
}
