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
import type { Dish, DishSelections } from "../types/dish";
import type { CartItem } from "../types/order";
import {
  CART_STORAGE_KEY,
  MAX_QUANTITY,
  cartCount,
  cartSubtotal,
  sanitizeCart,
  serializeCart,
  normalizeSelections,
  normalizeItemNotes,
  cartItemKey,
  cartContainsOrder,
} from "../lib/cart";

interface CartContextValue {
  items: CartItem[];
  addItem: (dish: Dish, quantity?: number, selections?: DishSelections) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateNotes: (id: string, notes: string) => void;
  removeItem: (id: string) => void;
  removeOrderedItems: (snapshot: string) => void;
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
      if (items.length) {
        window.localStorage.setItem(CART_STORAGE_KEY, serializeCart(items));
      } else {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      }
    } catch {
      // Private browsing or full storage must never prevent ordering in this tab.
    }
  }, [items]);

  const addItem = useCallback(
    (dish: Dish, quantity = 1, selections?: DishSelections) => {
      const canonicalDish = dishes.find(
        (candidate) => candidate.id === dish.id,
      );
      if (!canonicalDish || !Number.isFinite(quantity) || quantity < 1) return;
      const choices = normalizeSelections(canonicalDish, selections);
      if (!choices) return;
      const next: CartItem = {
        dish: canonicalDish,
        quantity: 1,
        ...(Object.keys(choices).length ? { selections: choices } : {}),
      };
      const key = cartItemKey(next);
      const addition = Math.min(MAX_QUANTITY, Math.floor(quantity));
      setItems((current) => {
        const existing = current.find((item) => cartItemKey(item) === key);
        if (existing) {
          return current.map((item) =>
            cartItemKey(item) === key
              ? {
                  ...item,
                  quantity: Math.min(MAX_QUANTITY, item.quantity + addition),
                }
              : item,
          );
        }
        return [...current, { ...next, quantity: addition }];
      });
    },
    [],
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (!Number.isFinite(quantity)) return;
    setItems((current) =>
      quantity <= 0
        ? current.filter((item) => cartItemKey(item) !== id)
        : current.map((item) =>
            cartItemKey(item) === id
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
    setItems((current) => current.filter((item) => cartItemKey(item) !== id));
  }, []);

  const updateNotes = useCallback((id: string, notes: string) => {
    const normalized = normalizeItemNotes(notes);
    setItems((current) =>
      current.map((item) =>
        cartItemKey(item) === id ? { ...item, notes: normalized } : item,
      ),
    );
  }, []);

  const removeOrderedItems = useCallback((snapshot: string) => {
    const ordered = sanitizeCart(snapshot, dishes);
    if (serializeCart(ordered) !== snapshot) return;
    const orderedQuantities = new Map(ordered.map((item) => [cartItemKey(item), item.quantity]));
    setItems((current) => {
      if (!cartContainsOrder(current, ordered)) return current;
      return current.flatMap((item) => {
        const ordered = orderedQuantities.get(cartItemKey(item)) ?? 0;
        if (!ordered) return [item];
        const quantity = item.quantity - ordered;
        return quantity > 0 ? [{ ...item, quantity, notes: undefined }] : [];
      });
    });
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const value = useMemo(
    () => ({
      items,
      addItem,
      updateQuantity,
      updateNotes,
      removeItem,
      removeOrderedItems,
      clearCart,
      count: cartCount(items),
      subtotal: cartSubtotal(items),
    }),
    [
      items,
      addItem,
      updateQuantity,
      updateNotes,
      removeItem,
      removeOrderedItems,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
