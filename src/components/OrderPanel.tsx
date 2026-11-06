import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BowlFood,
  CheckCircle,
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
import { cartItemKey, itemChoiceLabels, itemUnitPrice } from "../lib/cart";
import { buildWhatsAppUrl, validateCustomer } from "../lib/whatsapp";
import type { CartItem, CustomerDetails } from "../types/order";

const sectionLabels = {
  menu: "Menú personal",
  carta: "Carta",
  familiares: "Combo familiar",
};

function ItemSelectionSummary({ item }: { item: CartItem }) {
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

export function OrderPanel({ open, onClose }: OrderPanelProps) {
  const { items, updateQuantity, removeItem, subtotal, count } = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const titleId = useId();
  const fieldId = useId();
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [customer, setCustomer] = useState<CustomerDetails>(initialCustomer);
  const [errors, setErrors] = useState<ReturnType<typeof validateCustomer>>({});
  const [prepared, setPrepared] = useState<{
    url: string;
    fingerprint: string;
  } | null>(null);

  const fingerprint = JSON.stringify({
    items: items.map((item) => [
      cartItemKey(item),
      itemUnitPrice(item),
      item.quantity,
    ]),
    customer,
  });
  const preparedUrl =
    prepared?.fingerprint === fingerprint ? prepared.url : null;

  const { requestClose, phase } = useDialogMotion(dialogRef, open, onClose, {
    variant: "drawer",
  });

  useEffect(() => {
    if (items.length === 0) {
      setStep("cart");
      setPrepared(null);
    }
  }, [items.length]);

  function updateField(field: TextField, value: string) {
    setCustomer((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setPrepared(null);
  }

  function chooseMode(mode: CustomerDetails["mode"]) {
    setCustomer((current) => ({ ...current, mode }));
    setErrors({});
    setPrepared(null);
  }

  function openCheckout() {
    setStep("checkout");
    requestAnimationFrame(() =>
      formRef.current?.querySelector<HTMLInputElement>("input")?.focus(),
    );
  }

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) return;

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

    const url = buildWhatsAppUrl(items, cleanCustomer);
    window.open(url, "_blank", "noopener,noreferrer");
    setPrepared({ url, fingerprint });
  }

  function field(
    name: Exclude<TextField, "notes">,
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
      <div className="order-panel-inner" data-step={step}>
        <header className="panel-header">
          <div>
            <h2 className="panel-title" id={titleId}>
              {step === "cart" ? "Tu pedido " : "Entrega y contacto"}
              {step === "cart" && count > 0 && (
                <span className="panel-count">{count}</span>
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

        {items.length > 0 && (
          <ol className="order-progress" aria-label="Pasos del pedido">
            <li aria-current={step === "cart" ? "step" : undefined}>
              <span aria-hidden="true">1</span> Tu selección
            </li>
            <li aria-current={step === "checkout" ? "step" : undefined}>
              <span aria-hidden="true">2</span> Entrega y contacto
            </li>
          </ol>
        )}

        {items.length === 0 ? (
          <div className="panel-body empty-cart">
            <ShoppingBag size={58} weight="light" aria-hidden="true" />
            <h3>El antojo empieza aquí.</h3>
            <p>
              Elige tus favoritos de la carta y arma un pedido para compartir. O
              solo para ti.
            </p>
            <button
              className="button-primary"
              type="button"
              onClick={requestClose}
            >
              Explorar la carta <ArrowRight size={18} />
            </button>
          </div>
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
                          alt={dish.name}
                          width="88"
                          height="88"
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
              <div className="order-summary">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-row grand-total">
                  <span>Total de productos</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
              </div>
              <p className="panel-footnote">
                Delivery se coordina por WhatsApp. Precios sujetos a
                confirmación.
              </p>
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
                onClick={() => setStep("cart")}
              >
                <ArrowLeft size={17} /> Volver a mi pedido
              </button>
              <p className="checkout-intro">
                Cuéntanos cómo quieres disfrutarlo.
              </p>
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
                <p>Lo usaremos para coordinar este pedido.</p>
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
                  {field("district", "Distrito", {
                    required: true,
                    placeholder: "Tu distrito",
                    autoComplete: "address-level2",
                    maxLength: 80,
                  })}
                  {field("reference", "Referencia de ubicación", {
                    placeholder: "Ej. Frente al parque (opcional)",
                    maxLength: 200,
                  })}
                  <p className="checkout-note">
                    Confirmaremos la cobertura, el costo de delivery y el tiempo
                    de entrega por WhatsApp.
                  </p>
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
                  ¿Algo que debamos saber?{" "}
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
                        <ItemSelectionSummary item={item} />
                      </div>
                      <span>
                        {formatPrice(itemUnitPrice(item) * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>

              {preparedUrl && (
                <div className="prepared-message" role="status">
                  <CheckCircle size={23} aria-hidden="true" />
                  <div>
                    <strong>Tu mensaje está listo.</strong>
                    <p>
                      Revisa y envía el mensaje en WhatsApp. El restaurante
                      confirmará tu pedido allí.
                    </p>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Abrir WhatsApp <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              )}
            </div>

            <footer className="panel-footer">
              <div className="summary-row grand-total">
                <span>Total de productos</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="panel-footnote">
                {customer.mode === "delivery"
                  ? "Costo de delivery por confirmar. "
                  : ""}
                Precios según carta; sujetos a confirmación.
              </p>
              <button
                className="button-primary"
                type="submit"
                disabled={items.length === 0}
              >
                <WhatsappLogo size={21} /> Confirmar pedido en WhatsApp
              </button>
              <p className="checkout-submit-note">
                Se abrirá WhatsApp con tu resumen. Tú decides cuándo enviarlo.
              </p>
            </footer>
          </form>
        )}
      </div>
    </dialog>
  );
}

export default OrderPanel;
