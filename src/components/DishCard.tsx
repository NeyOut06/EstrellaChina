import { ArrowUpRight, Check, Cube, Plus } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { Dish } from "../types/dish";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../lib/utils";

export function DishCard({
  dish,
  onExplore,
  onAdded,
  variant = "standard",
}: {
  dish: Dish;
  onExplore: (dish: Dish) => void;
  onAdded: (name: string) => void;
  variant?: "featured" | "standard" | "compact";
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function add() {
    addItem(dish);
    setAdded(true);
    onAdded(dish.name);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  }
  return (
    <article className={`dish-card dish-card--${variant}`}>
      <button
        className={`dish-photo-button${loaded ? " is-loaded" : ""}`}
        onClick={() => onExplore(dish)}
        aria-label={`Ver detalles de ${dish.name}`}
      >
        <img
          src={dish.image}
          alt={dish.name}
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
        />
        <span className="photo-explore glass">
          <ArrowUpRight size={20} />
        </span>
      </button>
      <div className="dish-card-content">
        <div className="dish-meta">
          <span>{dish.flavors.slice(0, 2).join(" · ")}</span>
          <span>
            {
              ["Sin picante", "Poco picante", "Picante medio", "Muy picante"][
                dish.spice
              ]
            }
          </span>
        </div>
        <button className="dish-name" onClick={() => onExplore(dish)}>
          <h3>{dish.name}</h3>
        </button>
        <p className="dish-description">{dish.description}</p>
        {(dish.modelUrl || dish.sketchfabUid || dish.frames360?.length) && (
          <button className="dish-360-link" onClick={() => onExplore(dish)}>
            <Cube size={16} /> Explorar en 360°
          </button>
        )}
        <div className="dish-card-bottom">
          <span className="dish-price">{formatPrice(dish.price)}</span>
          <button
            className={`add-button${added ? " added" : ""}`}
            onClick={add}
            aria-label={`Agregar ${dish.name} al pedido`}
          >
            {added ? <Check size={18} /> : <Plus size={18} />}
            <span>{added ? "Agregado" : "Agregar"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
