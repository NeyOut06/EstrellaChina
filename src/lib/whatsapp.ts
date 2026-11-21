import type { CartItem, CustomerDetails, CustomerErrors } from "../types/order";
import type { Dish } from "../types/dish";
import { getBranch, getBranchWhatsAppUrl } from "../data/branches.ts";
import {
  cartSubtotal,
  itemChoiceLabels,
  itemUnitPrice,
  resolveOrderItems,
} from "./cart.ts";
import { formatPrice } from "./utils.ts";

export const CUSTOMER_LIMITS = {
  name: 100,
  phone: 9,
  address: 160,
  reference: 200,
  notes: 500,
} as const;
export const MOBILE_ERROR =
  "Ingresa un celular peruano de 9 dígitos que comience con 9.";
const PERUVIAN_MOBILE = /^9[0-9]{8}$/;
const MAX_ORDER_URL_LENGTH = 12000;

export function normalizePastedMobile(value: string): string | undefined {
  const phone = value.replace(/[ \u00a0\u202f]/g, "");
  return phone.length === CUSTOMER_LIMITS.phone && PERUVIAN_MOBILE.test(phone)
    ? phone
    : undefined;
}

export function getOrderTotals(
  items: readonly CartItem[],
  mode: CustomerDetails["mode"],
  branchId: CustomerDetails["branchId"],
) {
  const subtotal = cartSubtotal(items);
  const branch = getBranch(branchId);
  const deliveryCents = mode === "delivery" && items.length && branch
    ? Math.round(branch.deliveryFee * 100)
    : 0;
  const total = (Math.round(subtotal * 100) + deliveryCents) / 100;
  return { subtotal, deliveryFee: deliveryCents / 100, total };
}

export function validateCustomer(customer: CustomerDetails): CustomerErrors {
  const errors: CustomerErrors = {};
  const branch = getBranch(customer.branchId);
  if (!branch) errors.branchId = "Elige una sede para tu pedido.";
  if (
    (customer.mode !== "delivery" && customer.mode !== "pickup") ||
    (branch && !branch.modes.includes(customer.mode))
  ) {
    errors.mode = "Elige delivery o recojo en local.";
  }
  const name = singleLine(customer.name);
  if (name.length < 2)
    errors.name = "Escribe tu nombre (al menos 2 caracteres).";
  else if (customer.name.length > CUSTOMER_LIMITS.name)
    errors.name = "El nombre debe tener como máximo 100 caracteres.";

  if (
    typeof customer.phone !== "string" ||
    customer.phone.length !== CUSTOMER_LIMITS.phone ||
    !PERUVIAN_MOBILE.test(customer.phone)
  ) {
    errors.phone = MOBILE_ERROR;
  }

  if (customer.mode === "delivery") {
    if (singleLine(customer.address).length < 8) {
      errors.address = "Escribe la dirección completa: calle y número.";
    } else if (customer.address.length > CUSTOMER_LIMITS.address) {
      errors.address = "La dirección debe tener como máximo 160 caracteres.";
    }
    if (branch && !branch.deliveryDistricts.includes(customer.district)) {
      errors.district = "Selecciona uno de los distritos de entrega.";
    }
    if ((customer.reference?.length ?? 0) > CUSTOMER_LIMITS.reference) {
      errors.reference = "La referencia debe tener como máximo 200 caracteres.";
    }
  }
  if (customer.notes && customer.notes.length > CUSTOMER_LIMITS.notes) {
    errors.notes = "Las observaciones deben tener como máximo 500 caracteres.";
  }
  return errors;
}

function singleLine(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function choiceTitle(group: string): string {
  const title = group.replace(/^Elige (?:tu|la) /i, "");
  return title.charAt(0).toUpperCase() + title.slice(1);
}

export function buildWhatsAppMessage(
  items: readonly CartItem[],
  customer: CustomerDetails,
  catalog: readonly Dish[],
  orderReference?: string,
): string {
  if (!items.length) throw new Error("Agrega productos antes de pedir.");
  const branch = getBranch(customer.branchId);
  if (!branch || Object.keys(validateCustomer(customer)).length) {
    throw new Error("Revisa los datos del pedido.");
  }
  const order = resolveOrderItems(items, catalog);
  if (!order) throw new Error("Revisa los platos y las cantidades de tu pedido.");

  const { subtotal, deliveryFee, total } = getOrderTotals(
    order, customer.mode, branch.id,
  );
  const reference = orderReference && /^[a-z\d-]{1,36}$/i.test(orderReference)
    ? ` — #${orderReference.toUpperCase()}`
    : "";
  const lines = [
    "🍜 *CHIFA ESTRELLA CHINA*",
    `🧾 *PEDIDO NUEVO${reference}*`,
    "",
    `*SEDE:* ${branch.name.toLocaleUpperCase("es-PE")}`,
    customer.mode === "delivery"
      ? "*MODALIDAD:* DELIVERY"
      : "*MODALIDAD: RECOJO EN LOCAL*",
    "",
    "👤 *DATOS DEL CLIENTE*",
    `Nombre: ${singleLine(customer.name)}`,
    `Teléfono: ${customer.phone}`,
  ];

  if (customer.mode === "delivery") {
    lines.push(
      `Distrito: ${customer.district}`,
      `Dirección: ${singleLine(customer.address)}`,
    );
    const reference = singleLine(customer.reference);
    if (reference) lines.push(`Referencia: ${reference}`);
  } else {
    lines.push(`Local: ${branch.address ?? branch.name}`);
  }

  lines.push("", "🍽️ *DETALLE DEL PEDIDO*");
  order.forEach((item, index) => {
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
    const notes = [dish.notes, item.notes]
      .map((note) => singleLine(note ?? ""))
      .filter(Boolean)
      .join(" · ");
    if (notes) lines.push(`Observaciones: ${notes}`);
    lines.push(
      `Precio: ${formatPrice(lineTotal)}${quantity > 1 ? ` (${formatPrice(unitPrice)} c/u)` : ""}`,
    );
    if (dish.pricingNote) lines.push(dish.pricingNote);
  });

  const notes = singleLine(customer.notes);
  if (notes) lines.push("", `Observaciones del pedido: ${notes}`);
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
  catalog: readonly Dish[],
  orderReference?: string,
): string {
  const destination = getBranchWhatsAppUrl(customer.branchId);
  if (!destination) throw new Error("Elige una sede para tu pedido.");
  const query = new URLSearchParams({
    text: buildWhatsAppMessage(items, customer, catalog, orderReference),
  });
  const url = `${destination}?${query}`;
  if (url.length > MAX_ORDER_URL_LENGTH) {
    throw new Error(
      "El pedido es muy largo para WhatsApp. Acorta las observaciones o divídelo en dos pedidos.",
    );
  }
  return url;
}
