import {
  ArrowDown,
  ArrowUpRight,
  CookingPot,
  MapPin,
  Truck,
} from "@phosphor-icons/react";
import type { Dish } from "../types/dish";
import { formatPrice } from "../lib/utils";

export function Hero({
  featured,
  onExplore,
}: {
  featured: Dish;
  onExplore: (dish: Dish) => void;
}) {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          El antojo
          <br />
          nos <span>une.</span>
        </h1>
        <p>
          El fuego del wok. El sabor de siempre.
          <br />
          Tu próximo favorito está en nuestra carta.
        </p>
        <a className="button-primary hero-cta" href="#carta">
          Descubre la carta <ArrowDown size={19} />
        </a>
        <div className="hero-fulfillment">
          <Truck size={18} />
          <span>Delivery</span>
          <i />
          <MapPin size={17} />
          <span>Recojo en local</span>
        </div>
      </div>
      <div className="hero-art">
        <img
          className="hero-image"
          src="/images/hero-chaufa-closeup.webp"
          alt="Arroz chaufa recién preparado, con pollo y cebollita china"
          fetchPriority="high"
          width="1145"
          height="787"
        />
        <div className="hero-image-shade" />
        <div className="photo-wordmark" aria-hidden="true">
          ESTRELLA
          <br />
          CHINA
        </div>
        <div className="hero-caption glass">
          <div>
            <h2>{featured.name}</h2>
            <p>Salteado al wok, lleno de sabor.</p>
          </div>
          <button
            onClick={() => onExplore(featured)}
            aria-label={`Explorar ${featured.name}`}
          >
            <ArrowUpRight size={24} />
          </button>
          <strong>
            {formatPrice(featured.price)}
            <small>precio referencial</small>
          </strong>
        </div>
      </div>
      <div className="hero-bottom">
        <span>
          <CookingPot size={19} /> Tradición cantonesa, corazón peruano
        </span>
        <a href="#carta">
          Algo rico te espera <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}
