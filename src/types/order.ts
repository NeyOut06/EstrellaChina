import type { Dish, DishSelections } from "./dish";

export interface CartItem {
  dish: Dish;
  quantity: number;
  selections?: DishSelections;
  notes?: string;
}

export interface CustomerDetails {
  mode: "delivery" | "pickup";
  name: string;
  phone: string;
  address: string;
  reference: string;
  district: string;
  branch?: string;
  notes?: string;
}

export type CustomerErrors = Partial<Record<keyof CustomerDetails, string>>;
