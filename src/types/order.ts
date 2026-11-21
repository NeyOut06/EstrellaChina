import type { Dish, DishSelections } from "./dish";
import type { BranchId } from "../data/branches";

export interface CartItem {
  dish: Dish;
  quantity: number;
  selections?: DishSelections;
  notes?: string;
}

export interface CustomerDetails {
  branchId: BranchId;
  mode: "delivery" | "pickup";
  name: string;
  phone: string;
  address: string;
  reference: string;
  district: string;
  notes?: string;
}

export type CustomerErrors = Partial<Record<keyof CustomerDetails, string>>;
