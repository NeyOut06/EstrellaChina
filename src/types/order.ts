import type { Dish } from "./dish";

export interface CartItem {
  dish: Dish;
  quantity: number;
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
