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
import {
  INITIAL_ADMIN_CATEGORIES,
  INITIAL_DEMO_ORDERS,
  INITIAL_DEMO_TABLES,
  INITIAL_RESTAURANT_SETTINGS,
} from "@frontend/data/admin";
import { DEMO_TABLES, MENU_ITEMS } from "@frontend/data/menu";
import type {
  AdminCategory,
  DemoOrder,
  DemoOrderStatus,
  DemoTable,
  RestaurantSettings,
  TableAvailability,
} from "@frontend/types/admin";
import type { MenuItem } from "@frontend/types/menu";

interface StoredDemoState {
  menuCatalogVersion?: number;
  menuItems: MenuItem[];
  categories: AdminCategory[];
  orders: DemoOrder[];
  tables: DemoTable[];
  settings: RestaurantSettings;
}

interface RestaurantDemoContextValue {
  isHydrated: boolean;
  menuItems: ReadonlyArray<MenuItem>;
  categories: ReadonlyArray<AdminCategory>;
  orders: ReadonlyArray<DemoOrder>;
  tables: ReadonlyArray<DemoTable>;
  settings: RestaurantSettings;
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (itemId: string) => void;
  toggleMenuItemAvailability: (itemId: string) => void;
  addCategory: (category: AdminCategory) => void;
  updateCategory: (category: AdminCategory) => void;
  deleteCategory: (categoryId: string) => boolean;
  toggleCategoryEnabled: (categoryId: string) => void;
  updateOrderStatus: (orderId: string, status: DemoOrderStatus) => void;
  createDemoOrder: (input: {
    tableNumber: number;
    customerName?: string;
    items: DemoOrder["items"];
    subtotalInr: number;
    taxInr: number;
    totalInr: number;
    notes?: string;
  }) => DemoOrder;
  toggleTableActive: (tableId: string) => void;
  updateTableAvailability: (tableId: string, availability: TableAvailability) => void;
  updateSettings: (nextSettings: RestaurantSettings) => void;
  resetDemoData: () => void;
}

const DEMO_STORE_KEY = "golden-fork-demo-store-v1";
const CURRENT_MENU_CATALOG_VERSION = 4;

const RestaurantDemoContext = createContext<RestaurantDemoContextValue | null>(
  null
);

export function RestaurantDemoProvider({ children }: { children: ReactNode }) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([...MENU_ITEMS]);
  const [categories, setCategories] = useState<AdminCategory[]>([
    ...INITIAL_ADMIN_CATEGORIES,
  ]);
  const [orders, setOrders] = useState<DemoOrder[]>([...INITIAL_DEMO_ORDERS]);
  const [tables, setTables] = useState<DemoTable[]>([...INITIAL_DEMO_TABLES]);
  const [settings, setSettings] = useState<RestaurantSettings>(
    INITIAL_RESTAURANT_SETTINGS
  );
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(DEMO_STORE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<StoredDemoState>;
          const isCatalogCurrent =
            parsed.menuCatalogVersion === CURRENT_MENU_CATALOG_VERSION;

          if (isCatalogCurrent && Array.isArray(parsed.menuItems)) {
            setMenuItems(parsed.menuItems);
          } else {
            // Targeted catalog migration: refresh menuItems to the 7 approved
            // products while preserving existing orders, categories, tables, and settings.
            setMenuItems([...MENU_ITEMS]);
          }
          if (Array.isArray(parsed.categories)) setCategories(parsed.categories);
          if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
          if (Array.isArray(parsed.tables)) setTables(parsed.tables);
          if (parsed.settings && typeof parsed.settings === "object") {
            setSettings(parsed.settings);
          }
        }
      } catch {
        // Ignore invalid stored demo state
      } finally {
        setIsHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== DEMO_STORE_KEY || !event.newValue) return;
      try {
        const parsed = JSON.parse(event.newValue) as Partial<StoredDemoState>;
        if (Array.isArray(parsed.menuItems)) setMenuItems(parsed.menuItems);
        if (Array.isArray(parsed.categories)) setCategories(parsed.categories);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        if (Array.isArray(parsed.tables)) setTables(parsed.tables);
        if (parsed.settings && typeof parsed.settings === "object") {
          setSettings(parsed.settings);
        }
      } catch {
        // Ignore malformed cross-tab storage payload
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      const payload: StoredDemoState = {
        menuCatalogVersion: CURRENT_MENU_CATALOG_VERSION,
        menuItems,
        categories,
        orders,
        tables,
        settings,
      };
      window.localStorage.setItem(DEMO_STORE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [menuItems, categories, orders, tables, settings, isHydrated]);

  const addMenuItem = useCallback((item: MenuItem) => {
    setMenuItems((prev) => [item, ...prev]);
  }, []);

  const updateMenuItem = useCallback((updated: MenuItem) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  }, []);

  const deleteMenuItem = useCallback((itemId: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const toggleMenuItemAvailability = useCallback((itemId: string) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, isAvailable: !item.isAvailable } : item
      )
    );
  }, []);

  const addCategory = useCallback((category: AdminCategory) => {
    setCategories((prev) => [...prev, category]);
  }, []);

  const updateCategory = useCallback((updated: AdminCategory) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === updated.id ? updated : cat))
    );
  }, []);

  const deleteCategory = useCallback(
    (categoryId: string): boolean => {
      const inUse = menuItems.some((item) => item.category === categoryId);
      if (inUse) return false;
      setCategories((prev) => prev.filter((cat) => cat.id !== categoryId));
      return true;
    },
    [menuItems]
  );

  const toggleCategoryEnabled = useCallback((categoryId: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId ? { ...cat, isEnabled: !cat.isEnabled } : cat
      )
    );
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: DemoOrderStatus) => {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status } : order
        )
      );
    },
    []
  );

  const createDemoOrder = useCallback(
    (input: {
      tableNumber: number;
      customerName?: string;
      items: DemoOrder["items"];
      subtotalInr: number;
      taxInr: number;
      totalInr: number;
      notes?: string;
    }): DemoOrder => {
      if (!DEMO_TABLES.includes(input.tableNumber)) {
        throw new Error(`Invalid demo table number: ${input.tableNumber}`);
      }

      const now = new Date();
      const orderTime = now.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      });

      const existingIds = new Set(orders.map((o) => o.id));
      let id = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      while (existingIds.has(id)) {
        id = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      }

      const newOrder: DemoOrder = {
        id,
        tableNumber: input.tableNumber,
        customerName: input.customerName?.trim() || undefined,
        items: input.items,
        subtotalInr: input.subtotalInr,
        taxInr: input.taxInr,
        totalInr: input.totalInr,
        orderTime,
        createdAtMs: now.getTime(),
        status: "Pending",
        notes: input.notes?.trim() || undefined,
      };

      setOrders((prev) => [newOrder, ...prev]);
      return newOrder;
    },
    [orders]
  );

  const toggleTableActive = useCallback((tableId: string) => {
    setTables((prev) =>
      prev.map((t) => (t.id === tableId ? { ...t, isActive: !t.isActive } : t))
    );
  }, []);

  const updateTableAvailability = useCallback(
    (tableId: string, availability: TableAvailability) => {
      setTables((prev) =>
        prev.map((t) => (t.id === tableId ? { ...t, availability } : t))
      );
    },
    []
  );

  const updateSettings = useCallback((nextSettings: RestaurantSettings) => {
    setSettings(nextSettings);
  }, []);

  const resetDemoData = useCallback(() => {
    setMenuItems([...MENU_ITEMS]);
    setCategories([...INITIAL_ADMIN_CATEGORIES]);
    setOrders([...INITIAL_DEMO_ORDERS]);
    setTables([...INITIAL_DEMO_TABLES]);
    setSettings(INITIAL_RESTAURANT_SETTINGS);
  }, []);

  const value = useMemo<RestaurantDemoContextValue>(
    () => ({
      isHydrated,
      menuItems,
      categories,
      orders,
      tables,
      settings,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      toggleMenuItemAvailability,
      addCategory,
      updateCategory,
      deleteCategory,
      toggleCategoryEnabled,
      updateOrderStatus,
      createDemoOrder,
      toggleTableActive,
      updateTableAvailability,
      updateSettings,
      resetDemoData,
    }),
    [
      isHydrated,
      menuItems,
      categories,
      orders,
      tables,
      settings,
      addMenuItem,
      updateMenuItem,
      deleteMenuItem,
      toggleMenuItemAvailability,
      addCategory,
      updateCategory,
      deleteCategory,
      toggleCategoryEnabled,
      updateOrderStatus,
      createDemoOrder,
      toggleTableActive,
      updateTableAvailability,
      updateSettings,
      resetDemoData,
    ]
  );

  return (
    <RestaurantDemoContext.Provider value={value}>
      {children}
    </RestaurantDemoContext.Provider>
  );
}

export function useRestaurantDemo(): RestaurantDemoContextValue {
  const ctx = useContext(RestaurantDemoContext);
  if (!ctx) {
    throw new Error(
      "useRestaurantDemo must be used within a RestaurantDemoProvider"
    );
  }
  return ctx;
}
