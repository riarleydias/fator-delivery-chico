import { Link, NavLink, Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ShoppingCart, ClipboardList, House } from 'lucide-react';
import { useCart } from '../state/CartContext';
import { isStoreOpenNow, storeConfig } from '../data/store';

export function CustomerLayout() {
  const { items } = useCart();
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const [open, setOpen] = useState(isStoreOpenNow());

  useEffect(() => {
    const t = setInterval(() => setOpen(isStoreOpenNow()), 60000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__row container">
          <Link to="/" className="brand-lockup" aria-label={`${storeConfig.name} — início`}>
            <span className="brand-lockup__mark">
              <img src="brand/chico-logo-128.webp" alt="" />
            </span>
            <span className="brand-lockup__name">{storeConfig.name}</span>
          </Link>
          <nav className="desktop-nav" aria-label="Navegação principal">
            <NavLink to="/" end>
              Início
            </NavLink>
            <NavLink to="/meus-pedidos">Meus pedidos</NavLink>
          </nav>
          <div className="header-actions">
            <span className={`status-pill ${open ? 'open' : 'closed'}`}>{open ? 'Aberto agora' : 'Fechado agora'}</span>
            <Link to="/carrinho" className="icon-button" aria-label={`Carrinho, ${totalQty} ${totalQty === 1 ? 'item' : 'itens'}`}>
              <ShoppingCart size={20} strokeWidth={2} aria-hidden="true" />
              {totalQty > 0 && <span className="icon-button__badge">{totalQty}</span>}
            </Link>
          </div>
        </div>
        {!open && (
          <div className="info-bar" style={{ background: 'rgba(0,0,0,0.2)', border: 'none', color: 'rgba(255,255,255,0.8)' }}>
            <span>{storeConfig.closedMessage}</span>
          </div>
        )}
      </header>

      <main className="page container">
        <Outlet />
      </main>

      <a
        className="whatsapp-float"
        href={`https://wa.me/${storeConfig.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            fill="#fff"
            d="M12 2a10 10 0 0 0-8.6 15.06L2 22l5.06-1.36A10 10 0 1 0 12 2Zm0 18.15a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3 .8.8-2.93-.2-.3A8.14 8.14 0 1 1 12 20.15Zm4.46-6.1c-.24-.12-1.44-.71-1.67-.79s-.38-.12-.55.12-.64.79-.79.95-.29.18-.53.06a6.6 6.6 0 0 1-1.95-1.2 7.3 7.3 0 0 1-1.35-1.68c-.14-.24 0-.37.11-.49s.24-.29.36-.43a1.6 1.6 0 0 0 .24-.4.44.44 0 0 0 0-.42c-.06-.12-.55-1.33-.76-1.82s-.4-.42-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2 4.77 4.77 0 0 0 1 2.51 10.9 10.9 0 0 0 4.2 3.72c.59.25 1.05.4 1.41.52a3.4 3.4 0 0 0 1.56.1 2.55 2.55 0 0 0 1.67-1.18 2.07 2.07 0 0 0 .14-1.18c-.06-.1-.22-.16-.46-.28Z"
          />
        </svg>
      </a>

      <nav className="bottom-nav" aria-label="Navegação principal">
        <NavLink to="/" end>
          <House size={20} strokeWidth={2} aria-hidden="true" />
          Início
        </NavLink>
        <NavLink to="/carrinho">
          <ShoppingCart size={20} strokeWidth={2} aria-hidden="true" />
          Carrinho{totalQty > 0 ? ` (${totalQty})` : ''}
        </NavLink>
        <NavLink to="/meus-pedidos">
          <ClipboardList size={20} strokeWidth={2} aria-hidden="true" />
          Pedidos
        </NavLink>
      </nav>
    </div>
  );
}
