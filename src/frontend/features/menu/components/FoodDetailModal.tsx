"use client";

import { useState } from "react";
import Image from "next/image";
import { Badge, Button, Modal, Separator } from "@frontend/components/ui";
import { formatInr } from "@frontend/data/menu";
import type { MenuItem } from "@frontend/types/menu";
import { DietaryMark } from "./FoodCard";

export interface FoodDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
  onOpenTablePreview?: (item: MenuItem) => void;
  isOrderingDisabled?: boolean;
}

function FoodDetailContent({
  item,
  onClose,
  onAddToCart,
  onOpenTablePreview,
  isOrderingDisabled = false,
}: {
  item: MenuItem;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
  onOpenTablePreview?: (item: MenuItem) => void;
  isOrderingDisabled?: boolean;
}) {
  const [quantity, setQuantity] = useState(1);
  const canOrder = item.isAvailable && !isOrderingDisabled;

  const handleAdd = () => {
    if (!canOrder) return;
    onAddToCart(item, quantity);
    onClose();
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      {/* Stationary Food Image */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg border border-border-subtle bg-bg-secondary">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, 600px"
          className="object-cover"
        />
        {!item.isAvailable ? (
          <div className="absolute inset-0 flex items-center justify-center bg-bg-primary/65 backdrop-blur-xs">
            <Badge variant="error" size="md">
              Currently Unavailable
            </Badge>
          </div>
        ) : null}
      </div>

      {/* Scrollable Content Below Image */}
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain pr-1 pb-1">

      {/* Header Metadata & Price */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <DietaryMark type={item.dietary} />
          <span className="text-xs font-medium text-text-secondary">
            {item.dietary === "veg" ? "Vegetarian" : "Non-Vegetarian"}
          </span>
          {item.isPopular ? (
            <Badge variant="accent" size="sm">
              Bestseller
            </Badge>
          ) : null}
          <Badge variant="outline" size="sm">
            {item.prepTime}
          </Badge>
        </div>

        <span className="font-display text-2xl font-semibold text-accent-hover">
          {formatInr(item.priceInr)}
        </span>
      </div>

      {/* Full Description */}
      <p className="text-sm leading-relaxed text-text-secondary">
        {item.fullDescription}
      </p>

      {/* Ingredients & Allergens */}
      <div className="space-y-3 rounded-lg border border-border-subtle bg-bg-secondary/70 p-4">
        <div>
          <p className="text-label-uppercase text-accent">Key Ingredients</p>
          <p className="mt-1 text-xs leading-relaxed text-text-secondary">
            {item.ingredients.join(" · ")}
          </p>
        </div>

        <Separator variant="subtle" />

        <div>
          <p className="text-label-uppercase text-accent">Allergen Notice</p>
          <p className="mt-1 text-xs text-text-secondary">
            {item.allergens.length > 0
              ? `Contains: ${item.allergens.join(", ")}`
              : "No major common allergens listed."}
          </p>
        </div>
      </div>

      {/* Nutrition Facts (Illustrative Demo Estimates) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-label-uppercase text-accent">Nutrition Profile</p>
          <span className="text-[11px] text-text-muted">
            Illustrative demo estimates
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <div className="rounded-md border border-border-subtle bg-bg-secondary p-2.5 text-center">
            <p className="text-sm font-semibold text-text-primary">
              {item.nutrition.calories}
            </p>
            <p className="text-[11px] text-text-muted">kcal</p>
          </div>
          <div className="rounded-md border border-border-subtle bg-bg-secondary p-2.5 text-center">
            <p className="text-sm font-semibold text-text-primary">
              {item.nutrition.proteinG}g
            </p>
            <p className="text-[11px] text-text-muted">Protein</p>
          </div>
          <div className="rounded-md border border-border-subtle bg-bg-secondary p-2.5 text-center">
            <p className="text-sm font-semibold text-text-primary">
              {item.nutrition.carbsG}g
            </p>
            <p className="text-[11px] text-text-muted">Carbs</p>
          </div>
          <div className="rounded-md border border-border-subtle bg-bg-secondary p-2.5 text-center">
            <p className="text-sm font-semibold text-text-primary">
              {item.nutrition.fatG}g
            </p>
            <p className="text-[11px] text-text-muted">Fat</p>
          </div>
        </div>
      </div>

      <Separator variant="subtle" />

      {/* Quantity Selector & Add to Order */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex h-12 items-center self-start rounded-md border border-border-default bg-bg-secondary">
          <button
            type="button"
            disabled={!canOrder || quantity <= 1}
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-full w-12 items-center justify-center text-base font-semibold text-text-primary transition-colors hover:bg-surface-elevated disabled:opacity-35"
          >
            −
          </button>
          <span className="min-w-10 text-center text-sm font-semibold text-text-primary">
            {quantity}
          </span>
          <button
            type="button"
            disabled={!canOrder}
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-full w-12 items-center justify-center text-base font-semibold text-text-primary transition-colors hover:bg-surface-elevated disabled:opacity-35"
          >
            +
          </button>
        </div>

        <Button
          variant="primary"
          size="lg"
          disabled={!canOrder}
          onClick={handleAdd}
          className="min-h-[54px] w-full px-6 text-base font-semibold sm:w-auto sm:min-w-[240px]"
        >
          {!item.isAvailable
            ? "Currently Unavailable"
            : isOrderingDisabled
              ? "Restaurant Closed"
              : `Add to Order · ${formatInr(item.priceInr * quantity)}`}
        </Button>
      </div>

      {/* View on Your Table (AR/3D Preview — only when a valid GLB asset exists) */}
      {onOpenTablePreview && item.models?.glb ? (
        <Button
          variant="secondary"
          size="md"
          fullWidth
          onClick={() => onOpenTablePreview(item)}
          leftIcon={
            <svg
              className="h-4 w-4 text-accent"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
              <path d="M12 12l8-4.5" />
              <path d="M12 12v9" />
              <path d="M12 12L4 7.5" />
            </svg>
          }
        >
          View on Your Table
        </Button>
      ) : item.isArFeatured ? (
        <div className="rounded-lg border border-border-subtle bg-bg-secondary/70 px-3.5 py-2.5 text-center text-xs text-text-muted">
          <span className="font-medium text-accent">3D / AR Signature Dish</span>{" "}
          — 3D model asset pending in{" "}
          <code className="text-text-secondary">public/models/</code>.
        </div>
      ) : null}
      </div>
    </div>
  );
}

export function FoodDetailModal({
  item,
  onClose,
  onAddToCart,
  onOpenTablePreview,
  isOrderingDisabled = false,
}: FoodDetailModalProps) {
  return (
    <Modal
      isOpen={Boolean(item)}
      onClose={onClose}
      title={item?.name}
      size="lg"
      className="flex max-h-[calc(100dvh-2rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] flex-col overflow-hidden sm:max-h-[88dvh]"
    >
      {item ? (
        <FoodDetailContent
          key={item.id}
          item={item}
          onClose={onClose}
          onAddToCart={onAddToCart}
          onOpenTablePreview={onOpenTablePreview}
          isOrderingDisabled={isOrderingDisabled}
        />
      ) : null}
    </Modal>
  );
}
