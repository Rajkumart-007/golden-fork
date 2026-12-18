"use client";

import { Button, Drawer } from "@frontend/components/ui";
import { useCart } from "@frontend/context/CartContext";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";

export interface CartDrawerProps {
  tableNumber: number | null;
  isOrderingDisabled?: boolean;
  isPlacingOrder?: boolean;
  onPlaceOrder?: () => void;
}

export function CartDrawer({
  tableNumber,
  isOrderingDisabled = false,
  isPlacingOrder = false,
  onPlaceOrder,
}: CartDrawerProps) {
  const {
    items,
    specialInstructions,
    totalItems,
    subtotalInr,
    taxInr,
    totalInr,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    setSpecialInstructions,
  } = useCart();

  return (
    <Drawer
      isOpen={isCartOpen}
      onClose={closeCart}
      side="right"
      title={`Order Summary (${totalItems})`}
      description={
        tableNumber !== null
          ? `Table ${String(tableNumber).padStart(2, "0")} · Combined Table Order`
          : "Select a table (T1–T5) to submit"
      }
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center space-y-4 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border-accent bg-accent-subtle text-accent">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <div className="space-y-1">
            <p className="font-display text-2xl font-semibold text-text-primary">
              Your Cart is Empty
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-text-secondary">
              Explore our curated courses and add dishes to preview your table
              selection.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={closeCart}>
            Browse Menu
          </Button>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="space-y-3 overflow-y-auto pr-1">
            {items.map((entry) => (
              <CartItem
                key={entry.item.id}
                entry={entry}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>

          <CartSummary
            subtotalInr={subtotalInr}
            taxInr={taxInr}
            totalInr={totalInr}
            specialInstructions={specialInstructions}
            onSpecialInstructionsChange={setSpecialInstructions}
            onClearCart={clearCart}
            onPlaceOrder={onPlaceOrder}
            isPlacingOrder={isPlacingOrder}
            isOrderingDisabled={isOrderingDisabled}
            tableNumber={tableNumber}
          />
        </div>
      )}
    </Drawer>
  );
}
