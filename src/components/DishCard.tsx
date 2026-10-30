import { ArrowUpRight, Check, Plus } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { Dish } from "../types/dish";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../lib/utils";

export function DishCard({
  dish,
  onExplore,
  onAdded,
}: {
  dish: Dish;
  onExplore: (dish: Dish) => void;
  onAdded: (name: string) => void;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );
  function add() {
    addItem(dish);
    setAdded(true);
    onAdded(dish.name);
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setAdded(false), 1500);
  }
  return (
    <article className="dish-card">
      <button
        className="dish-photo-button"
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
        />
        <span className="photo-explore glass">
          <ArrowUpRight size={20} />
          <span>Ver plato</span>
        </span>
      </button>
      <div className="dish-meta">
        <span>{dish.flavors.slice(0, 2).join(" · ")}</span>
        <span>
          {dish.spice === 0
            ? "Sin picante"
            : ["", "Poco picante", "Picante medio", "Muy picante"][dish.spice]}
        </span>
      </div>
      <button className="dish-name" onClick={() => onExplore(dish)}>
        <h3>{dish.name}</h3>
      </button>
      <p className="dish-description">{dish.description}</p>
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
    </article>
  );
}
