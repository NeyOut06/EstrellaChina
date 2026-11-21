import type { Dish, DishSelections } from "../types/dish";
import type { CartItem } from "../types/order";

export const CART_STORAGE_KEY = "estrella-china-cart-v1";
export const MAX_QUANTITY = 99;
export const MAX_ITEM_NOTES_LENGTH = 140;

export function normalizeItemNotes(value: unknown): string {
  return typeof value === "string"
    ? value.slice(0, MAX_ITEM_NOTES_LENGTH)
    : "";
}

/** Resolve only options that exist in the current catalog; never trust stored prices. */
export function normalizeSelections(
  dish: Dish,
  raw: unknown,
): DishSelections | null {
  if (raw != null && (typeof raw !== "object" || Array.isArray(raw)))
    return null;
  const input = (raw ?? {}) as Record<string, unknown>;
  const result: DishSelections = {};
  for (const group of dish.choiceGroups ?? []) {
    const value = input[group.id];
    if (value == null || value === "") {
      if (group.required) return null;
      continue;
    }
    if (
      typeof value !== "string" ||
      !group.options.some((option) => option.id === value)
    )
      return null;
    if (!group.required && value === "sin-extra") continue;
    result[group.id] = value;
  }
  return result;
}

export function cartItemKey(
  item: Pick<CartItem, "dish" | "selections">,
): string {
  const options = Object.entries(item.selections ?? {}).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  return options.length
    ? `${item.dish.id}::${JSON.stringify(options)}`
    : item.dish.id;
}

export function itemUnitPrice(
  item: Pick<CartItem, "dish" | "selections">,
): number {
  let cents = Math.round(item.dish.price * 100);
  for (const group of item.dish.choiceGroups ?? []) {
    const option = group.options.find(
      (option) => option.id === item.selections?.[group.id],
    );
    if (option) cents += Math.round((option.priceDelta ?? 0) * 100);
  }
  return cents / 100;
}

export function itemChoiceLabels(
  item: Pick<CartItem, "dish" | "selections">,
): { group: string; label: string; priceDelta: number }[] {
  return (item.dish.choiceGroups ?? []).flatMap((group) => {
    const option = group.options.find(
      (option) => option.id === item.selections?.[group.id],
    );
    return option
      ? [
          {
            group: group.label,
            label: option.label,
            priceDelta: option.priceDelta ?? 0,
          },
        ]
      : [];
  });
}

/** Persist IDs only: catalog data and prices must always come from the current menu. */
export function serializeCart(items: readonly CartItem[]): string {
  return JSON.stringify(
    items.map(({ dish, quantity, selections }) => ({
      id: dish.id,
      quantity,
      ...(selections && Object.keys(selections).length ? { selections } : {}),
    })),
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
    const entries = new Map<string, CartItem>();
    for (const entry of parsed) {
      if (typeof entry !== "object" || entry === null) continue;
      const { id, quantity, selections } = entry as Record<string, unknown>;
      if (typeof id !== "string" || !knownDishes.has(id)) continue;
      if (
        typeof quantity !== "number" ||
        !Number.isSafeInteger(quantity) ||
        quantity <= 0
      )
        continue;
      const dish = knownDishes.get(id)!;
      const choices = normalizeSelections(dish, selections);
      if (!choices) continue;
      const item: CartItem = {
        dish,
        quantity,
        ...(Object.keys(choices).length ? { selections: choices } : {}),
      };
      const key = cartItemKey(item);
      const existing = entries.get(key);
      entries.set(key, {
        ...item,
        quantity: Math.min(MAX_QUANTITY, (existing?.quantity ?? 0) + quantity),
      });
    }
    return [...entries.values()];
  } catch {
    return [];
  }
}

export function cartSubtotal(items: readonly CartItem[]): number {
  return (
    items.reduce(
      (total, item) =>
        total + Math.round(itemUnitPrice(item) * 100) * item.quantity,
      0,
    ) / 100
  );
}

export function cartCount(items: readonly CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function resolveOrderItems(
  items: readonly CartItem[],
  catalog: readonly Dish[],
): CartItem[] | null {
  const dishes = new Map(catalog.map((dish) => [dish.id, dish]));
  const resolved: CartItem[] = [];
  const keys = new Set<string>();
  for (const item of items) {
    const dish = dishes.get(item?.dish?.id);
    const quantity = item?.quantity;
    if (
      !dish || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY
    ) {
      return null;
    }
    const selections = normalizeSelections(dish, item.selections);
    const hasUnknownGroup = Object.keys(item.selections ?? {}).some(
      (id) => !dish.choiceGroups?.some((group) => group.id === id),
    );
    if (!selections || hasUnknownGroup) return null;
    const canonical = {
      dish,
      quantity,
      selections,
      notes: normalizeItemNotes(item.notes),
    };
    const key = cartItemKey(canonical);
    if (keys.has(key)) return null;
    keys.add(key);
    resolved.push(canonical);
  }
  return resolved;
}

export function cartContainsOrder(
  items: readonly CartItem[],
  ordered: readonly CartItem[],
): boolean {
  const quantities = new Map(
    items.map((item) => [cartItemKey(item), item.quantity]),
  );
  return ordered.length > 0 && ordered.every(
    (item) => (quantities.get(cartItemKey(item)) ?? 0) >= item.quantity,
  );
}
