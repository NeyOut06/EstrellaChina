import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BowlFood,
  Minus,
  Plus,
  ShoppingBag,
  Storefront,
  Trash,
  Truck,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { useCart } from "../hooks/useCart";
import { useDialogMotion } from "../hooks/useDialogMotion";
import { formatPrice } from "../lib/utils";
import {
  MAX_ITEM_NOTES_LENGTH,
  cartItemKey,
  itemChoiceLabels,
  itemUnitPrice,
  serializeCart,
} from "../lib/cart";
import {
  DELIVERY_DISTRICTS,
  buildWhatsAppUrl,
  getOrderTotals,
  validateCustomer,
} from "../lib/whatsapp";
import type { CartItem, CustomerDetails } from "../types/order";
import "./OrderPanel.css";

const sectionLabels = {
  menu: "Menú personal",
  carta: "Carta",
  familiares: "Combo familiar",
};

function ItemSelectionSummary({
  item,
  showNotes = false,
}: {
  item: CartItem;
  showNotes?: boolean;
}) {
  const choices = itemChoiceLabels(item);
  return (
    <div className="cart-item-details">
      <p className="cart-item-section">
        {sectionLabels[item.dish.section ?? "carta"]}
      </p>
      {choices.length > 0 && (
        <ul className="cart-item-choices">
          {choices.map((choice) => (
            <li key={choice.group}>
              <span>{choice.group}: </span>
              {choice.label}
              {choice.priceDelta > 0 && (
                <span> (+{formatPrice(choice.priceDelta)})</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {item.dish.pricingNote && (
        <p className="cart-item-pricing-note">{item.dish.pricingNote}</p>
      )}
      {showNotes && item.notes?.trim() && (
        <p className="cart-item-note-preview">
          Observación: {item.notes.trim()}
        </p>
      )}
    </div>
  );
}

function OrderTotals({
  subtotal,
  deliveryFee,
  total,
  district,
}: ReturnType<typeof getOrderTotals> & { district?: string }) {
  return (
    <div className="order-summary">
      <div className="summary-row">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      {deliveryFee > 0 && (
        <div className="summary-row">
          <span>Delivery{district && <small> · {district}</small>}</span>
          <span>{formatPrice(deliveryFee)}</span>
        </div>
      )}
      <div className="summary-row grand-total" aria-live="polite">
        <span>Total</span>
        <strong>{formatPrice(total)}</strong>
      </div>
    </div>
  );
}

type OrderPanelProps = {
  open: boolean;
  onClose: () => void;
};

type TextField =
  | "name"
  | "phone"
  | "address"
  | "reference"
  | "district"
  | "notes";

const initialCustomer: CustomerDetails = {
  mode: "delivery",
  name: "",
  phone: "",
  address: "",
  reference: "",
  district: "",
  branch: "Defensores del Morro 375, Chorrillos",
  notes: "",
};

type PendingOrder = { snapshot: string; url?: string };
const PENDING_ORDER_KEY = "estrella-china-whatsapp-pending-v1";

function restorePendingOrder(): PendingOrder | null {
  try {
    const snapshot = window.sessionStorage.getItem(PENDING_ORDER_KEY);
    const items: unknown = snapshot && JSON.parse(snapshot);
    return snapshot && Array.isArray(items) && items.length
      ? { snapshot }
      : null;
  } catch {
    return null;
  }
}

export function OrderPanel({ open, onClose }: OrderPanelProps) {
  const {
    items,
    updateQuantity,
    updateNotes,
    removeItem,
    removeOrderedItems,
    count,
  } = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const fieldId = useId();
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [customer, setCustomer] = useState<CustomerDetails>(initialCustomer);
  const [errors, setErrors] = useState<ReturnType<typeof validateCustomer>>({});
  const [pending, setPending] = useState(restorePendingOrder);
  const pendingRef = useRef(pending);
  const [showRestoredOrder, setShowRestoredOrder] = useState(Boolean(pending));
  const privacyRequested = useRef(false);
  const orderTotals = getOrderTotals(items, customer.mode);
  const { requestClose, phase } = useDialogMotion(
    dialogRef,
    open || showRestoredOrder,
    () => {
      setShowRestoredOrder(false);
      onClose();
      if (privacyRequested.current) {
        privacyRequested.current = false;
        window.location.hash = "privacidad";
        const policy = document.getElementById("privacidad");
        policy?.scrollIntoView();
        policy?.focus({ preventScroll: true });
      }
    },
    { variant: "drawer" },
  );

  useEffect(() => {
    if (items.length === 0 && !pending) {
      setStep("cart");
      setCustomer(initialCustomer);
      setErrors({});
    }
  }, [items.length, pending]);

  function recordPendingOrder(order: PendingOrder | null) {
    pendingRef.current = order;
    setPending(order);
    try {
      if (order) {
        window.sessionStorage.setItem(PENDING_ORDER_KEY, order.snapshot);
      } else {
        window.sessionStorage.removeItem(PENDING_ORDER_KEY);
      }
    } catch {
      // The confirmation still works while this tab remains open.
    }
  }

  function focusHeading() {
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function updateField(field: TextField, value: string) {
    setCustomer((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function chooseMode(mode: CustomerDetails["mode"]) {
    setCustomer((current) => ({ ...current, mode }));
    setErrors({});
  }

  function openCheckout() {
    setStep("checkout");
    focusHeading();
  }

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0 || pendingRef.current) return;

    const cleanCustomer: CustomerDetails = {
      ...customer,
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
      reference: customer.reference.trim(),
      district: customer.district.trim(),
      notes: customer.notes?.trim(),
    };
    const nextErrors = validateCustomer(cleanCustomer);
    setErrors(nextErrors);
    const invalidField = Object.entries(nextErrors).find(([, message]) =>
      Boolean(message),
    )?.[0];
    if (invalidField) {
      requestAnimationFrame(() => {
        const input = formRef.current?.elements.namedItem(invalidField);
        if (input instanceof HTMLElement) input.focus();
      });
      return;
    }

    const orderReference = globalThis.crypto?.randomUUID?.();
    const url = buildWhatsAppUrl(items, cleanCustomer, orderReference);
    recordPendingOrder({ url, snapshot: serializeCart(items) });
    window.open(url, "_blank", "noopener,noreferrer");
    focusHeading();
  }

  function resolvePendingOrder(sent: boolean) {
    const order = pendingRef.current;
    if (!order) return;
    recordPendingOrder(null);
    if (sent) {
      removeOrderedItems(order.snapshot);
      setCustomer(initialCustomer);
      setErrors({});
      setStep("cart");
    } else {
      setStep("checkout");
    }
    focusHeading();
  }

  function field(
    name: Exclude<TextField, "notes" | "district">,
    label: string,
    options: {
      required?: boolean;
      placeholder?: string;
      autoComplete?: string;
      maxLength?: number;
      hint?: string;
    } = {},
  ) {
    const error = errors[name as keyof typeof errors];
    const inputId = `${fieldId}-${name}`;
    const descriptionIds =
      [options.hint ? `${inputId}-hint` : "", error ? `${inputId}-error` : ""]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <div className="form-field">
        <label htmlFor={inputId}>
          {label}
          {options.required && <span aria-hidden="true"> *</span>}
        </label>
        <input
          id={inputId}
          name={name}
          type={name === "phone" ? "tel" : "text"}
          inputMode={name === "phone" ? "tel" : "text"}
          value={customer[name]}
          onChange={(event) => updateField(name, event.target.value)}
          onBlur={() => {
            const message = validateCustomer(customer)[name];
            setErrors((current) => ({ ...current, [name]: message }));
          }}
          placeholder={options.placeholder}
          autoComplete={options.autoComplete}
          maxLength={options.maxLength ?? 160}
          required={options.required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={descriptionIds}
        />
        {options.hint && (
          <p className="field-hint" id={`${inputId}-hint`}>
            {options.hint}
          </p>
        )}
        {error && (
          <p className="field-error" id={`${inputId}-error`}>
            {error}
          </p>
        )}
      </div>
    );
  }

  function districtField() {
    const id = `${fieldId}-district`;
    return (
      <div className="form-field delivery-district">
        <label htmlFor={id}>
          Distrito <span aria-hidden="true">*</span>
        </label>
        <select
          id={id}
          name="district"
          value={customer.district}
          onChange={(event) => updateField("district", event.target.value)}
          autoComplete="address-level2"
          required
          aria-invalid={Boolean(errors.district) || undefined}
          aria-describedby={errors.district ? `${id}-error` : undefined}
        >
          <option value="" disabled>
            Elige tu distrito
          </option>
          {DELIVERY_DISTRICTS.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>
        {errors.district && (
          <p className="field-error" id={`${id}-error`}>
            {errors.district}
          </p>
        )}
      </div>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="order-panel"
      aria-labelledby={titleId}
      data-dialog-motion="drawer"
      data-phase={phase}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div className="order-panel-inner" data-step={pending ? "pending" : step}>
        <header className="panel-header">
          <div>
            <h2
              className="panel-title"
              id={titleId}
              ref={headingRef}
              tabIndex={-1}
            >
              {pending
                ? "¿Ya enviaste tu pedido?"
                : step === "cart"
                  ? "Tu pedido"
                  : "Entrega y contacto"}
              {!pending && step === "cart" && count > 0 && (
                <>
                  {" "}
                  <span className="panel-count">{count}</span>
                </>
              )}
            </h2>
          </div>
          <button
            className="icon-button"
            type="button"
            aria-label="Cerrar pedido"
            onClick={requestClose}
          >
            <X size={22} />
          </button>
        </header>

        {!pending && items.length > 0 && (
          <ol className="order-progress" aria-label="Pasos del pedido">
            <li aria-current={step === "cart" ? "step" : undefined}>
              <span aria-hidden="true">1</span> Tu selección
            </li>
            <li aria-current={step === "checkout" ? "step" : undefined}>
              <span aria-hidden="true">2</span> Entrega y contacto
            </li>
          </ol>
        )}

        {pending ? (
          <>
            <div className="panel-body pending-order-body">
              <WhatsappLogo size={36} weight="regular" aria-hidden="true" />
              <p>Confirma el envío después de tocar «Enviar» en WhatsApp.</p>
              {pending.url && (
                <a href={pending.url} target="_blank" rel="noopener noreferrer">
                  Abrir WhatsApp <ArrowRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
            <footer className="panel-footer pending-order-actions">
              <button
                className="button-primary"
                type="button"
                onClick={() => resolvePendingOrder(true)}
              >
                Sí, ya lo envié
              </button>
              <button
                className="button-secondary"
                type="button"
                onClick={() => resolvePendingOrder(false)}
              >
                Aún no lo envié
              </button>
            </footer>
          </>
        ) : items.length === 0 ? (
          <>
            <div className="panel-body empty-cart">
              <ShoppingBag size={58} weight="light" aria-hidden="true" />
              <h3>Tu carrito está vacío</h3>
              <button
                className="button-primary"
                type="button"
                onClick={requestClose}
              >
                Explorar la carta <ArrowRight size={18} />
              </button>
            </div>
            <footer className="panel-footer empty-cart-footer">
              <div className="summary-row grand-total">
                <span>Total</span>
                <strong>{formatPrice(0)}</strong>
              </div>
            </footer>
          </>
        ) : step === "cart" ? (
          <>
            <div className="panel-body">
              <ul className="cart-items" aria-label="Platos de tu pedido">
                {items.map((item) => {
                  const { dish, quantity } = item;
                  const key = cartItemKey(item);
                  const unitPrice = itemUnitPrice(item);
                  const itemLabel = [
                    dish.name,
                    ...itemChoiceLabels(item).map((choice) => choice.label),
                  ].join(", ");
                  return (
                    <li className="cart-item" key={key}>
                      {dish.image ? (
                        <img
                          className="cart-item-image"
                          src={dish.image}
                          alt=""
                          width="88"
                          height="88"
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className="cart-item-image cart-item-placeholder"
                          aria-hidden="true"
                        >
                          <BowlFood size={30} weight="light" />
                        </div>
                      )}
                      <div className="cart-item-info">
                        <div className="cart-item-heading">
                          <h3>{dish.name}</h3>
                          <button
                            className="remove-item icon-button"
                            type="button"
                            aria-label={`Eliminar ${itemLabel} del pedido`}
                            onClick={() => removeItem(key)}
                          >
                            <Trash size={17} />
                          </button>
                        </div>
                        <ItemSelectionSummary item={item} />
                        <p className="cart-item-price">
                          {formatPrice(unitPrice)} por unidad
                        </p>
                        <div className="cart-item-controls">
                          <div
                            className="quantity-control"
                            aria-label={`Cantidad de ${itemLabel}`}
                          >
                            <button
                              type="button"
                              aria-label={`Disminuir cantidad de ${itemLabel}`}
                              onClick={() => updateQuantity(key, quantity - 1)}
                            >
                              <Minus size={14} />
                            </button>
                            <span className="quantity-value" aria-live="polite">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Aumentar cantidad de ${itemLabel}`}
                              disabled={quantity >= 99}
                              onClick={() => updateQuantity(key, quantity + 1)}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <strong>{formatPrice(unitPrice * quantity)}</strong>
                        </div>
                        <details className="cart-item-note">
                          <summary>
                            {item.notes?.trim()
                              ? "Editar observación"
                              : "Agregar observación"}
                          </summary>
                          <div className="form-field">
                            <label
                              className="sr-only"
                              htmlFor={`${fieldId}-note-${key}`}
                            >
                              Observación para {itemLabel}
                            </label>
                            <textarea
                              id={`${fieldId}-note-${key}`}
                              rows={2}
                              value={item.notes ?? ""}
                              maxLength={MAX_ITEM_NOTES_LENGTH}
                              onChange={(event) =>
                                updateNotes(key, event.target.value)
                              }
                            />
                          </div>
                        </details>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <button
                className="checkout-back"
                type="button"
                onClick={requestClose}
              >
                <Plus size={16} /> Seguir explorando la carta
              </button>
            </div>
            <footer className="panel-footer">
              <OrderTotals {...orderTotals} district={customer.district} />
              <button
                className="button-primary"
                type="button"
                onClick={openCheckout}
              >
                Continuar con mi pedido <ArrowRight size={19} />
              </button>
            </footer>
          </>
        ) : (
          <form
            className="checkout-form"
            ref={formRef}
            onSubmit={submitOrder}
            noValidate
          >
            <div className="panel-body">
              <button
                className="checkout-back"
                type="button"
                onClick={() => {
                  setStep("cart");
                  focusHeading();
                }}
              >
                <ArrowLeft size={17} /> Volver a mi pedido
              </button>
              <div
                className="order-modes"
                role="group"
                aria-label="Modalidad del pedido"
                data-mode={customer.mode}
              >
                <span className="mode-indicator" aria-hidden="true" />
                <button
                  type="button"
                  className={`mode-option${customer.mode === "delivery" ? " is-selected" : ""}`}
                  aria-pressed={customer.mode === "delivery"}
                  onClick={() => chooseMode("delivery")}
                >
                  <Truck size={23} /> <span>Delivery</span>
                </button>
                <button
                  type="button"
                  className={`mode-option${customer.mode === "pickup" ? " is-selected" : ""}`}
                  aria-pressed={customer.mode === "pickup"}
                  onClick={() => chooseMode("pickup")}
                >
                  <Storefront size={23} /> <span>Recojo en local</span>
                </button>
              </div>

              <div className="checkout-section-heading">
                <h3>Tu contacto</h3>
              </div>
              <div className="form-grid">
                {field("name", "Tu nombre", {
                  required: true,
                  placeholder: "¿A nombre de quién?",
                  autoComplete: "name",
                  maxLength: 100,
                })}
                {field("phone", "Celular", {
                  required: true,
                  placeholder: "987 654 321",
                  autoComplete: "tel",
                  maxLength: 20,
                })}
              </div>

              {customer.mode === "delivery" ? (
                <>
                  <div className="checkout-section-heading">
                    <h3>¿A dónde lo llevamos?</h3>
                  </div>
                  {field("address", "Dirección de entrega", {
                    required: true,
                    placeholder: "Calle, número y departamento",
                    autoComplete: "street-address",
                  })}
                  {districtField()}
                  {field("reference", "Referencia de ubicación", {
                    placeholder: "Ej. Frente al parque (opcional)",
                    maxLength: 200,
                  })}
                </>
              ) : (
                <div className="pickup-address">
                  <Storefront size={24} aria-hidden="true" />
                  <div>
                    <strong>Te esperamos en Chorrillos</strong>
                    <p>Defensores del Morro 375, Chorrillos.</p>
                  </div>
                </div>
              )}

              <div className="form-field">
                <label htmlFor={`${fieldId}-notes`}>
                  Observaciones del pedido{" "}
                  <span className="field-optional">Opcional</span>
                </label>
                <textarea
                  id={`${fieldId}-notes`}
                  name="notes"
                  value={customer.notes ?? ""}
                  onChange={(event) => updateField("notes", event.target.value)}
                  placeholder="Indicaciones para tu pedido"
                  maxLength={500}
                  rows={3}
                />
              </div>

              <details className="checkout-order-details">
                <summary>
                  Ver mis {count} {count === 1 ? "producto" : "productos"}
                </summary>
                <ul>
                  {items.map((item) => (
                    <li className="checkout-order-line" key={cartItemKey(item)}>
                      <div className="checkout-order-description">
                        <span>
                          {item.quantity} × {item.dish.name}
                        </span>
                        <ItemSelectionSummary item={item} showNotes />
                      </div>
                      <span>
                        {formatPrice(itemUnitPrice(item) * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            </div>

            <footer className="panel-footer">
              <OrderTotals {...orderTotals} district={customer.district} />
              <p className="checkout-privacy">
                Al continuar, tus datos y el pedido se compartirán con el
                restaurante por WhatsApp.{" "}
                <a
                  href="#privacidad"
                  onClick={(event) => {
                    event.preventDefault();
                    privacyRequested.current = true;
                    requestClose();
                  }}
                >
                  Política de privacidad
                </a>
              </p>
              <button
                className="button-primary"
                type="submit"
                disabled={items.length === 0}
              >
                <WhatsappLogo size={21} /> Confirmar pedido en WhatsApp
              </button>
            </footer>
          </form>
        )}
      </div>
    </dialog>
  );
}

export default OrderPanel;
