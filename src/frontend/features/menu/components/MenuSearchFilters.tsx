"use client";

import { Button, SearchInput, Toggle } from "@frontend/components/ui";
import type { PriceSortOrder, VegFilter } from "@frontend/types/menu";
import { cn } from "@frontend/utils/cn";

export type MenuViewMode = "list" | "grid";

export interface MenuSearchFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  vegFilter: VegFilter;
  onVegFilterChange: (filter: VegFilter) => void;
  popularOnly: boolean;
  onPopularOnlyChange: (value: boolean) => void;
  sortOrder: PriceSortOrder;
  onSortOrderChange: (order: PriceSortOrder) => void;
  viewMode: MenuViewMode;
  onViewModeChange: (mode: MenuViewMode) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  resultCount: number;
}

const DIETARY_OPTIONS: ReadonlyArray<{ id: VegFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "veg", label: "Veg" },
  { id: "non-veg", label: "Non-Veg" },
];

export function MenuSearchFilters({
  searchQuery,
  onSearchChange,
  vegFilter,
  onVegFilterChange,
  popularOnly,
  onPopularOnlyChange,
  sortOrder,
  onSortOrderChange,
  viewMode,
  onViewModeChange,
  hasActiveFilters,
  onClearFilters,
  resultCount,
}: MenuSearchFiltersProps) {
  return (
    <section
      aria-label="Search and filter dishes"
      className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 lg:px-8"
    >
      <div className="space-y-3 rounded-xl border border-border-subtle bg-bg-secondary/80 p-3.5 sm:p-4">
        {/* Search + View Toggle Row */}
        <div className="flex items-center gap-2.5">
          <SearchInput
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onClear={() => onSearchChange("")}
            placeholder="Search dishes, ingredients..."
            aria-label="Search menu dishes"
            containerClassName="flex-1"
          />

          {/* List / Grid View Toggle */}
          <div
            role="group"
            aria-label="Menu layout view"
            className="inline-flex h-11 shrink-0 items-center rounded-md border border-border-default bg-bg-primary p-1"
          >
            <button
              type="button"
              onClick={() => onViewModeChange("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-sm transition-colors",
                viewMode === "list"
                  ? "bg-accent text-text-inverse"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="8" x2="21" y1="6" y2="6" />
                <line x1="8" x2="21" y1="12" y2="12" />
                <line x1="8" x2="21" y1="18" y2="18" />
                <line x1="3" x2="3.01" y1="6" y2="6" />
                <line x1="3" x2="3.01" y1="12" y2="12" />
                <line x1="3" x2="3.01" y1="18" y2="18" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-sm transition-colors",
                viewMode === "grid"
                  ? "bg-accent text-text-inverse"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
              </svg>
            </button>
          </div>
        </div>

        {/* Compact Horizontal Filters */}
        <div className="flex items-center justify-between gap-2.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex shrink-0 items-center gap-2">
            {/* All / Veg / Non-Veg */}
            <div
              role="group"
              aria-label="Dietary filter"
              className="inline-flex rounded-lg border border-border-default bg-bg-primary p-0.5"
            >
              {DIETARY_OPTIONS.map((option) => {
                const isSelected = vegFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onVegFilterChange(option.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                      isSelected
                        ? "bg-surface-elevated text-accent-hover"
                        : "text-text-secondary hover:text-text-primary"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {/* Popular Filter */}
            <div className="rounded-lg border border-border-subtle bg-bg-primary/60 px-2.5 py-1">
              <Toggle
                checked={popularOnly}
                onChange={onPopularOnlyChange}
                label="Popular"
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <select
              value={sortOrder}
              onChange={(e) =>
                onSortOrderChange(e.target.value as PriceSortOrder)
              }
              aria-label="Sort dishes by price"
              className="h-8 rounded-md border border-border-default bg-bg-primary px-2 text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="featured">Chef&apos;s Order</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>

            <span className="text-xs text-text-muted">
              {resultCount} {resultCount === 1 ? "dish" : "dishes"}
            </span>

            {hasActiveFilters ? (
              <Button variant="ghost" size="sm" onClick={onClearFilters}>
                Clear
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
