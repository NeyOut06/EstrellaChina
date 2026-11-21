import { ArrowDown, ArrowUpRight, Cube, MapPin } from "@phosphor-icons/react";
import type { Dish } from "../types/dish";
import { formatPrice } from "../lib/utils";

export function Hero({
  featured,
  immersive,
  onExplore,
  branchName,
}: {
  featured: Dish;
  immersive?: Dish;
  onExplore: (dish: Dish) => void;
  branchName?: string;
}) {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          El sabor
          <br />
          <em>que nos reúne.</em>
        </h1>
        <p>
          Cocina cantonesa, corazón peruano. Explora la carta, elige tus favoritos
          y arma tu pedido.
        </p>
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
        <div className="hero-location">
          <MapPin size={17} />
          <span>{branchName && <>{branchName} <b>·</b> </>}Delivery y recojo</span>
        </div>
      </div>
      <div className="hero-stage">
        <img
          className="hero-dish"
          src="/images/kamlu-cutout-v2.webp"
          alt="Kam lu wantán: wantanes crocantes, verduras y salsa agridulce"
          width="960"
          height="1200"
          fetchPriority="high"
          onError={(e) => {
            e.currentTarget.src = "/images/kam-lu-wantan.webp";
            e.currentTarget.classList.add("hero-dish-fallback");
          }}
        />
        <button
          className="hero-dish-note glass"
          onClick={() => onExplore(featured)}
        >
          <span className="hero-note-copy">
            <strong>{featured.name}</strong>
            <small>Un antojo para compartir.</small>
          </span>
          <b>
            {formatPrice(featured.price)}
          </b>
          <ArrowUpRight size={20} />
        </button>
      </div>
    </section>
  );
}
