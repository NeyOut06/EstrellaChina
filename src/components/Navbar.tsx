import { ArrowUpRight, List, ShoppingBag, X } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { useCart } from "../hooks/useCart";

export function Navbar({ onCart }: { onCart: () => void }) {
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [menuOpen]);
  return (
    <header className="site-header">
      <a className="skip-link" href="#carta">
        Ir a la carta
      </a>
      <nav className="navbar glass" aria-label="Navegación principal">
        <a className="brand" href="#inicio" aria-label="Estrella China, inicio">
          <img
            src="/images/logo-oficial-crop.webp"
            width="138"
            height="92"
            alt="Chifa Estrella China"
          />
        </a>
        <div className="nav-links">
          <a className="nav-active" href="#carta">
            La carta
          </a>
          <a href="#nosotros">Nuestra mesa</a>
          <a href="#visitanos">
            Visítanos <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="nav-actions">
          <button
            className="cart-trigger"
            onClick={onCart}
            aria-label={`Abrir mi pedido, ${count} productos`}
          >
            <ShoppingBag size={20} />
            <span>Mi pedido</span>
            <b>{count}</b>
          </button>
          <button
            className="icon-button mobile-menu-trigger"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <nav
          id="mobile-nav"
          className="mobile-nav glass"
          aria-label="Navegación móvil"
        >
          {[
            ["#carta", "La carta"],
            ["#nosotros", "Nuestra mesa"],
            ["#visitanos", "Visítanos"],
          ].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
              <ArrowUpRight size={18} />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
