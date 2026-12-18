"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Badge, Button, Input, Modal, Separator } from "@frontend/components/ui";
import { useCart } from "@frontend/context/CartContext";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import { DEMO_TABLES, formatInr } from "@frontend/data/menu";

export interface DemoCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  tableNumber: number | null;
}

export function DemoCheckoutModal({
  isOpen,
  onClose,
  tableNumber,
}: DemoCheckoutModalProps) {
  const router = useRouter();
  const {
    items,
    subtotalInr,
    taxInr,
    totalInr,
    specialInstructions,
    setSpecialInstructions,
    clearCart,
  } = useCart();
  const { createDemoOrder, settings } = useRestaurantDemo();

  const [selectedTable, setSelectedTable] = useState<number>(tableNumber ?? 1);
  const [customerName, setCustomerName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const effectiveTable = tableNumber ?? selectedTable;
  const canConfirm = settings.isOpen && items.length > 0 && !isSubmitting;

  const handleConfirm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canConfirm) return;

    setIsSubmitting(true);

    const order = createDemoOrder({
      tableNumber: effectiveTable,
      customerName,
      items: items.map((entry) => ({
        itemId: entry.item.id,
        name: entry.item.name,
        quantity: entry.quantity,
        unitPriceInr: entry.item.priceInr,
      })),
      subtotalInr,
      taxInr,
      totalInr,
      notes: specialInstructions,
    });

    clearCart();
    onClose();
    router.push(`/order-confirmation/${order.id}`);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Demo Checkout"
      description="Review your table selection before confirming."
      size="md"
    >
      <form
        onSubmit={handleConfirm}
        className="max-h-[75dvh] space-y-4 overflow-y-auto pr-1"
      >
        {/* Demo Warning Banner */}
        <div
          role="note"
          className="rounded-lg border border-border-accent/50 bg-accent-subtle px-3.5 py-2.5 text-center text-xs font-semibold tracking-wide text-accent-hover"
        >
          DEMO ONLY – No real order will be submitted.
        </div>

        {/* Table Number */}
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border-subtle bg-bg-secondary/70 px-3.5 py-2.5">
          <span className="text-xs font-medium text-text-secondary">
            Dining Table
          </span>
          {tableNumber !== null ? (
            <Badge variant="accent" size="sm">
              Table {String(tableNumber).padStart(2, "0")}
            </Badge>
          ) : (
            <select
              value={selectedTable}
              onChange={(e) => setSelectedTable(Number(e.target.value))}
              aria-label="Select demo table"
              className="h-8 rounded-md border border-border-default bg-bg-primary px-2.5 text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              {DEMO_TABLES.map((num) => (
                <option key={num} value={num}>
                  Table {String(num).padStart(2, "0")}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Optional Customer Name */}
        <Input
          label="Guest Name (Optional)"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="e.g., Aarav"
        />

        {/* Ordered Items */}
        <div className="space-y-2 rounded-lg border border-border-subtle bg-bg-secondary/70 p-3.5">
          <p className="text-label-uppercase text-accent">Ordered Items</p>
          <div className="space-y-1.5 text-xs sm:text-sm">
            {items.map((entry) => (
              <div
                key={entry.item.id}
                className="flex items-center justify-between gap-3"
              >
                <span className="text-text-primary">
                  {entry.quantity} × {entry.item.name}
                </span>
                <span className="shrink-0 font-medium text-text-secondary">
                  {formatInr(entry.item.priceInr * entry.quantity)}
                </span>
              </div>
            ))}
          </div>

          <Separator variant="subtle" className="my-2" />

          <div className="space-y-1 text-xs">
            <div className="flex justify-between text-text-secondary">
              <span>Item Subtotal</span>
              <span>{formatInr(subtotalInr)}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Illustrative Tax (5% GST)</span>
              <span>{formatInr(taxInr)}</span>
            </div>
            <div className="flex justify-between pt-1 text-sm font-semibold text-text-primary">
              <span>Total Amount</span>
              <span className="font-display text-xl text-accent-hover">
                {formatInr(totalInr)}
              </span>
            </div>
          </div>
        </div>

        {/* Special Instructions */}
        <div className="space-y-1.5">
          <label
            htmlFor="checkout-special-instructions"
            className="text-xs font-medium tracking-wide text-text-secondary"
          >
            Special Instructions
          </label>
          <textarea
            id="checkout-special-instructions"
            rows={2}
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="Allergies, spice preference, or course timing..."
            className="w-full resize-none rounded-md border border-border-default bg-bg-secondary px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
        </div>

        {!settings.isOpen ? (
          <p role="alert" className="text-xs text-error">
            The restaurant is currently closed for service.
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Back to Cart
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSubmitting}
            disabled={!canConfirm}
          >
            Confirm Demo Order
          </Button>
        </div>
      </form>
    </Modal>
  );
}
