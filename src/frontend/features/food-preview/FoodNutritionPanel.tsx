"use client";

import { Badge, Separator } from "@frontend/components/ui";
import { formatInr } from "@frontend/data/menu";
import { DietaryMark } from "@frontend/features/menu/components/FoodCard";
import type { MenuItem } from "@frontend/types/menu";

export interface FoodNutritionPanelProps {
  item: MenuItem;
}

export function FoodNutritionPanel({ item }: FoodNutritionPanelProps) {
  return (
    <aside
      aria-label="Dish nutrition and ingredients"
      className="flex flex-col gap-4 rounded-xl border border-border-subtle bg-surface-card p-4 sm:p-5"
    >
      {/* Dish Name & Price */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <DietaryMark type={item.dietary} />
            <span className="text-xs font-medium text-text-secondary">
              {item.dietary === "veg" ? "Vegetarian" : "Non-Vegetarian"}
            </span>
          </div>
          <span className="font-display text-2xl font-semibold text-accent-hover">
            {formatInr(item.priceInr)}
          </span>
        </div>

        <h3 className="font-display text-2xl font-semibold leading-snug text-text-primary">
          {item.name}
        </h3>

        <div className="flex flex-wrap gap-1.5">
          {item.isPopular ? (
            <Badge variant="accent" size="sm">
              Bestseller
            </Badge>
          ) : null}
          <Badge variant="outline" size="sm">
            {item.prepTime}
          </Badge>
        </div>
      </div>

      <Separator variant="subtle" />

      {/* Nutrition Metrics */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-label-uppercase text-accent">Nutrition</p>
          <span className="text-[11px] text-text-muted">
            Illustrative demo estimates
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <div className="rounded-md border border-border-subtle bg-bg-secondary p-2 text-center">
            <p className="text-sm font-semibold text-text-primary">
              {item.nutrition.calories}
            </p>
            <p className="text-[11px] text-text-muted">kcal</p>
          </div>
          <div className="rounded-md border border-border-subtle bg-bg-secondary p-2 text-center">
            <p className="text-sm font-semibold text-text-primary">
              {item.nutrition.proteinG}g
            </p>
            <p className="text-[11px] text-text-muted">Protein</p>
          </div>
          <div className="rounded-md border border-border-subtle bg-bg-secondary p-2 text-center">
            <p className="text-sm font-semibold text-text-primary">
              {item.nutrition.carbsG}g
            </p>
            <p className="text-[11px] text-text-muted">Carbs</p>
          </div>
          <div className="rounded-md border border-border-subtle bg-bg-secondary p-2 text-center">
            <p className="text-sm font-semibold text-text-primary">
              {item.nutrition.fatG}g
            </p>
            <p className="text-[11px] text-text-muted">Fat</p>
          </div>
        </div>
      </div>

      <Separator variant="subtle" />

      {/* Ingredients */}
      <div className="space-y-1.5">
        <p className="text-label-uppercase text-accent">Ingredients</p>
        <p className="text-xs leading-relaxed text-text-secondary">
          {item.ingredients.join(" · ")}
        </p>
      </div>

      {/* Allergens */}
      <div className="space-y-1.5">
        <p className="text-label-uppercase text-accent">Allergens</p>
        <p className="text-xs text-text-secondary">
          {item.allergens.length > 0
            ? `Contains: ${item.allergens.join(", ")}`
            : "No major common allergens listed."}
        </p>
      </div>
    </aside>
  );
}
