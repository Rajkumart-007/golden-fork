"use client";

import Image from "next/image";
import { Badge, Button, Card } from "@frontend/components/ui";
import { formatInr } from "@frontend/data/menu";
import type { DietaryType, MenuItem } from "@frontend/types/menu";
import { cn } from "@frontend/utils/cn";

export interface FoodCardProps {
  item: MenuItem;
  quantityInCart: number;
  isOrderingDisabled?: boolean;
  isPriority?: boolean;
  onSelect: (item: MenuItem) => void;
  onAdd: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onOpenTablePreview?: (item: MenuItem) => void;
}

export function DietaryMark({ type }: { type: DietaryType }) {
  const isVeg = type === "veg";
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      aria-label={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      className={cn(
        "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border",
        isVeg ? "border-success" : "border-error"
      )}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          isVeg ? "bg-success" : "bg-error"
        )}
      />
    </span>
  );
}

export function FoodCard({
  item,
  quantityInCart,
  isOrderingDisabled = false,
  isPriority = false,
  onSelect,
  onAdd,
  onUpdateQuantity,
  onOpenTablePreview,
}: FoodCardProps) {
  return (
    <Card
      variant="default"
      padding="none"
      className={cn(
        "group flex h-full flex-col overflow-hidden transition-all duration-300",
        item.isAvailable
          ? "hover:-translate-y-0.5 hover:border-border-accent hover:shadow-elevated"
          : "opacity-75"
      )}
    >
      {/* Dish Image */}
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`View details for ${item.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-bg-primary text-left focus-visible:outline-none"
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          loading={isPriority ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className={cn(
            "object-cover transition-transform duration-500 ease-out",
            item.isAvailable ? "group-hover:scale-105" : "grayscale-[45%]"
          )}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-surface-card via-transparent to-transparent opacity-80"
        />

        {/* Top Badges */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {item.isPopular ? (
              <Badge variant="accent" size="sm">
                Bestseller
              </Badge>
            ) : null}
            {item.isArFeatured ? (
              <Badge
                variant="outline"
                size="sm"
                className="border-border-accent/60 bg-bg-primary/75 text-accent backdrop-blur-xs"
              >
                3D / AR
              </Badge>
            ) : null}
          </div>

          {!item.isAvailable ? (
            <Badge variant="error" size="sm">
              Unavailable
            </Badge>
          ) : (
            <Badge variant="outline" size="sm" className="bg-bg-primary/70 backdrop-blur-xs">
              {item.prepTime}
            </Badge>
          )}
        </div>
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-start gap-2">
              <div className="pt-1">
                <DietaryMark type={item.dietary} />
              </div>
              <button
                type="button"
                onClick={() => onSelect(item)}
                className="text-left focus-visible:outline-none"
              >
                <h3 className="font-display text-lg font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent-hover sm:text-xl">
                  {item.name}
                </h3>
              </button>
            </div>
          </div>

          <p className="line-clamp-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
            {item.description}
          </p>
        </div>

        {/* Price & Action */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-subtle pt-3.5">
          <div className="min-w-0">
            <p className="font-display text-xl font-semibold text-accent-hover">
              {formatInr(item.priceInr)}
            </p>
            <div className="flex items-center gap-2">
              <p className="text-[11px] text-text-muted">
                {item.isAvailable ? "Available" : "Currently Unavailable"}
              </p>
              {onOpenTablePreview && item.models?.glb ? (
                <button
                  type="button"
                  onClick={() => onOpenTablePreview(item)}
                  className="text-[11px] font-medium text-accent underline underline-offset-2 transition-colors hover:text-accent-hover"
                >
                  View on Your Table
                </button>
              ) : null}
            </div>
          </div>

          {!item.isAvailable ? (
            <Button variant="secondary" size="sm" disabled>
              Unavailable
            </Button>
          ) : isOrderingDisabled ? (
            <Button variant="secondary" size="sm" disabled>
              Closed
            </Button>
          ) : quantityInCart > 0 ? (
            <div className="inline-flex h-9 items-center rounded-md border border-border-accent bg-accent-subtle">
              <button
                type="button"
                aria-label={`Decrease ${item.name} quantity`}
                onClick={() => onUpdateQuantity(item.id, quantityInCart - 1)}
                className="flex h-full w-9 items-center justify-center text-sm font-semibold text-accent-hover transition-colors hover:bg-accent hover:text-text-inverse"
              >
                −
              </button>
              <span className="min-w-7 text-center text-xs font-semibold text-text-primary">
                {quantityInCart}
              </span>
              <button
                type="button"
                aria-label={`Increase ${item.name} quantity`}
                onClick={() => onUpdateQuantity(item.id, quantityInCart + 1)}
                className="flex h-full w-9 items-center justify-center text-sm font-semibold text-accent-hover transition-colors hover:bg-accent hover:text-text-inverse"
              >
                +
              </button>
            </div>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onAdd(item)}
              aria-label={`Add ${item.name} to cart`}
            >
              Add +
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
