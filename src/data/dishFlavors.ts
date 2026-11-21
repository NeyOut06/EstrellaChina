import type { Dish } from "../types/dish";

type Flavor = NonNullable<Dish["badges"]>[number];
type Taste = Exclude<Flavor, "Picante">;

const confirmedTastes: Partial<Record<string, Taste[]>> = {
  "menu-02": ["Salado"],
  "menu-03": ["Dulce"],
  "menu-05": ["Dulce"],
  "menu-13": ["Dulce"],
  "menu-16": ["Dulce"],
  "menu-23": ["Salado"],
  "menu-33": ["Dulce"],
  "carta-pollo-chi-jau-kay": ["Salado"],
  "carta-pollo-limon-kay": ["Dulce"],
  "carta-pollo-cinco-sabores": ["Dulce"],
  "carta-combinado-tipakay": ["Dulce", "Salado"],
  "carta-combinado-chi-jau-kay": ["Salado"],
};

const displayOrder = ["Dulce", "Salado", "Picante"] as const;

export function dishFlavorLabels(dish: Dish): Flavor[] {
  const labels = [...dish.flavors, ...(dish.badges ?? [])];
  return displayOrder.filter((label) =>
    labels.includes(label) || (label === "Picante" && dish.spice > 0),
  );
}

export function withConfirmedTastes(dish: Dish): Dish {
  const tastes = confirmedTastes[dish.id] ??
    (dish.category === "chaufas" && dish.name.toLowerCase().includes("chaufa")
      ? ["Salado"]
      : []);
  if (!tastes.length) return dish;
  return { ...dish, flavors: [...new Set([...dish.flavors, ...tastes])] };
}
