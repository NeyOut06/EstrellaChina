import { dishFlavorLabels } from "../data/dishFlavors";
import type { Dish } from "../types/dish";

export function FlavorTags({ dish }: { dish: Dish }) {
  const labels = dishFlavorLabels(dish);
  if (!labels.length) return null;
  return (
    <ul className="flavor-tags" role="list" aria-label="Perfil de sabor">
      {labels.map((label) => (
        <li key={label} className={`flavor-${label.toLowerCase()}`}>{label}</li>
      ))}
    </ul>
  );
}
