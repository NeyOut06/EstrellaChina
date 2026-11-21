import { BowlFood, Check, Plus, UsersThree } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import type { Dish } from "../types/dish";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../lib/utils";
import { categories } from "../data/menu";
export function DishCard({
  dish,
  onExplore,
  onAdded,
  priority = false,
}: {
  dish: Dish;
  onExplore: (dish: Dish) => void;
  onAdded: (name: string) => void;
  priority?: boolean;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const configurable = Boolean(dish.choiceGroups?.length);
  const variablePrice = dish.choiceGroups?.some((group) =>
    group.options.some((option) => (option.priceDelta ?? 0) > 0),
  );
  function add() {
    if (configurable) {
      onExplore(dish);
      return;
    }
    addItem(dish);
    onAdded(dish.name);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  }
  return (
    <article className="dish-card" data-dish-id={dish.id}>
      <button
        className={`dish-photo-button${dish.image ? " has-photo" : ""}`}
        onClick={() => onExplore(dish)}
        aria-label={`Ver ${dish.name}`}
      >
        {dish.image ? (
          <img
            src={dish.image}
            alt={`${dish.imageIsReference ? "Foto referencial de " : ""}${dish.name}`}
            width="400"
            height="320"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
          />
        ) : (
          <span className="dish-media-identity">
            {dish.people ? (
              <UsersThree size={42} weight="light" />
            ) : (
              <BowlFood size={42} weight="light" />
            )}
            <span>
              {dish.people
                ? `${dish.people} personas`
                : (categories.find((item) => item.id === dish.category)?.name ??
                  "Especialidad")}
            </span>
            <small>Estrella China</small>
          </span>
        )}
        {dish.imageIsReference ? (
          <span className="reference-label">Foto referencial</span>
        ) : null}
        {dish.badges?.length ? (
          <span className="dish-badges">
            {dish.badges.map((badge) => (
              <span key={badge} className={badge === "Picante" ? "spicy" : ""}>
                {badge}
              </span>
            ))}
          </span>
        ) : null}
      </button>
      <div className="dish-card-content">
        <button className="dish-name" onClick={() => onExplore(dish)}>
          <h3>{dish.name}</h3>
        </button>
        <p className="dish-card-hint">
          {dish.section === "menu"
            ? "Incluye entrada"
            : dish.people
              ? `Para ${dish.people} personas`
              : dish.choiceGroups?.some((group) => group.id === "porcion")
                ? "Elige tu porción"
                : configurable
                  ? "Personaliza tu plato"
                  : "A la carta"}
        </p>
        {dish.pricingNote && (
          <p className="card-price-note">
            {dish.pricingNote.includes("Tarjeta")
              ? "Con Tarjeta Dcto."
              : "Precio por confirmar"}
          </p>
        )}
        <div className="dish-card-bottom">
          <span className="dish-price">
            {variablePrice && <small>Desde </small>}
            {formatPrice(dish.price)}
          </span>
          <button
            className={`add-button${added ? " added" : ""}`}
            onClick={add}
            aria-label={`${configurable ? "Elegir opciones de" : "Agregar"} ${dish.name}${configurable ? "" : " al pedido"}`}
          >
            {added ? <Check size={21} /> : <Plus size={21} />}
            <span className="sr-only">
              {configurable ? "Elegir" : "Agregar"}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
