"use client";

import Link from "next/link";
import { Badge } from "@frontend/components/ui";
import { DEMO_TABLES } from "@frontend/data/menu";
import { RESTAURANT_INFO } from "@frontend/data/restaurant";
import { cn } from "@frontend/utils/cn";

export interface MenuHeaderProps {
  restaurantName?: string;
  isOpen?: boolean;
  tableNumber: number | null;
  invalidTableInput?: string | null;
  onSelectTable: (table: number) => void;
  cartItemCount: number;
  onOpenCart: () => void;
}

export function MenuHeader({
  restaurantName = RESTAURANT_INFO.name,
  isOpen = true,
  tableNumber,
  invalidTableInput = null,
  onSelectTable,
  cartItemCount,
  onOpenCart,
}: MenuHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Top Row: Brand + Actions */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/"
              className="group flex min-w-0 items-center gap-2.5 focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-accent bg-accent-subtle text-accent transition-colors group-hover:bg-accent group-hover:text-text-inverse"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2v20" />
                  <path d="M8 2v6a4 4 0 0 0 8 0V2" />
                </svg>
              </span>
              <div className="min-w-0">
                <span className="block truncate font-display text-lg font-semibold tracking-wider text-text-primary sm:text-xl">
                  {restaurantName}
                </span>
              </div>
            </Link>

            <Badge variant={isOpen ? "success" : "error"} size="sm" className="shrink-0">
              <span
                aria-hidden="true"
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isOpen ? "bg-success" : "bg-error"
                )}
              />
              {isOpen ? "Open" : "Closed"}
            </Badge>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart, ${cartItemCount} items`}
              className={cn(
                "relative inline-flex h-11 items-center gap-2 rounded-full border px-3.5 text-xs font-semibold tracking-wide transition-colors",
                cartItemCount > 0
                  ? "border-accent bg-accent text-text-inverse hover:bg-accent-hover"
                  : "border-border-default bg-surface-card text-text-primary hover:border-border-strong"
              )}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>Order</span>
              <span
                className={cn(
                  "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold",
                  cartItemCount > 0
                    ? "bg-text-inverse text-accent-hover"
                    : "bg-surface-elevated text-text-secondary"
                )}
              >
                {cartItemCount}
              </span>
            </button>

            <Link
              href="/admin/login"
              aria-label="Admin Portal"
              title="Admin Portal"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-card text-text-secondary transition-colors hover:border-border-accent hover:text-accent-hover"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="16" r="1" />
                <rect x="3" y="10" width="18" height="12" rx="2" />
                <path d="M7 10V7a5 5 0 0 1 10 0v3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Table-Aware Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border-subtle bg-bg-secondary/90 px-3 py-2">
          {tableNumber !== null ? (
            <div className="flex items-center gap-2.5">
              <span className="text-label-uppercase text-accent">
                Table {String(tableNumber).padStart(2, "0")}
              </span>
              <span className="text-xs text-text-muted">
                · QR Dining Session
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-accent-hover">
                {invalidTableInput ? "Table Unavailable:" : "Demo Table:"}
              </span>
              <span className="text-xs text-text-secondary">
                {invalidTableInput
                  ? `Table "${invalidTableInput}" not found — select a demo table`
                  : "Select a table to preview QR dining"}
              </span>
            </div>
          )}

          <div
            role="group"
            aria-label="Demo table selector"
            className="flex items-center gap-1"
          >
            {DEMO_TABLES.map((num) => {
              const isSelected = tableNumber === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => onSelectTable(num)}
                  aria-pressed={isSelected}
                  className={cn(
                    "h-7 min-w-7 rounded-md px-2 text-xs font-medium transition-colors",
                    isSelected
                      ? "bg-accent text-text-inverse"
                      : "bg-surface-card text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
                  )}
                >
                  T{num}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
