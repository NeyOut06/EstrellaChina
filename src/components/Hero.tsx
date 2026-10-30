import { ArrowDown, ArrowUpRight, Cube, MapPin } from "@phosphor-icons/react";
import type { Dish } from "../types/dish";
import { formatPrice } from "../lib/utils";

export function Hero({
  featured,
  immersive,
  onExplore,
}: {
  featured: Dish;
  immersive?: Dish;
  onExplore: (dish: Dish) => void;
}) {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-title">
        <h1 id="hero-title">
          Dos culturas.
          <br />
          <em>Un mismo antojo.</em>
        </h1>
        <p>Tradición cantonesa. Corazón peruano.</p>
      </div>
      <div className="hero-stage">
        <img
          className="hero-dish"
          src="/images/kamlu-cutout-v2.webp"
          alt="Kam lu wantán: wantanes crocantes, verduras y salsa agridulce"
          width="1024"
          height="1024"
          fetchPriority="high"
          onError={(e) => {
            e.currentTarget.src = "/images/kam-lu-wantan.webp";
            e.currentTarget.classList.add("hero-dish-fallback");
          }}
        />
        <button
          className="hero-dish-note glass glass-dark"
          onClick={() => onExplore(featured)}
        >
          <span>
            <strong>{featured.name}</strong>
            <small>Agridulce. Crocante. Para compartir.</small>
          </span>
          <ArrowUpRight size={20} />
          <b>
            {formatPrice(featured.price)}
            <small>precio de demostración</small>
          </b>
        </button>
        <div className="hero-action">
          <a href="#carta" className="button-primary">
            Explorar la carta <ArrowDown size={18} />
          </a>
          {immersive && (
            <button className="hero-360" onClick={() => onExplore(immersive)}>
              <Cube size={18} /> Ver un plato en 360° <ArrowUpRight size={16} />
            </button>
          )}
        </div>
      </div>
      <div className="hero-baseline">
        <span>Chifa Estrella China</span>
        <span>
          <MapPin size={15} /> Chorrillos, Lima
        </span>
        <span>Delivery y recojo en local</span>
      </div>
    </section>
  );
}
