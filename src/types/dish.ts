export type CategoryId =
  | "entradas"
  | "chaufas"
  | "tallarines"
  | "aeropuerto"
  | "especiales"
  | "sopas"
  | "combinados"
  | "bebidas"
  | "pollos"
  | "pato"
  | "chancho"
  | "carnes"
  | "langostinos"
  | "pescados"
  | "plancha"
  | "tortillas"
  | "vegetariana"
  | "familiares";

export type SectionId = "menu" | "carta" | "familiares";
export type DishSelections = Record<string, string>;
export interface ChoiceOption {
  id: string;
  label: string;
  priceDelta?: number;
}
export interface ChoiceGroup {
  id: string;
  label: string;
  required: boolean;
  options: ChoiceOption[];
}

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
  /** True when the image represents the dish family, not the exact plating. */
  imageIsReference?: boolean;
  category: CategoryId;
  ingredients: string[];
  flavors: string[];
  spice: 0 | 1 | 2 | 3;
  featured?: boolean;
  section?: SectionId;
  code?: string;
  people?: number;
  included?: string[];
  choiceGroups?: ChoiceGroup[];
  badges?: ("Dulce" | "Salado" | "Picante")[];
  notes?: string;
  pricingNote?: string;
  /** Supply a licensed GLB/GLTF asset to enable the real model viewer. */
  modelUrl?: string;
  /** Public model ID; loaded only after explicitly opening the viewer. */
  sketchfabUid?: string;
  /** Ordered photographs of the SAME plate covering a complete turn. */
  frames360?: string[];
  viewerAttribution?: {
    author: string;
    url: string;
    license: string;
    reference?: boolean;
  };
}

export const spiceLabels = [
  "Sin picante",
  "Poco picante",
  "Picante medio",
  "Muy picante",
] as const;
