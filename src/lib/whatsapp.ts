import type { CartItem, CustomerDetails, CustomerErrors } from "../types/order";
import { cartSubtotal, itemUnitPrice, itemChoiceLabels } from "./cart.ts";
import { formatPrice } from "./utils.ts";

export const WHATSAPP_NUMBER = "51927038094";

export function validateCustomer(customer: CustomerDetails): CustomerErrors {
  const errors: CustomerErrors = {};
  if (customer.mode !== "delivery" && customer.mode !== "pickup") {
    errors.mode = "Elige delivery o recojo en local.";
  }
  if (customer.name.trim().length < 2)
    errors.name = "Escribe tu nombre (al menos 2 caracteres).";
  else if (customer.name.trim().length > 100)
    errors.name = "El nombre debe tener como máximo 100 caracteres.";

  const phone = customer.phone
    .replace(/[\s()+.-]/g, "")
    .replace(/^51(?=9\d{8}$)/, "");
  if (!/^9\d{8}$/.test(phone))
    errors.phone =
      "Ingresa un celular peruano de 9 dígitos, por ejemplo 987654321.";

  if (customer.mode === "delivery") {
    if (customer.address.trim().length < 8)
      errors.address = "Escribe la dirección completa: calle y número.";
    if (customer.district.trim().length < 2)
      errors.district = "Escribe el distrito de entrega.";
  }
  return errors;
}

function singleLine(value: string): string {
  return value.trim().replace(/[\r\n]+/g, " ");
}

export function buildWhatsAppMessage(
  items: readonly CartItem[],
  customer: CustomerDetails,
): string {
  const subtotal = cartSubtotal(items);
  const lines = [
    "*PEDIDO NUEVO - CHIFA ESTRELLA CHINA*",
    "",
    `Modalidad: ${customer.mode === "delivery" ? "DELIVERY" : "RECOJO EN LOCAL"}`,
    `Nombre: ${singleLine(customer.name)}`,
    `Teléfono: ${singleLine(customer.phone)}`,
  ];

  if (customer.mode === "delivery") {
    lines.push(
      `Dirección: ${singleLine(customer.address)}`,
      `Distrito: ${singleLine(customer.district)}`,
    );
    if (customer.reference.trim())
      lines.push(`Referencia: ${singleLine(customer.reference)}`);
  } else if (customer.branch?.trim()) {
    lines.push(`Local: ${singleLine(customer.branch)}`);
  }

  lines.push("", "*DETALLE DEL PEDIDO:*");
  for (const item of items) {
    const { dish, quantity } = item;
    const price = itemUnitPrice(item);
    lines.push(
      `- ${quantity} x ${dish.name} - ${formatPrice(price * quantity)} (${formatPrice(price)} c/u)`,
    );
    if (dish.section)
      lines.push(
        `  ${dish.section === "menu" ? "Menú personal" : dish.section === "familiares" ? "Combo familiar" : "A la carta"}`,
      );
    for (const choice of itemChoiceLabels(item))
      lines.push(
        `  ${choice.group}: ${choice.label}${choice.priceDelta > 0 ? ` (+${formatPrice(choice.priceDelta)})` : ""}`,
      );
    if (dish.pricingNote) lines.push(`  ${dish.pricingNote}`);
  }

  lines.push(
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    `Total de productos: ${formatPrice(subtotal)}`,
  );
  if (customer.mode === "delivery")
    lines.push("Costo de delivery: por confirmar con el restaurante.");
  if (customer.notes?.trim())
    lines.push("", `Indicaciones: ${singleLine(customer.notes)}`);
  lines.push(
    "",
    "Precios referenciales transcritos de la carta del restaurante, sujetos a confirmación.",
    "Quedo pendiente de la confirmación de disponibilidad y del importe final.",
  );
  return lines.join("\n");
}

export function buildWhatsAppUrl(
  items: readonly CartItem[],
  customer: CustomerDetails,
): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(items, customer))}`;
}
