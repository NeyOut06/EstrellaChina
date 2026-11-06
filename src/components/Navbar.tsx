import { ArrowUpRight, ShoppingBag } from "@phosphor-icons/react";
import { useCart } from "../hooks/useCart";
export function Navbar({ onCart }: { onCart: () => void }) {
  const { count } = useCart();
  return (
    <header className="site-header">
      <a className="skip-link" href="#carta">
        Ir a la carta
      </a>
      <nav className="navbar" aria-label="Navegación principal">
        <a className="brand" href="#inicio" aria-label="Estrella China, inicio">
          <img
            src="/images/logo-oficial-crop.webp"
            width="128"
            height="88"
            alt="Chifa Estrella China"
          />
        </a>
        <div className="nav-actions">
          <a className="nav-location" href="#visitanos">
            Visítanos <ArrowUpRight size={15} />
          </a>
          <button
            className="cart-trigger"
            onClick={onCart}
            aria-label={`Abrir mi pedido, ${count} productos`}
          >
            <ShoppingBag size={21} />
            <span>Mi pedido</span>
            <b>{count}</b>
          </button>
        </div>
      </nav>
    </header>
  );
}
