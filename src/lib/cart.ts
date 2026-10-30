import type { Dish } from "../types/dish";
import type { CartItem } from "../types/order";

export const CART_STORAGE_KEY = "estrella-china-cart-v1";
export const MAX_QUANTITY = 99;

/** Persist IDs only: catalog data and prices must always come from the current menu. */
export function serializeCart(items: readonly CartItem[]): string {
  return JSON.stringify(
    items.map(({ dish, quantity }) => ({ id: dish.id, quantity })),
  );
}

export function sanitizeCart(
  serialized: string | null,
  catalog: readonly Dish[],
): CartItem[] {
  if (!serialized) return [];
  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!Array.isArray(parsed)) return [];
    const knownDishes = new Map(catalog.map((dish) => [dish.id, dish]));
    const quantities = new Map<string, number>();
    for (const entry of parsed) {
      if (typeof entry !== "object" || entry === null) continue;
      const { id, quantity } = entry as Record<string, unknown>;
      if (typeof id !== "string" || !knownDishes.has(id)) continue;
      if (
        typeof quantity !== "number" ||
        !Number.isSafeInteger(quantity) ||
        quantity <= 0
      )
        continue;
      quantities.set(
        id,
        Math.min(MAX_QUANTITY, (quantities.get(id) ?? 0) + quantity),
      );
    }
    return Array.from(quantities, ([id, quantity]) => ({
      dish: knownDishes.get(id)!,
      quantity,
    }));
  } catch {
    return [];
  }
}

export function cartSubtotal(items: readonly CartItem[]): number {
  return (
    items.reduce(
      (total, { dish, quantity }) =>
        total + Math.round(dish.price * 100) * quantity,
      0,
    ) / 100
  );
}

export function cartCount(items: readonly CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}
