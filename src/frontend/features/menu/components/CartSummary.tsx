"use client";

import { Button, Separator } from "@frontend/components/ui";
import { formatInr } from "@frontend/data/menu";

export interface CartSummaryProps {
  subtotalInr: number;
  taxInr: number;
  totalInr: number;
  specialInstructions: string;
  onSpecialInstructionsChange: (value: string) => void;
  onClearCart: () => void;
  onPlaceOrder?: () => void;
  isPlacingOrder?: boolean;
  isOrderingDisabled?: boolean;
  tableNumber: number | null;
}

export function CartSummary({
  subtotalInr,
  taxInr,
  totalInr,
  specialInstructions,
  onSpecialInstructionsChange,
  onClearCart,
  onPlaceOrder,
  isPlacingOrder = false,
  isOrderingDisabled = false,
  tableNumber,
}: CartSummaryProps) {
  return (
    <div className="space-y-4 border-t border-border-subtle pt-4">
      {/* Special Instructions */}
      <div className="space-y-1.5">
        <label
          htmlFor="cart-special-instructions"
          className="text-xs font-medium tracking-wide text-text-secondary"
        >
          Special Instructions (Allergies, Spice Level)
        </label>
        <textarea
          id="cart-special-instructions"
          rows={2}
          value={specialInstructions}
          onChange={(e) => onSpecialInstructionsChange(e.target.value)}
          placeholder="e.g., Less spicy, no nuts, serve starters first..."
          className="w-full resize-none rounded-md border border-border-default bg-bg-secondary px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
        />
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2 rounded-lg border border-border-subtle bg-bg-secondary/70 p-3.5 text-xs">
        <div className="flex items-center justify-between text-text-secondary">
          <span>Item Subtotal</span>
          <span className="font-medium text-text-primary">
            {formatInr(subtotalInr)}
          </span>
        </div>
        <div className="flex items-center justify-between text-text-secondary">
          <span>Demo Tax Estimate (5% GST)</span>
          <span className="font-medium text-text-primary">
            {formatInr(taxInr)}
          </span>
        </div>
        <Separator variant="subtle" className="my-1" />
        <div className="flex items-center justify-between text-sm font-semibold">
          <span className="text-text-primary">Estimated Total</span>
          <span className="font-display text-lg text-accent-hover">
            {formatInr(totalInr)}
          </span>
        </div>
      </div>

      {/* Demo Notice & Actions */}
      <div className="space-y-2.5">
        <div className="rounded-md border border-border-accent/40 bg-accent-subtle px-3 py-2 text-center text-[11px] text-accent-hover">
          DEMO ONLY
          {tableNumber !== null
            ? ` · Table ${String(tableNumber).padStart(2, "0")}`
            : ""}{" "}
          — No real order or payment is processed.
        </div>

        {tableNumber === null ? (
          <p
            role="alert"
            className="rounded-md border border-error/40 bg-error-subtle px-3 py-2 text-center text-xs text-error"
          >
            Select your table (T1–T5) in the header before placing your order.
          </p>
        ) : null}

        {onPlaceOrder ? (
          <Button
            variant="primary"
            size="md"
            fullWidth
            isLoading={isPlacingOrder}
            disabled={isOrderingDisabled || tableNumber === null || isPlacingOrder}
            onClick={onPlaceOrder}
          >
            {isOrderingDisabled
              ? "Restaurant Closed"
              : tableNumber === null
                ? "Select Table to Place Order"
                : `Place Order · ${formatInr(totalInr)}`}
          </Button>
        ) : null}

        <Button
          variant="ghost"
          size="sm"
          fullWidth
          onClick={onClearCart}
        >
          Clear Cart
        </Button>
      </div>
    </div>
  );
}
