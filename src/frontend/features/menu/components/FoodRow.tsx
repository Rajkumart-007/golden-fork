"use client";

import Image from "next/image";
import { Badge, Button } from "@frontend/components/ui";
import { formatInr } from "@frontend/data/menu";
import type { MenuItem } from "@frontend/types/menu";
import { cn } from "@frontend/utils/cn";
import { DietaryMark } from "./FoodCard";

export interface FoodRowProps {
  item: MenuItem;
  quantityInCart: number;
  isOrderingDisabled?: boolean;
  isPriority?: boolean;
  onSelect: (item: MenuItem) => void;
  onAdd: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onOpenTablePreview?: (item: MenuItem) => void;
}

export function FoodRow({
  item,
  quantityInCart,
  isOrderingDisabled = false,
  isPriority = false,
  onSelect,
  onAdd,
  onUpdateQuantity,
  onOpenTablePreview,
}: FoodRowProps) {
  return (
    <article
      className={cn(
        "group relative flex gap-3.5 rounded-xl border border-border-subtle bg-surface-card p-3 transition-all duration-200 sm:gap-4 sm:p-4",
        item.isAvailable
          ? "hover:border-border-accent/70 hover:bg-surface-elevated/60"
          : "opacity-75"
      )}
    >
      {/* LEFT: Thumbnail Image */}
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`View details for ${item.name}`}
        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-border-subtle bg-bg-primary focus-visible:outline-none sm:h-28 sm:w-28"
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          loading={isPriority ? "eager" : "lazy"}
          sizes="(max-width: 640px) 96px, 112px"
          className={cn(
            "object-cover transition-transform duration-300 group-hover:scale-105",
            !item.isAvailable && "grayscale-[45%]"
          )}
        />
        {item.isPopular && item.isAvailable ? (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-bg-primary/85 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-accent-hover backdrop-blur-xs">
            Popular
          </span>
        ) : null}
      </button>

      {/* RIGHT: Content & Actions */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="text-left focus-visible:outline-none"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1.5">
              <DietaryMark type={item.dietary} />
              <h3 className="truncate font-display text-lg font-semibold leading-snug text-text-primary transition-colors group-hover:text-accent-hover sm:text-xl">
                {item.name}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {item.isArFeatured ? (
                <Badge variant="outline" size="sm" className="border-border-accent/60 text-accent">
                  3D / AR
                </Badge>
              ) : null}
              {!item.isAvailable ? (
                <Badge variant="error" size="sm">
                  Unavailable
                </Badge>
              ) : null}
            </div>
          </div>

          <p className="mt-0.5 text-[11px] text-text-muted">
            {item.nutrition.calories} kcal · {item.prepTime}
          </p>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-secondary">
            {item.description}
          </p>
        </button>

        {/* Bottom Price & Add Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-lg font-semibold text-accent-hover sm:text-xl">
              {formatInr(item.priceInr)}
            </span>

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
              aria-label={`Add ${item.name} to order`}
            >
              Add +
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
