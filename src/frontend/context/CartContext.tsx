"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEMO_TAX_RATE } from "@frontend/data/menu";
import type { CartItemEntry, MenuItem } from "@frontend/types/menu";

interface StoredCartState {
  items: CartItemEntry[];
  specialInstructions: string;
}

type CartsByTableMap = Record<string, StoredCartState>;

interface CartContextValue {
  isHydrated: boolean;
  activeTableKey: string;
  items: ReadonlyArray<CartItemEntry>;
  specialInstructions: string;
  totalItems: number;
  subtotalInr: number;
  taxInr: number;
  totalInr: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  setActiveTable: (tableNumber: number | null) => void;
  addItem: (item: MenuItem, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  setSpecialInstructions: (notes: string) => void;
  getItemQuantity: (itemId: string) => number;
}

const CART_STORAGE_KEY = "golden-fork-demo-carts-by-table-v2";

function getTableKey(tableNumber: number | null): string {
  return tableNumber !== null ? `table-${tableNumber}` : "unassigned";
}

const EMPTY_CART: StoredCartState = {
  items: [],
  specialInstructions: "",
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartsByTable, setCartsByTable] = useState<CartsByTableMap>({});
  const [activeTableKey, setActiveTableKey] = useState<string>("unassigned");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CartsByTableMap;
          if (parsed && typeof parsed === "object") {
            setCartsByTable(parsed);
          }
        }
      } catch {
        // Ignore invalid localStorage payload
      } finally {
        setHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartsByTable));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [cartsByTable, hydrated]);

  const setActiveTable = useCallback((tableNumber: number | null) => {
    setActiveTableKey(getTableKey(tableNumber));
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const activeCart = cartsByTable[activeTableKey] ?? EMPTY_CART;

  const addItem = useCallback(
    (item: MenuItem, quantity = 1) => {
      if (!item.isAvailable || quantity <= 0) return;

      setCartsByTable((prev) => {
        const current = prev[activeTableKey] ?? EMPTY_CART;
        const existingIndex = current.items.findIndex(
          (entry) => entry.item.id === item.id
        );
        const nextItems =
          existingIndex === -1
            ? [...current.items, { item, quantity }]
            : current.items.map((entry, idx) =>
                idx === existingIndex
                  ? { ...entry, quantity: entry.quantity + quantity }
                  : entry
              );

        return {
          ...prev,
          [activeTableKey]: { ...current, items: nextItems },
        };
      });
    },
    [activeTableKey]
  );

  const updateQuantity = useCallback(
    (itemId: string, quantity: number) => {
      setCartsByTable((prev) => {
        const current = prev[activeTableKey] ?? EMPTY_CART;
        const nextItems =
          quantity <= 0
            ? current.items.filter((entry) => entry.item.id !== itemId)
            : current.items.map((entry) =>
                entry.item.id === itemId ? { ...entry, quantity } : entry
              );

        return {
          ...prev,
          [activeTableKey]: { ...current, items: nextItems },
        };
      });
    },
    [activeTableKey]
  );

  const removeItem = useCallback(
    (itemId: string) => {
      setCartsByTable((prev) => {
        const current = prev[activeTableKey] ?? EMPTY_CART;
        return {
          ...prev,
          [activeTableKey]: {
            ...current,
            items: current.items.filter((entry) => entry.item.id !== itemId),
          },
        };
      });
    },
    [activeTableKey]
  );

  const clearCart = useCallback(() => {
    setCartsByTable((prev) => ({
      ...prev,
      [activeTableKey]: EMPTY_CART,
    }));
  }, [activeTableKey]);

  const setSpecialInstructions = useCallback(
    (notes: string) => {
      setCartsByTable((prev) => {
        const current = prev[activeTableKey] ?? EMPTY_CART;
        return {
          ...prev,
          [activeTableKey]: {
            ...current,
            specialInstructions: notes,
          },
        };
      });
    },
    [activeTableKey]
  );

  const getItemQuantity = useCallback(
    (itemId: string) => {
      return (
        activeCart.items.find((entry) => entry.item.id === itemId)?.quantity ?? 0
      );
    },
    [activeCart.items]
  );

  const totals = useMemo(() => {
    const totalItems = activeCart.items.reduce(
      (sum, entry) => sum + entry.quantity,
      0
    );
    const subtotalInr = activeCart.items.reduce(
      (sum, entry) => sum + entry.item.priceInr * entry.quantity,
      0
    );
    const taxInr = Math.round(subtotalInr * DEMO_TAX_RATE);
    const totalInr = subtotalInr + taxInr;
    return { totalItems, subtotalInr, taxInr, totalInr };
  }, [activeCart.items]);

  const value = useMemo<CartContextValue>(
    () => ({
      isHydrated: hydrated,
      activeTableKey,
      items: activeCart.items,
      specialInstructions: activeCart.specialInstructions,
      totalItems: totals.totalItems,
      subtotalInr: totals.subtotalInr,
      taxInr: totals.taxInr,
      totalInr: totals.totalInr,
      isCartOpen,
      openCart,
      closeCart,
      setActiveTable,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      setSpecialInstructions,
      getItemQuantity,
    }),
    [
      hydrated,
      activeTableKey,
      activeCart.items,
      activeCart.specialInstructions,
      totals,
      isCartOpen,
      openCart,
      closeCart,
      setActiveTable,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      setSpecialInstructions,
      getItemQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
