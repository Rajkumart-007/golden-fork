"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Badge, Button } from "@frontend/components/ui";
import { useCart } from "@frontend/context/CartContext";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import { CinematicQrIntro } from "@frontend/features/customer/components/CinematicQrIntro";
import { FoodARExperience } from "@frontend/features/food-preview";
import { DEMO_TABLES, formatInr } from "@frontend/data/menu";
import type {
  MenuCategory,
  MenuCategoryId,
  MenuItem,
  PriceSortOrder,
  VegFilter,
} from "@frontend/types/menu";
import { CartDrawer } from "./CartDrawer";
import { EmptyMenuState } from "./EmptyMenuState";
import { FoodDetailModal } from "./FoodDetailModal";
import { FoodGrid } from "./FoodGrid";
import { MenuCategoryNav } from "./MenuCategoryNav";
import { MenuHeader } from "./MenuHeader";
import { MenuHeroSection } from "./MenuHeroSection";
import {
  MenuSearchFilters,
  type MenuViewMode,
} from "./MenuSearchFilters";

function parseTableParam(raw: string | null): number | null {
  if (!raw) return null;
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed) || !DEMO_TABLES.includes(parsed)) {
    return null;
  }
  return parsed;
}

export function MenuExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTableParam = searchParams.get("table");
  const tableNumber = parseTableParam(rawTableParam);
  const invalidTableInput =
    rawTableParam && tableNumber === null ? rawTableParam : null;

  const {
    isHydrated: isCartHydrated,
    items,
    specialInstructions,
    totalItems,
    subtotalInr,
    taxInr,
    totalInr,
    openCart,
    closeCart,
    setActiveTable,
    addItem,
    updateQuantity,
    clearCart,
    getItemQuantity,
  } = useCart();
  const { menuItems, categories, settings, createDemoOrder } =
    useRestaurantDemo();

  useEffect(() => {
    setActiveTable(tableNumber);
  }, [tableNumber, setActiveTable]);

  const isOrderingDisabled = !settings.isOpen;

  const visibleCategories = useMemo<ReadonlyArray<MenuCategory>>(() => {
    const enabled = categories
      .filter((c) => c.isEnabled)
      .map((c) => ({ id: c.id, label: c.label }));
    return [{ id: "all", label: "All Items" }, ...enabled];
  }, [categories]);

  const enabledCategoryIds = useMemo(
    () => new Set(categories.filter((c) => c.isEnabled).map((c) => c.id)),
    [categories]
  );

  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("all");

  const effectiveCategory: MenuCategoryId =
    activeCategory !== "all" && !enabledCategoryIds.has(activeCategory)
      ? "all"
      : activeCategory;
  const [searchQuery, setSearchQuery] = useState("");
  const [vegFilter, setVegFilter] = useState<VegFilter>("all");
  const [popularOnly, setPopularOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<PriceSortOrder>("featured");
  const [viewMode, setViewMode] = useState<MenuViewMode>("list");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [previewItem, setPreviewItem] = useState<MenuItem | null>(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const handlePlaceOrder = () => {
    if (isOrderingDisabled || isPlacingOrder) return;
    const validItems = items.filter(
      (entry) => entry.item.isAvailable && entry.quantity > 0
    );
    if (validItems.length === 0) return;

    if (tableNumber === null) {
      openCart();
      return;
    }

    setIsPlacingOrder(true);
    const order = createDemoOrder({
      tableNumber,
      items: validItems.map((entry) => ({
        itemId: entry.item.id,
        name: entry.item.name,
        quantity: entry.quantity,
        unitPriceInr: entry.item.priceInr,
      })),
      subtotalInr,
      taxInr,
      totalInr,
      notes: specialInstructions,
    });

    clearCart();
    closeCart();
    router.push(`/order-confirmation/${order.id}`);
  };

  const handleSelectTable = (table: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("table", String(table));
    router.replace(`/menu?${params.toString()}`, { scroll: false });
  };

  const hasActiveFilters =
    activeCategory !== "all" ||
    searchQuery.trim().length > 0 ||
    vegFilter !== "all" ||
    popularOnly ||
    sortOrder !== "featured";

  const handleClearFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setVegFilter("all");
    setPopularOnly(false);
    setSortOrder("featured");
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matching = menuItems.filter((item) => {
      if (!enabledCategoryIds.has(item.category)) {
        return false;
      }
      if (effectiveCategory !== "all" && item.category !== effectiveCategory) {
        return false;
      }
      if (vegFilter !== "all" && item.dietary !== vegFilter) {
        return false;
      }
      if (popularOnly && !item.isPopular) {
        return false;
      }
      if (query.length > 0) {
        const haystack = [
          item.name,
          item.description,
          item.category,
          ...item.ingredients,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    if (sortOrder === "price-asc") {
      return [...matching].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortOrder === "price-desc") {
      return [...matching].sort((a, b) => b.priceInr - a.priceInr);
    }
    return matching;
  }, [menuItems, enabledCategoryIds, effectiveCategory, vegFilter, popularOnly, searchQuery, sortOrder]);

  return (
    <div className="flex min-h-dvh flex-col bg-bg-primary pb-28">
      <CinematicQrIntro tableNumber={tableNumber} />

      <MenuHeader
        restaurantName={settings.name}
        isOpen={settings.isOpen}
        tableNumber={tableNumber}
        invalidTableInput={invalidTableInput}
        onSelectTable={handleSelectTable}
        cartItemCount={isCartHydrated ? totalItems : 0}
        onOpenCart={openCart}
      />

      {!settings.isOpen ? (
        <div
          role="status"
          className="border-b border-error/30 bg-error-subtle px-4 py-3 text-center text-xs text-error sm:text-sm"
        >
          <span className="font-semibold">{settings.name}</span> is currently
          closed (Service hours: {settings.openingTime} – {settings.closingTime}
          ). You can still browse the menu and dish details, while ordering is
          paused.
        </div>
      ) : null}

      <MenuHeroSection
        restaurantName={settings.name}
        tableNumber={tableNumber}
        isOpen={settings.isOpen}
      />

      <MenuCategoryNav
        categories={visibleCategories}
        activeCategory={effectiveCategory}
        onSelectCategory={setActiveCategory}
      />

      <MenuSearchFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        vegFilter={vegFilter}
        onVegFilterChange={setVegFilter}
        popularOnly={popularOnly}
        onPopularOnlyChange={setPopularOnly}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
        resultCount={filteredItems.length}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="py-10">
            <EmptyMenuState onClearFilters={handleClearFilters} />
          </div>
        ) : (
          <FoodGrid
            items={filteredItems}
            viewMode={viewMode}
            getItemQuantity={getItemQuantity}
            isOrderingDisabled={isOrderingDisabled}
            onSelectItem={setSelectedItem}
            onAddItem={(item) => {
              if (!isOrderingDisabled) addItem(item, 1);
            }}
            onUpdateQuantity={(id, qty) => {
              if (!isOrderingDisabled) updateQuantity(id, qty);
            }}
            onOpenTablePreview={(item) => setPreviewItem(item)}
          />
        )}
      </main>

      {/* Sticky Bottom Combined Order Bar (Mobile & Desktop) */}
      {isCartHydrated && totalItems > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border-accent/45 bg-bg-primary/95 px-4 py-3 shadow-elevated backdrop-blur-md sm:px-6">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {tableNumber !== null ? (
                  <Badge variant="accent" size="sm">
                    Table {String(tableNumber).padStart(2, "0")}
                  </Badge>
                ) : (
                  <Badge variant="error" size="sm">
                    No Table
                  </Badge>
                )}
                <span className="text-xs font-semibold text-text-primary sm:text-sm">
                  {totalItems} {totalItems === 1 ? "Dish" : "Dishes"}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-text-secondary">
                Total:{" "}
                <span className="font-semibold text-accent-hover">
                  {formatInr(totalInr)}
                </span>{" "}
                <span className="hidden sm:inline">(incl. est. tax)</span>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button variant="secondary" size="sm" onClick={openCart}>
                Review
              </Button>
              <Button
                variant="primary"
                size="md"
                isLoading={isPlacingOrder}
                disabled={isOrderingDisabled || isPlacingOrder}
                onClick={handlePlaceOrder}
              >
                {isOrderingDisabled ? "Closed" : "Place Order"}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <FoodDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={(item, qty) => {
          if (!isOrderingDisabled) addItem(item, qty);
        }}
        isOrderingDisabled={isOrderingDisabled}
        onOpenTablePreview={(item) => {
          setSelectedItem(null);
          setPreviewItem(item);
        }}
      />

      <FoodARExperience
        item={previewItem}
        onClose={() => setPreviewItem(null)}
      />

      <CartDrawer
        tableNumber={tableNumber}
        isOrderingDisabled={isOrderingDisabled}
        isPlacingOrder={isPlacingOrder}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}
