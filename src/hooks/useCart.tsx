import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { dishes } from "../data/menu";
import type { Dish } from "../types/dish";
import type { CartItem } from "../types/order";
import {
  CART_STORAGE_KEY,
  MAX_QUANTITY,
  cartCount,
  cartSubtotal,
  sanitizeCart,
  serializeCart,
} from "../lib/cart";

interface CartContextValue {
  items: CartItem[];
  addItem: (dish: Dish, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  count: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function restoreCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    return sanitizeCart(window.localStorage.getItem(CART_STORAGE_KEY), dishes);
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(restoreCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, serializeCart(items));
    } catch {
      // Private browsing or full storage must never prevent ordering in this tab.
    }
  }, [items]);

  const addItem = useCallback((dish: Dish, quantity = 1) => {
    const canonicalDish = dishes.find((candidate) => candidate.id === dish.id);
    if (!canonicalDish || !Number.isFinite(quantity) || quantity < 1) return;
    const addition = Math.min(MAX_QUANTITY, Math.floor(quantity));
    setItems((current) => {
      const existing = current.find(
        (item) => item.dish.id === canonicalDish.id,
      );
      if (existing) {
        return current.map((item) =>
          item.dish.id === canonicalDish.id
            ? {
                ...item,
                quantity: Math.min(MAX_QUANTITY, item.quantity + addition),
              }
            : item,
        );
      }
      return [...current, { dish: canonicalDish, quantity: addition }];
    });
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (!Number.isFinite(quantity)) return;
    setItems((current) =>
      quantity <= 0
        ? current.filter((item) => item.dish.id !== id)
        : current.map((item) =>
            item.dish.id === id
              ? {
                  ...item,
                  quantity: Math.min(
                    MAX_QUANTITY,
                    Math.max(1, Math.floor(quantity)),
                  ),
                }
              : item,
          ),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.dish.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const value = useMemo(
    () => ({
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      count: cartCount(items),
      subtotal: cartSubtotal(items),
    }),
    [items, addItem, updateQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
