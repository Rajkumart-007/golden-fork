"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Badge,
  Button,
  Card,
  SearchInput,
  Toggle,
} from "@frontend/components/ui";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import { formatInr } from "@frontend/data/menu";
import { AdminConfirmModal } from "@frontend/features/admin/components/AdminConfirmModal";
import { AdminMenuFormModal } from "@frontend/features/admin/components/AdminMenuFormModal";
import { DietaryMark } from "@frontend/features/menu/components/FoodCard";
import { FoodDetailModal } from "@frontend/features/menu/components/FoodDetailModal";
import type { MenuItem, VegFilter } from "@frontend/types/menu";

export function AdminMenuView() {
  const {
    menuItems,
    categories,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleMenuItemAvailability,
  } = useRestaurantDemo();

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [vegFilter, setVegFilter] = useState<VegFilter>("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<
    "all" | "available" | "unavailable"
  >("all");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<MenuItem | null>(null);
  const [previewItem, setPreviewItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) {
        return false;
      }
      if (vegFilter !== "all" && item.dietary !== vegFilter) {
        return false;
      }
      if (availabilityFilter === "available" && !item.isAvailable) {
        return false;
      }
      if (availabilityFilter === "unavailable" && item.isAvailable) {
        return false;
      }
      if (q && !item.name.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [menuItems, searchQuery, categoryFilter, vegFilter, availabilityFilter]);

  const handleSaveDish = (dish: MenuItem) => {
    if (editingItem) {
      updateMenuItem(dish);
    } else {
      addMenuItem(dish);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="text-label-uppercase text-accent">Catalog</p>
          <h1 className="text-display-lg text-text-primary">Menu Management</h1>
          <p className="text-xs text-text-secondary sm:text-sm">
            Add, edit, toggle availability, or preview dishes. Changes persist
            in localStorage for this demo.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => {
            setEditingItem(null);
            setIsFormOpen(true);
          }}
        >
          + Add Dish
        </Button>
      </div>

      {/* Search & Filters */}
      <Card variant="default" padding="md" className="space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery("")}
            placeholder="Search dishes..."
            containerClassName="md:col-span-2"
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="h-11 rounded-md border border-border-default bg-bg-secondary px-3 text-sm text-text-primary focus:border-accent focus:outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-2 gap-2">
            <select
              value={vegFilter}
              onChange={(e) => setVegFilter(e.target.value as VegFilter)}
              aria-label="Filter by dietary type"
              className="h-11 rounded-md border border-border-default bg-bg-secondary px-2.5 text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="all">All Dietary</option>
              <option value="veg">Veg</option>
              <option value="non-veg">Non-Veg</option>
            </select>

            <select
              value={availabilityFilter}
              onChange={(e) =>
                setAvailabilityFilter(
                  e.target.value as "all" | "available" | "unavailable"
                )
              }
              aria-label="Filter by availability"
              className="h-11 rounded-md border border-border-default bg-bg-secondary px-2.5 text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Dishes Table / List */}
      <Card variant="default" padding="none" className="overflow-hidden">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center text-sm text-text-secondary">
            No dishes match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
              <thead className="border-b border-border-subtle bg-bg-secondary/80 text-text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Dish</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Availability</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-elevated/35">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-border-subtle bg-bg-secondary">
                          <Image
                            src={item.image}
                            alt={item.imageAlt}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <DietaryMark type={item.dietary} />
                            <span className="truncate font-medium text-text-primary">
                              {item.name}
                            </span>
                          </div>
                          {item.isPopular ? (
                            <Badge variant="accent" size="sm" className="mt-1">
                              Bestseller
                            </Badge>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize text-text-secondary">
                      {categories.find((c) => c.id === item.category)?.label ??
                        item.category}
                    </td>
                    <td className="px-4 py-3 font-medium text-accent-hover">
                      {formatInr(item.priceInr)}
                    </td>
                    <td className="px-4 py-3">
                      <Toggle
                        checked={item.isAvailable}
                        onChange={() => toggleMenuItemAvailability(item.id)}
                        aria-label={`Toggle availability for ${item.name}`}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setPreviewItem(item)}
                        >
                          Preview
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            setEditingItem(item);
                            setIsFormOpen(true);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => setDeletingItem(item)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <AdminMenuFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveDish}
        categories={categories}
        initialItem={editingItem}
      />

      <AdminConfirmModal
        isOpen={Boolean(deletingItem)}
        onClose={() => setDeletingItem(null)}
        onConfirm={() => {
          if (deletingItem) deleteMenuItem(deletingItem.id);
        }}
        title="Delete Dish"
        description={`Are you sure you want to remove "${deletingItem?.name ?? ""}" from the demo menu?`}
        confirmLabel="Delete Dish"
      />

      <FoodDetailModal
        item={previewItem}
        onClose={() => setPreviewItem(null)}
        onAddToCart={() => {
          // Preview only inside admin portal
        }}
      />
    </div>
  );
}
