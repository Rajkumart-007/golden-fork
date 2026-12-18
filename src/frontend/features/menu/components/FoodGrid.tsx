"use client";

import type { MenuItem } from "@frontend/types/menu";
import { STAGGER_DELAY_S } from "@frontend/utils/animations";
import { FoodCard } from "./FoodCard";
import { FoodRow } from "./FoodRow";
import type { MenuViewMode } from "./MenuSearchFilters";

export interface FoodGridProps {
  items: ReadonlyArray<MenuItem>;
  viewMode?: MenuViewMode;
  getItemQuantity: (itemId: string) => number;
  isOrderingDisabled?: boolean;
  onSelectItem: (item: MenuItem) => void;
  onAddItem: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onOpenTablePreview?: (item: MenuItem) => void;
}

export function FoodGrid({
  items,
  viewMode = "list",
  getItemQuantity,
  isOrderingDisabled = false,
  onSelectItem,
  onAddItem,
  onUpdateQuantity,
  onOpenTablePreview,
}: FoodGridProps) {
  if (viewMode === "list") {
    return (
      <div className="flex flex-col gap-3">
        {items.map((item, index) => (
          <div
            key={item.id}
            style={{
              animationDelay: `${Math.min(index, 6) * STAGGER_DELAY_S.tight}s`,
            }}
            className="animate-fade-up"
          >
            <FoodRow
              item={item}
              quantityInCart={getItemQuantity(item.id)}
              isOrderingDisabled={isOrderingDisabled}
              isPriority={index < 4}
              onSelect={onSelectItem}
              onAdd={onAddItem}
              onUpdateQuantity={onUpdateQuantity}
              onOpenTablePreview={onOpenTablePreview}
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {items.map((item, index) => (
        <div
          key={item.id}
          style={{
            animationDelay: `${Math.min(index, 6) * STAGGER_DELAY_S.tight}s`,
          }}
          className="animate-fade-up flex flex-col"
        >
          <FoodCard
            item={item}
            quantityInCart={getItemQuantity(item.id)}
            isOrderingDisabled={isOrderingDisabled}
            isPriority={index < 3}
            onSelect={onSelectItem}
            onAdd={onAddItem}
            onUpdateQuantity={onUpdateQuantity}
            onOpenTablePreview={onOpenTablePreview}
          />
        </div>
      ))}
    </div>
  );
}
