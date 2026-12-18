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
import type { DemoOrderStatus } from "@frontend/types/admin";
import { cn } from "@frontend/utils/cn";

const TRACKING_STEPS: ReadonlyArray<{
  readonly status: Exclude<DemoOrderStatus, "Cancelled">;
  readonly label: string;
  readonly description: string;
}> = [
  {
    status: "Pending",
    label: "Order Received",
    description: "Your demo order is queued for the kitchen.",
  },
  {
    status: "Preparing",
    label: "Preparing",
    description: "Our chefs are preparing your courses.",
  },
  {
    status: "Ready",
    label: "Ready",
    description: "Plated and ready for table service.",
  },
  {
    status: "Served",
    label: "Served",
    description: "Delivered to your table. Enjoy your evening.",
  },
];

export function OrderTrackingView() {
  const { orderId } = useParams<{ orderId: string }>();
  const { isHydrated, orders, settings } = useRestaurantDemo();

  const order = orders.find((o) => o.id === orderId);

  if (!isHydrated) {
    return (
      <div className="mx-auto w-full max-w-lg space-y-4 px-4 py-16">
        <Skeleton className="h-10 w-48 mx-auto" />
        <Skeleton className="h-72 w-full rounded-xl" />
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
            Invalid Order ID
          </Badge>
          <h1 className="font-display text-2xl font-semibold text-text-primary">
            Order Not Found
          </h1>
          <p className="text-sm text-text-secondary">
            Demo order <code className="text-text-primary">{orderId}</code>{" "}
            could not be found in this session.
          </p>
          <Link href="/menu">
            <Button variant="primary" size="md">
              Browse Menu
            </Button>
          </Link>
        </Card>
      </main>
    );
  }

  const isCancelled = order.status === "Cancelled";
  const activeStepIndex = TRACKING_STEPS.findIndex(
    (step) => step.status === order.status
  );

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-bg-primary px-4 py-12 sm:py-16">
      <div className="w-full max-w-lg space-y-6">
        <div className="space-y-2 text-center">
          <div className="flex justify-center">
            <Badge variant="outline" size="sm">
              DEMO TRACKER · LIVE LOCAL SYNC
            </Badge>
          </div>
          <h1 className="text-display-lg text-text-primary">
            Order {order.id}
          </h1>
          <p className="text-xs text-text-secondary sm:text-sm">
            {settings.name} ·{" "}
            <span className="font-semibold text-accent-hover">
              TABLE {String(order.tableNumber).padStart(2, "0")}
            </span>{" "}
            · Placed {order.orderTime}
          </p>
        </div>

        <Card variant="elevated" padding="lg" className="space-y-6">
          {isCancelled ? (
            <div
              role="alert"
              className="rounded-lg border border-error/40 bg-error-subtle p-4 text-center"
            >
              <Badge variant="error" size="sm">
                Cancelled
              </Badge>
              <p className="mt-2 text-sm text-text-primary">
                This demo order was marked as Cancelled in the admin console.
              </p>
            </div>
          ) : (
            <ol className="space-y-4" aria-label="Order progress">
              {TRACKING_STEPS.map((step, index) => {
                const isCompleted = index < activeStepIndex;
                const isCurrent = index === activeStepIndex;
                const isDone = isCompleted || isCurrent;

                return (
                  <li key={step.status} className="flex items-start gap-3.5">
                    <div
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                        isCurrent
                          ? "border-accent bg-accent text-text-inverse shadow-[0_0_0_4px_rgba(201,166,107,0.18)]"
                          : isCompleted
                            ? "border-success bg-success-subtle text-success"
                            : "border-border-default bg-bg-secondary text-text-muted"
                      )}
                    >
                      {isCompleted ? "✓" : index + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={cn(
                            "text-sm font-semibold",
                            isDone ? "text-text-primary" : "text-text-muted"
                          )}
                        >
                          {step.label}
                        </p>
                        {isCurrent ? (
                          <Badge variant="accent" size="sm">
                            Current
                          </Badge>
                        ) : null}
                      </div>
                      <p className="mt-0.5 text-xs text-text-secondary">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          <Separator variant="subtle" />

          {/* Order Items Summary */}
          <div className="space-y-2 text-xs sm:text-sm">
            <p className="text-label-uppercase text-accent">Order Summary</p>
            {order.items.map((item) => (
              <div
                key={item.itemId}
                className="flex items-center justify-between gap-3"
              >
                <span className="text-text-primary">
                  {item.quantity} × {item.name}
                </span>
                <span className="text-text-secondary">
                  {formatInr(item.unitPriceInr * item.quantity)}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-border-subtle pt-2 font-semibold">
              <span className="text-text-primary">Total</span>
              <span className="font-display text-lg text-accent-hover">
                {formatInr(order.totalInr)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Link
              href={`/menu?table=${order.tableNumber}`}
              className="flex-1"
            >
              <Button variant="secondary" size="md" fullWidth>
                Back to Menu
              </Button>
            </Link>
            <Link href="/admin/kitchen" className="flex-1">
              <Button variant="ghost" size="md" fullWidth>
                Open Kitchen Display ↗
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </main>
  );
}
