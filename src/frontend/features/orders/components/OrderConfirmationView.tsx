"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Badge,
  Button,
  Card,
  Separator,
  Skeleton,
} from "@frontend/components/ui";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import { formatInr } from "@frontend/data/menu";

export function OrderConfirmationView() {
  const { orderId } = useParams<{ orderId: string }>();
  const { isHydrated, orders, settings } = useRestaurantDemo();

  const order = orders.find((o) => o.id === orderId);

  if (!isHydrated) {
    return (
      <div className="mx-auto w-full max-w-lg space-y-4 px-4 py-16">
        <Skeleton className="h-14 w-14 rounded-full mx-auto" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (!order) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center bg-bg-primary px-4 py-16">
        <Card
          variant="elevated"
          padding="lg"
          className="w-full max-w-md space-y-4 text-center"
        >
          <Badge variant="error" size="sm">
            Order Not Found
          </Badge>
          <h1 className="font-display text-2xl font-semibold text-text-primary">
            Demo Order Unavailable
          </h1>
          <p className="text-sm text-text-secondary">
            We could not find demo order{" "}
            <code className="text-text-primary">{orderId}</code> in this
            browser session.
          </p>
          <Link href="/menu">
            <Button variant="primary" size="md">
              Return to Menu
            </Button>
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-bg-primary px-4 py-12 sm:py-16">
      <div className="w-full max-w-lg space-y-6">
        {/* Success Header with Subtle Check Animation */}
        <div className="animate-fade-up space-y-3 text-center">
          <div className="animate-pop-in mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-success/50 bg-success-subtle text-success shadow-md">
            <svg
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <div className="flex justify-center">
            <Badge variant="accent" size="sm">
              DEMO ORDER CONFIRMED
            </Badge>
          </div>
          <h1 className="text-display-lg text-text-primary">
            Thank You{order.customerName ? `, ${order.customerName}` : ""}
          </h1>
          <p className="text-xs text-text-secondary sm:text-sm">
            {settings.name} ·{" "}
            <span className="font-semibold text-accent-hover">
              TABLE {String(order.tableNumber).padStart(2, "0")}
            </span>
          </p>
        </div>

        {/* Order Card */}
        <Card variant="elevated" padding="lg" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-label-uppercase text-text-muted">
                Demo Order ID
              </p>
              <p className="font-display text-2xl font-semibold text-text-primary">
                {order.id}
              </p>
            </div>
            <Badge variant="accent" size="md">
              {order.status}
            </Badge>
          </div>

          <div className="rounded-lg border border-border-accent/40 bg-accent-subtle px-3.5 py-2.5 text-xs text-accent-hover">
            Estimated preparation time: <strong>18–22 mins</strong>{" "}
            (illustrative demo estimate · no real order submitted)
          </div>

          <div className="space-y-2 rounded-lg border border-border-subtle bg-bg-secondary/70 p-4">
            <p className="text-label-uppercase text-accent">Ordered Items</p>
            <div className="space-y-1.5 text-xs sm:text-sm">
              {order.items.map((item) => (
                <div
                  key={item.itemId}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-text-primary">
                    {item.quantity} × {item.name}
                  </span>
                  <span className="font-medium text-text-secondary">
                    {formatInr(item.unitPriceInr * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <Separator variant="subtle" className="my-2" />

            <div className="flex items-center justify-between text-sm font-semibold">
              <span className="text-text-primary">Total</span>
              <span className="font-display text-xl text-accent-hover">
                {formatInr(order.totalInr)}
              </span>
            </div>
          </div>

          {order.notes ? (
            <div className="rounded-md border border-border-subtle bg-bg-secondary/50 p-3 text-xs text-text-secondary">
              <span className="font-medium text-accent">
                Special Instructions:{" "}
              </span>
              {order.notes}
            </div>
          ) : null}

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Link href={`/track/${order.id}`} className="flex-1">
              <Button variant="primary" size="lg" fullWidth>
                Track Your Order
              </Button>
            </Link>
            <Link
              href={`/menu?table=${order.tableNumber}`}
              className="flex-1"
            >
              <Button variant="secondary" size="lg" fullWidth>
                Back to Menu
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </main>
  );
}
