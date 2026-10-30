export type CategoryId =
  | "entradas"
  | "chaufas"
  | "tallarines"
  | "aeropuerto"
  | "especiales"
  | "sopas"
  | "combinados"
  | "bebidas";

export interface Category {
  id: CategoryId | "todos";
  name: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: CategoryId;
  ingredients: string[];
  flavors: string[];
  spice: 0 | 1 | 2 | 3;
  featured?: boolean;
  /** Supply a licensed GLB/GLTF asset to enable the real model viewer. */
  modelUrl?: string;
}

export const spiceLabels = [
  "Sin picante",
  "Poco picante",
  "Picante medio",
  "Muy picante",
] as const;
