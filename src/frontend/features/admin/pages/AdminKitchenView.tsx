"use client";

import { useEffect, useRef, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Separator,
  Toggle,
} from "@frontend/components/ui";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import type { DemoOrder, DemoOrderStatus } from "@frontend/types/admin";

const KITCHEN_COLUMNS: ReadonlyArray<{
  readonly status: "Pending" | "Preparing" | "Ready";
  readonly title: string;
  readonly badgeVariant: "accent" | "success" | "default";
  readonly nextStatus: DemoOrderStatus;
  readonly actionLabel: string;
}> = [
  {
    status: "Pending",
    title: "Pending",
    badgeVariant: "accent",
    nextStatus: "Preparing",
    actionLabel: "Start Preparing",
  },
  {
    status: "Preparing",
    title: "Preparing",
    badgeVariant: "accent",
    nextStatus: "Ready",
    actionLabel: "Mark Ready",
  },
  {
    status: "Ready",
    title: "Ready for Service",
    badgeVariant: "success",
    nextStatus: "Served",
    actionLabel: "Mark Served",
  },
];

function formatOrderAge(order: DemoOrder, nowMs: number): string {
  if (!order.createdAtMs) return order.orderTime;
  const diffMins = Math.max(0, Math.floor((nowMs - order.createdAtMs) / 60000));
  if (diffMins < 1) return "Just now";
  if (diffMins === 1) return "1 min ago";
  return `${diffMins} mins ago`;
}

function playSoftChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch {
    // Ignore audio context restrictions
  }
}

export function AdminKitchenView() {
  const { orders, updateOrderStatus } = useRestaurantDemo();
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const prevPendingCountRef = useRef<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const pendingCount = orders.filter((o) => o.status === "Pending").length;

  useEffect(() => {
    if (
      prevPendingCountRef.current !== null &&
      pendingCount > prevPendingCountRef.current &&
      soundEnabled
    ) {
      playSoftChime();
    }
    prevPendingCountRef.current = pendingCount;
  }, [pendingCount, soundEnabled]);

  const activeOrders = orders.filter(
    (o) =>
      o.status === "Pending" ||
      o.status === "Preparing" ||
      o.status === "Ready"
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="text-label-uppercase text-accent">Live Kitchen</p>
            <Badge variant="outline" size="sm">
              Demo KDS · Local Sync
            </Badge>
          </div>
          <h1 className="text-display-lg text-text-primary">Kitchen Display</h1>
          <p className="text-xs text-text-secondary sm:text-sm">
            Touch-friendly kitchen ticket board synchronized with customer
            tracking and admin orders.
          </p>
        </div>

        <div className="rounded-lg border border-border-subtle bg-surface-card px-3.5 py-2">
          <Toggle
            checked={soundEnabled}
            onChange={setSoundEnabled}
            label="Sound Alert"
          />
        </div>
      </div>

      {activeOrders.length === 0 ? (
        <Card variant="outlined" padding="lg" className="py-12 text-center">
          <p className="font-display text-2xl font-semibold text-text-primary">
            Kitchen Queue Clear
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            No active Pending, Preparing, or Ready demo orders right now.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {KITCHEN_COLUMNS.map((col) => {
            const colOrders = orders.filter((o) => o.status === col.status);

            return (
              <section
                key={col.status}
                aria-label={`${col.title} orders`}
                className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-bg-secondary/70 p-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold text-text-primary">
                    {col.title}
                  </h2>
                  <Badge variant={col.badgeVariant} size="sm">
                    {colOrders.length}
                  </Badge>
                </div>

                <Separator variant="subtle" />

                {colOrders.length === 0 ? (
                  <p className="py-6 text-center text-xs text-text-muted">
                    No {col.status.toLowerCase()} orders
                  </p>
                ) : (
                  <div className="space-y-3">
                    {colOrders.map((order) => (
                      <Card
                        key={order.id}
                        variant="elevated"
                        padding="md"
                        className="space-y-3.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1">
                            <Badge variant="accent" size="sm">
                              TABLE {String(order.tableNumber).padStart(2, "0")}
                            </Badge>
                            <p className="text-xs text-text-muted">
                              {order.id} · {formatOrderAge(order, nowMs)}
                            </p>
                          </div>
                          <Badge variant={col.badgeVariant} size="sm">
                            {order.status}
                          </Badge>
                        </div>

                        <ul className="space-y-1.5 border-y border-border-subtle py-2.5 text-xs sm:text-sm">
                          {order.items.map((item) => (
                            <li
                              key={item.itemId}
                              className="flex items-center justify-between gap-2"
                            >
                              <span className="font-medium text-text-primary">
                                {item.quantity} × {item.name}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {order.notes ? (
                          <div className="rounded-md border border-border-accent/40 bg-accent-subtle px-2.5 py-2 text-xs text-accent-hover">
                            Note: {order.notes}
                          </div>
                        ) : null}

                        <Button
                          variant="primary"
                          size="lg"
                          fullWidth
                          onClick={() =>
                            updateOrderStatus(order.id, col.nextStatus)
                          }
                        >
                          {col.actionLabel} →
                        </Button>
                      </Card>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
