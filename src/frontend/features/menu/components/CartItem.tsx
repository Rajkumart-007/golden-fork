"use client";

import Image from "next/image";
import { formatInr } from "@frontend/data/menu";
import type { CartItemEntry } from "@frontend/types/menu";
import { DietaryMark } from "./FoodCard";

export interface CartItemProps {
  entry: CartItemEntry;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemove: (itemId: string) => void;
}

export function CartItem({
  entry,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  const { item, quantity } = entry;
  const lineSubtotal = item.priceInr * quantity;

  return (
    <div className="flex gap-3.5 rounded-lg border border-border-subtle bg-bg-secondary/70 p-3">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-border-subtle bg-bg-primary">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="64px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-1.5">
            <div className="pt-0.5">
              <DietaryMark type={item.dietary} />
            </div>
            <h4 className="truncate text-sm font-medium text-text-primary">
              {item.name}
            </h4>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={`Remove ${item.name} from cart`}
            className="shrink-0 text-xs text-text-muted transition-colors hover:text-error"
          >
            Remove
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex h-8 items-center rounded-md border border-border-default bg-bg-primary">
            <button
              type="button"
              aria-label={`Decrease ${item.name} quantity`}
              onClick={() => onUpdateQuantity(item.id, quantity - 1)}
              className="flex h-full w-8 items-center justify-center text-sm text-text-primary transition-colors hover:bg-surface-elevated"
            >
              −
            </button>
            <span className="min-w-7 text-center text-xs font-semibold text-text-primary">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase ${item.name} quantity`}
              onClick={() => onUpdateQuantity(item.id, quantity + 1)}
              className="flex h-full w-8 items-center justify-center text-sm text-text-primary transition-colors hover:bg-surface-elevated"
            >
              +
            </button>
          </div>

          <span className="text-sm font-semibold text-accent-hover">
            {formatInr(lineSubtotal)}
          </span>
        </div>
      </div>
    </div>
  );
}
