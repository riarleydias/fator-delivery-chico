import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { Volume2, VolumeX } from 'lucide-react';
import { useOrders } from '../../state/OrdersContext';
import { readLocal, writeLocal } from '../../storage/local';
import { STORAGE_KEYS } from '../../storage/keys';
import { playOrderBeep } from '../../utils/beep';

export function AdminLayout() {
  const { orders, unseenCount } = useOrders();
  const [muted, setMuted] = useState(() => readLocal(STORAGE_KEYS.soundMuted, false));
  const previousCount = useRef(orders.length);

  useEffect(() => {
    if (orders.length > previousCount.current && !muted) {
      playOrderBeep();
    }
    previousCount.current = orders.length;
  }, [orders.length, muted]);

  function toggleMute() {
    setMuted((m) => {
      writeLocal(STORAGE_KEYS.soundMuted, !m);
      return !m;
    });
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__row container">
          <Link to="/admin" className="brand-lockup">
            <span className="brand-lockup__mark">
              <img src="brand/chico-logo-128.webp" alt="" />
            </span>
            <span className="brand-lockup__name">Painel — Chico Truck</span>
          </Link>
          <div className="header-actions">
            <button type="button" className="btn btn--secondary btn--sm" onClick={toggleMute}>
              {muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
              {muted ? 'Som desligado' : 'Som ligado'}
            </button>
          </div>
        </div>
        <nav className="category-nav container" aria-label="Navegação do painel" style={{ paddingBottom: 12 }}>
          <NavLink to="/admin" end className="category-chip">
            Dashboard
          </NavLink>
          <NavLink to="/admin/pedidos" className="category-chip">
            Pedidos{unseenCount > 0 ? ` (${unseenCount} novo${unseenCount > 1 ? 's' : ''})` : ''}
          </NavLink>
          <NavLink to="/admin/cardapio" className="category-chip">
            Cardápio
          </NavLink>
          <NavLink to="/admin/configuracoes" className="category-chip">
            Configurações
          </NavLink>
          <NavLink to="/" className="category-chip" style={{ marginLeft: 'auto' }}>
            Ver loja
          </NavLink>
        </nav>
      </header>
      <main className="page container">
        <Outlet />
      </main>
      <p className="muted container" style={{ fontSize: 11, paddingBottom: 24 }}>
        Painel demonstrativo — no protótipo, o aviso de novo pedido funciona entre abas do mesmo navegador via evento{' '}
        <code>storage</code>. Na versão real, isso depende de sincronização em tempo real com backend entre dispositivos
        diferentes.
      </p>
    </div>
  );
}
