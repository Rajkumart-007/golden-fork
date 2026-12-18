"use client";

import Link from "next/link";
import { Badge, Button, Card } from "@frontend/components/ui";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import { DEMO_REVENUE_SERIES } from "@frontend/data/admin";
import { formatInr } from "@frontend/data/menu";
import { AdminStatCard } from "@frontend/features/admin/components/AdminStatCard";
import type { DemoOrderStatus } from "@frontend/types/admin";

const STATUS_BADGE_VARIANT: Record<
  DemoOrderStatus,
  "default" | "accent" | "success" | "error" | "outline"
> = {
  Pending: "accent",
  Preparing: "accent",
  Ready: "success",
  Served: "default",
  Cancelled: "error",
};

export function AdminDashboardView() {
  const { menuItems, categories, orders } = useRestaurantDemo();

  const availableCount = menuItems.filter((i) => i.isAvailable).length;
  const unavailableCount = menuItems.length - availableCount;
  const todayDemoRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.totalInr, 0);

  const popularDishes = menuItems.filter((i) => i.isPopular).slice(0, 4);

  const maxRevenue = Math.max(
    ...DEMO_REVENUE_SERIES.map((p) => p.amountInr),
    1
  );

  const statusCounts = (
    ["Pending", "Preparing", "Ready", "Served", "Cancelled"] as const
  ).map((status) => ({
    status,
    count: orders.filter((o) => o.status === status).length,
  }));

  const categoryDistribution = categories.map((cat) => ({
    id: cat.id,
    label: cat.label,
    count: menuItems.filter((item) => item.category === cat.id).length,
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="text-label-uppercase text-accent">Overview</p>
            <Badge variant="outline" size="sm">
              Illustrative Demo Analytics
            </Badge>
          </div>
          <h1 className="text-display-lg text-text-primary">
            Restaurant Dashboard
          </h1>
          <p className="text-xs text-text-secondary sm:text-sm">
            Sample operational metrics for client presentation. Not live
            business revenue.
          </p>
        </div>

        <Link href="/admin/menu">
          <Button variant="primary" size="sm">
            Manage Menu
          </Button>
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <AdminStatCard
          label="Total Menu Items"
          value={menuItems.length}
          helper={`${availableCount} available · ${unavailableCount} unavailable`}
        />
        <AdminStatCard
          label="Available Items"
          value={availableCount}
          helper="Currently orderable in demo"
        />
        <AdminStatCard
          label="Unavailable Items"
          value={unavailableCount}
          helper="Marked out of stock"
        />
        <AdminStatCard
          label="Total Categories"
          value={categories.length}
          helper={`${categories.filter((c) => c.isEnabled).length} enabled`}
        />
        <AdminStatCard
          label="Demo Orders"
          value={orders.length}
          helper="Simulated table orders"
        />
        <AdminStatCard
          label="Today's Demo Revenue"
          value={formatInr(todayDemoRevenue)}
          helper="Illustrative demo total"
          accent
        />
      </div>

      {/* Revenue Chart + Order Status Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card variant="default" padding="md" className="space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-label-uppercase text-accent">
                7-Day Demo Revenue
              </p>
              <h2 className="font-display text-2xl font-semibold text-text-primary">
                Illustrative Revenue Overview
              </h2>
            </div>
            <Badge variant="outline" size="sm">
              Demo Data
            </Badge>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="grid min-w-[460px] grid-cols-7 items-end gap-3 pt-4 sm:gap-4">
              {DEMO_REVENUE_SERIES.map((point) => {
                const heightPct = Math.max(
                  14,
                  Math.round((point.amountInr / maxRevenue) * 100)
                );
                return (
                  <div
                    key={point.day}
                    className="flex flex-col items-center gap-2"
                  >
                    <span className="text-[11px] font-medium text-text-muted sm:text-xs">
                      {formatInr(point.amountInr)}
                    </span>
                    <div className="flex h-36 w-full items-end rounded-md bg-bg-secondary p-1">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className="w-full rounded-sm bg-accent/85 transition-all hover:bg-accent"
                      />
                    </div>
                    <span className="text-xs font-medium text-text-secondary">
                      {point.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>

        <Card variant="default" padding="md" className="space-y-4 lg:col-span-4">
          <div>
            <p className="text-label-uppercase text-accent">Demo Status</p>
            <h2 className="font-display text-2xl font-semibold text-text-primary">
              Order Summary
            </h2>
          </div>

          <div className="space-y-2.5">
            {statusCounts.map((row) => (
              <div
                key={row.status}
                className="flex items-center justify-between rounded-lg border border-border-subtle bg-bg-secondary/70 px-3.5 py-2.5"
              >
                <Badge variant={STATUS_BADGE_VARIANT[row.status]} size="sm">
                  {row.status}
                </Badge>
                <span className="text-sm font-semibold text-text-primary">
                  {row.count}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Orders Table + Popular Dishes & Category Distribution */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card variant="default" padding="md" className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-label-uppercase text-accent">Demo Activity</p>
              <h2 className="font-display text-2xl font-semibold text-text-primary">
                Recent Demo Orders
              </h2>
            </div>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm">
                View All →
              </Button>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border-subtle text-text-muted">
                  <th className="pb-2.5 font-medium">Order</th>
                  <th className="pb-2.5 font-medium">Table</th>
                  <th className="pb-2.5 font-medium">Total</th>
                  <th className="pb-2.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="py-3 font-medium text-text-primary">
                      {order.id}
                    </td>
                    <td className="py-3 text-text-secondary">
                      Table {order.tableNumber}
                    </td>
                    <td className="py-3 font-medium text-accent-hover">
                      {formatInr(order.totalInr)}
                    </td>
                    <td className="py-3">
                      <Badge
                        variant={STATUS_BADGE_VARIANT[order.status]}
                        size="sm"
                      >
                        {order.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-6 lg:col-span-5">
          <Card variant="default" padding="md" className="space-y-4">
            <p className="text-label-uppercase text-accent">Popular Dishes</p>
            <div className="space-y-2.5">
              {popularDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="flex items-center justify-between gap-3 rounded-md border border-border-subtle bg-bg-secondary/60 px-3 py-2"
                >
                  <span className="truncate text-xs font-medium text-text-primary sm:text-sm">
                    {dish.name}
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-accent-hover">
                    {formatInr(dish.priceInr)}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card variant="default" padding="md" className="space-y-4">
            <p className="text-label-uppercase text-accent">
              Category Distribution
            </p>
            <div className="space-y-2.5">
              {categoryDistribution.map((cat) => (
                <div key={cat.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-secondary">{cat.label}</span>
                    <span className="font-medium text-text-primary">
                      {cat.count}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-bg-secondary">
                    <div
                      style={{
                        width: `${Math.min(100, Math.max(8, cat.count * 18))}%`,
                      }}
                      className="h-full rounded-full bg-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
