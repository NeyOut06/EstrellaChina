import { BowlFood, Check, Minus, Plus, X } from "@phosphor-icons/react";
import { useEffect, useId, useRef, useState } from "react";
import type { Dish, DishSelections } from "../types/dish";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../lib/utils";
import { itemUnitPrice, normalizeSelections } from "../lib/cart";
import { useDialogMotion } from "../hooks/useDialogMotion";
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
  const groupId = useId();
  const [quantity, setQuantity] = useState(1);
  const [selections, setSelections] = useState<DishSelections>({});
  const { addItem } = useCart();
  const { requestClose, phase } = useDialogMotion(ref, Boolean(dish), onClose, {
    variant: "modal",
  });
  useEffect(() => {
    setQuantity(1);
    setSelections(
      Object.fromEntries(
        (dish?.choiceGroups ?? [])
          .filter(
            (group) =>
              group.id === "porcion" ||
              (!group.required && (group.options[0]?.priceDelta ?? 0) === 0),
          )
          .map((group) => [group.id, group.options[0].id]),
      ),
    );
  }, [dish?.id]);
  const valid = dish ? normalizeSelections(dish, selections) !== null : false;
  const missing =
    dish?.choiceGroups?.filter(
      (group) => group.required && !selections[group.id],
    ).length ?? 0;
  const price = dish ? itemUnitPrice({ dish, selections }) : 0;
  return (
    <dialog
      ref={ref}
      className="dish-dialog configure-dialog"
      data-dialog-motion="modal"
      data-phase={phase}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      {dish && (
        <div className="dish-detail configurator">
          <div className="config-close-bar">
            <button
              className="icon-button detail-close"
              aria-label="Cerrar detalle del plato"
              onClick={requestClose}
            >
              <X size={23} />
            </button>
          </div>
          {dish.image ? (
            <div className="config-photo">
              <img
                src={dish.image}
                alt={`${dish.imageIsReference ? "Foto referencial de " : ""}${dish.name}`}
                width="960"
                height="640"
                decoding="async"
              />
              {dish.imageIsReference ? (
                <span className="reference-label">Foto referencial</span>
              ) : null}
            </div>
          ) : (
            <div className="config-symbol">
              <BowlFood size={40} weight="light" />
              <span>Chifa Estrella China</span>
            </div>
          )}
          <div className="detail-copy">
            <h2 id={titleId}>{dish.name}</h2>
            <p className="detail-category">
              {dish.section === "menu"
                ? "Menú personal · entrada incluida"
                : dish.section === "familiares"
                  ? `Combo para ${dish.people} personas`
                  : "A la carta"}
            </p>
            <p className="detail-description">{dish.description}</p>
            {dish.badges?.length ? (
              <div className="detail-badges">
                {dish.badges.map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
              </div>
            ) : null}
            {dish.included?.length ? (
              <div className="config-included">
                <h3>Este combo incluye</h3>
                <ul>
                  {dish.included.map((item, index) => (
                    <li key={`${index}-${item}`}>
                      <Check size={15} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {dish.choiceGroups?.map((group) => (
              <fieldset className="choice-group" key={group.id}>
                <legend>
                  {group.label}{" "}
                  <small>
                    {group.required ? "Elige una opción" : "Opcional"}
                  </small>
                </legend>
                {!group.required &&
                  !group.options.some(
                    (option) => (option.priceDelta ?? 0) === 0,
                  ) && (
                    <label
                      className={`choice-option${!selections[group.id] ? " selected" : ""}`}
                    >
                      <input
                        type="radio"
                        name={`${groupId}-${group.id}`}
                        value=""
                        checked={!selections[group.id]}
                        onChange={() =>
                          setSelections((value) => ({
                            ...value,
                            [group.id]: "",
                          }))
                        }
                      />
                      <span>Sin agregar</span>
                    </label>
                  )}
                {group.options.map((option) => (
                  <label
                    key={option.id}
                    className={`choice-option${selections[group.id] === option.id ? " selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`${groupId}-${group.id}`}
                      value={option.id}
                      checked={selections[group.id] === option.id}
                      onChange={() =>
                        setSelections((value) => ({
                          ...value,
                          [group.id]: option.id,
                        }))
                      }
                    />
                    <span>{option.label}</span>
                    <small>
                      {(option.priceDelta ?? 0) > 0
                        ? `+${formatPrice(option.priceDelta!)}`
                        : group.id === "entrada" ||
                            group.id === "acompanamiento"
                          ? "Incluido"
                          : ""}
                    </small>
                  </label>
                ))}
              </fieldset>
            ))}
            {dish.notes && <p className="config-note">{dish.notes}</p>}
            {dish.pricingNote && (
              <p className="config-pricing">{dish.pricingNote}</p>
            )}
            <p className="allergen-note">
              ¿Tienes alguna alergia? Consulta con el restaurante antes de
              pedir.
            </p>
          </div>
          <div className="config-footer">
            {missing > 0 && (
              <p className="choices-pending" aria-live="polite">
                Elige{" "}
                {missing === 1
                  ? "la opción pendiente"
                  : `las ${missing} opciones pendientes`}{" "}
                para agregar.
              </p>
            )}
            <div className="config-actions">
              <div className="quantity-control">
                <button
                  aria-label="Disminuir cantidad"
                  disabled={quantity === 1 || phase === "closing"}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                >
                  <Minus size={16} />
                </button>
                <output aria-label="Cantidad">{quantity}</output>
                <button
                  aria-label="Aumentar cantidad"
                  disabled={quantity === 99 || phase === "closing"}
                  onClick={() =>
                    setQuantity((value) => Math.min(99, value + 1))
                  }
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                className="button-primary config-add"
                disabled={!valid || phase === "closing"}
                onClick={() => {
                  addItem(dish, quantity, selections);
                  onAdded(dish.name);
                  requestClose();
                }}
              >
                Agregar · {formatPrice(price * quantity)} <Plus size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
