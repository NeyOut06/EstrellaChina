import { Check, Minus, Plus, X } from "@phosphor-icons/react";
import { useEffect, useId, useRef, useState } from "react";
import type { Dish } from "../types/dish";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../lib/utils";
import { useDialogMotion } from "../hooks/useDialogMotion";
import { DishViewer3D } from "./DishViewer3D";

export function DishDetail({
  dish,
  onClose,
  onAdded,
}: {
  dish: Dish | null;
  onClose: () => void;
  onAdded: (name: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { requestClose, phase } = useDialogMotion(ref, Boolean(dish), onClose, {
    variant: "modal",
  });
  useEffect(() => {
    if (dish) setQuantity(1);
  }, [dish?.id]);
  return (
    <dialog
      ref={ref}
      className="dish-dialog"
      data-dialog-motion="modal"
      data-phase={phase}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      {dish && (
        <div className="dish-detail">
          <button
            className="icon-button detail-close glass"
            aria-label="Cerrar detalle del plato"
            onClick={requestClose}
          >
            <X size={22} />
          </button>
          <DishViewer3D key={dish.id} dish={dish} />
          <div className="detail-copy">
            <span className="detail-category">{dish.flavors.join(" · ")}</span>
            <h2 id={titleId}>{dish.name}</h2>
            <p className="detail-description">{dish.description}</p>
            <div className="spice-detail">
              <Check size={17} />
              <span>
                {
                  [
                    "Sin picante",
                    "Poco picante",
                    "Picante medio",
                    "Muy picante",
                  ][dish.spice]
                }
              </span>
            </div>
            <div className="ingredients">
              <h3>Lo que lo hace especial</h3>
              <p>{dish.ingredients.join(", ")}.</p>
            </div>
            <p className="allergen-note">
              ¿Tienes alguna alergia? Consulta con el restaurante antes de
              pedir.
            </p>
            <div className="detail-order">
              <div className="quantity-control">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity === 1 || phase === "closing"}
                  aria-label="Disminuir cantidad"
                >
                  <Minus size={16} />
                </button>
                <output aria-label="Cantidad">{quantity}</output>
                <button
                  onClick={() => setQuantity(Math.min(99, quantity + 1))}
                  disabled={quantity === 99 || phase === "closing"}
                  aria-label="Aumentar cantidad"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                className="button-primary"
                disabled={phase === "closing"}
                onClick={() => {
                  addItem(dish, quantity);
                  onAdded(dish.name);
                  requestClose();
                }}
              >
                Agregar · {formatPrice(dish.price * quantity)}
                <Plus size={18} />
              </button>
            </div>
            <small className="price-note">
              Precio de demostración, sujeto a confirmación.
            </small>
          </div>
        </div>
      )}
    </dialog>
  );
}
