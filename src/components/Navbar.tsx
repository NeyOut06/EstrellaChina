import { ArrowUpRight, CaretDown, MapPin, ShoppingBag } from "@phosphor-icons/react";
import type { RefObject } from "react";
import { useCart } from "../hooks/useCart";
export function Navbar({ onCart, onBranch, branchName, branchTrigger }: {
  onCart: () => void;
  onBranch: () => void;
  branchName?: string;
  branchTrigger: RefObject<HTMLButtonElement | null>;
}) {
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
          <a className="nav-location branch-visit" href="#visitanos">
            Visítanos <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="branch-trigger"
            ref={branchTrigger}
            onClick={onBranch}
            aria-haspopup="dialog"
            aria-label={branchName ? `Cambiar sede. Sede actual: ${branchName}` : "Elegir sede"}
          >
            <MapPin size={17} aria-hidden="true" />
            <span>{branchName ?? "Sede"}</span>
            <CaretDown size={14} aria-hidden="true" />
          </button>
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
