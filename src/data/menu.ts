import type { Category, SectionId } from "../types/dish";
import { personalDishes } from "./personal";
import { alacarteDishes } from "./alacarte";
import { familyDishes } from "./family";
import { withDishReferencePhoto } from "./referenceImages";
import { withConfirmedTastes } from "./dishFlavors";

export const sections: {
  id: SectionId;
  name: string;
  shortName: string;
  description: string;
}[] = [
  {
    id: "menu",
    name: "Menú personal",
    shortName: "Menú",
    description:
      "Tu plato con sopa wantán o wantán frito, sin costo adicional.",
  },
  {
    id: "carta",
    name: "A la carta",
    shortName: "Carta",
    description: "Especialidades, entradas y porciones para pedir a tu gusto.",
  },
  {
    id: "familiares",
    name: "Combos familiares",
    shortName: "Combos",
    description:
      "Para compartir entre 3 y 10 personas. Elige las opciones de tu combo.",
  },
];
export const categories: Category[] = [
  { id: "todos", name: "Todos" },
  { id: "pollos", name: "Pollos" },
  { id: "chaufas", name: "Chaufas" },
  { id: "tallarines", name: "Tallarines" },
  { id: "especiales", name: "Especiales" },
  { id: "combinados", name: "Combinados" },
  { id: "aeropuerto", name: "Aeropuertos" },
  { id: "entradas", name: "Bocaditos" },
  { id: "sopas", name: "Sopas" },
  { id: "pato", name: "Pato" },
  { id: "chancho", name: "Chancho" },
  { id: "carnes", name: "Carnes" },
  { id: "langostinos", name: "Langostinos" },
  { id: "pescados", name: "Pescados" },
  { id: "plancha", name: "A la plancha" },
  { id: "tortillas", name: "Tortillas" },
  { id: "vegetariana", name: "Vegetariana" },
  { id: "familiares", name: "Para compartir" },
];
export const dishes = [...personalDishes, ...alacarteDishes, ...familyDishes].map(
  (dish) => withConfirmedTastes(withDishReferencePhoto(dish)),
);
