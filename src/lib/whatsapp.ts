import type { CartItem, CustomerDetails, CustomerErrors } from "../types/order";
import {
  cartSubtotal,
  itemChoiceLabels,
  itemUnitPrice,
  normalizeItemNotes,
} from "./cart.ts";
import { formatPrice } from "./utils.ts";

export const WHATSAPP_NUMBER = "51927038094";
export const DELIVERY_DISTRICTS = [
  "Chorrillos",
  "Barranco",
  "Santiago de Surco",
  "Miraflores",
] as const;
export const DELIVERY_FEE = 4;

export function getOrderTotals(
  items: readonly CartItem[],
  mode: CustomerDetails["mode"],
) {
  const subtotal = cartSubtotal(items);
  const deliveryFee = mode === "delivery" && items.length ? DELIVERY_FEE : 0;
  const total = (Math.round(subtotal * 100) + deliveryFee * 100) / 100;
  return { subtotal, deliveryFee, total };
}

export function validateCustomer(customer: CustomerDetails): CustomerErrors {
  const errors: CustomerErrors = {};
  if (customer.mode !== "delivery" && customer.mode !== "pickup") {
    errors.mode = "Elige delivery o recojo en local.";
  }
  const name = singleLine(customer.name);
  if (name.length < 2)
    errors.name = "Escribe tu nombre (al menos 2 caracteres).";
  else if (name.length > 100)
    errors.name = "El nombre debe tener como máximo 100 caracteres.";

  const phone = customer.phone
    .replace(/[\s()+.-]/g, "")
    .replace(/^51(?=9\d{8}$)/, "");
  if (!/^9\d{8}$/.test(phone))
    errors.phone =
      "Ingresa un celular peruano de 9 dígitos, por ejemplo 987654321.";

  if (customer.mode === "delivery") {
    if (singleLine(customer.address).length < 8)
      errors.address = "Escribe la dirección completa: calle y número.";
    if (!DELIVERY_DISTRICTS.some((district) => district === customer.district))
      errors.district = "Selecciona uno de los distritos de entrega.";
  }
  return errors;
}

function singleLine(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

function choiceTitle(group: string): string {
  const title = group.replace(/^Elige (?:tu|la) /i, "");
  return title.charAt(0).toUpperCase() + title.slice(1);
}

export function buildWhatsAppMessage(
  items: readonly CartItem[],
  customer: CustomerDetails,
  orderReference?: string,
): string {
  if (!items.length) throw new Error("Agrega productos antes de pedir.");
  if (Object.keys(validateCustomer(customer)).length) {
    throw new Error("Revisa los datos del pedido.");
  }

  const { subtotal, deliveryFee, total } = getOrderTotals(items, customer.mode);
  const reference = orderReference && /^[a-z\d-]{1,36}$/i.test(orderReference)
    ? ` — #${orderReference.toUpperCase()}`
    : "";
  const lines = [
    "🍜 *CHIFA ESTRELLA CHINA*",
    `🧾 *PEDIDO NUEVO${reference}*`,
    "",
    customer.mode === "delivery"
      ? "*MODALIDAD:* DELIVERY"
      : "*MODALIDAD: RECOJO EN LOCAL*",
    "",
    "👤 *DATOS DEL CLIENTE*",
    `Nombre: ${singleLine(customer.name)}`,
    `Teléfono: ${singleLine(customer.phone)}`,
  ];

  if (customer.mode === "delivery") {
    lines.push(
      `Distrito: ${customer.district}`,
      `Dirección: ${singleLine(customer.address)}`,
    );
    if (customer.reference.trim())
      lines.push(`Referencia: ${singleLine(customer.reference)}`);
  } else if (customer.branch?.trim()) {
    lines.push(`Local: ${singleLine(customer.branch)}`);
  }

  lines.push("", "🍽️ *DETALLE DEL PEDIDO*");
  items.forEach((item, index) => {
    const { dish, quantity } = item;
    const unitPrice = itemUnitPrice(item);
    const lineTotal = (Math.round(unitPrice * 100) * quantity) / 100;
    lines.push(
      "",
      `*${index + 1}. ${dish.name.toLocaleUpperCase("es-PE")}*`,
      `Cantidad: ${quantity}`,
    );
    for (const choice of itemChoiceLabels(item)) {
      lines.push(
        `${choiceTitle(choice.group)}: ${choice.label}`,
      );
    }
    const notes = [dish.notes, normalizeItemNotes(item.notes)]
      .map((note) => singleLine(note ?? ""))
      .filter(Boolean)
      .join(" · ");
    if (notes) lines.push(`Observaciones: ${notes}`);
    lines.push(
      `Precio: ${formatPrice(lineTotal)}${quantity > 1 ? ` (${formatPrice(unitPrice)} c/u)` : ""}`,
    );
    if (dish.pricingNote) lines.push(dish.pricingNote);
  });

  if (customer.notes?.trim())
    lines.push("", `Observaciones del pedido: ${singleLine(customer.notes)}`);
  lines.push(
    "",
    "━━━━━━━━━━━━",
    "💰 *RESUMEN*",
    `Subtotal: ${formatPrice(subtotal)}`,
  );
  if (deliveryFee) lines.push(`Delivery: ${formatPrice(deliveryFee)}`);
  lines.push(`*TOTAL: ${formatPrice(total)}*`, "━━━━━━━━━━━━");
  return lines.join("\n");
}

export function buildWhatsAppUrl(
  items: readonly CartItem[],
  customer: CustomerDetails,
  orderReference?: string,
): string {
  const query = new URLSearchParams({
    text: buildWhatsAppMessage(items, customer, orderReference),
  });
  return `https://wa.me/${WHATSAPP_NUMBER}?${query}`;
}
