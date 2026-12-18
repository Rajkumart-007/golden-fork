"use client";

import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Modal,
  SearchInput,
  Separator,
} from "@frontend/components/ui";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import { formatInr } from "@frontend/data/menu";
import type { DemoOrder, DemoOrderStatus } from "@frontend/types/admin";

const ORDER_STATUSES: ReadonlyArray<DemoOrderStatus> = [
  "Pending",
  "Preparing",
  "Ready",
  "Served",
  "Cancelled",
];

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

export function AdminOrdersView() {
  const { orders, updateOrderStatus } = useRestaurantDemo();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | DemoOrderStatus>(
    "All"
  );
  const [selectedOrder, setSelectedOrder] = useState<DemoOrder | null>(null);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== "All" && order.status !== statusFilter) {
        return false;
      }
      if (q) {
        const matchesId = order.id.toLowerCase().includes(q);
        const matchesTable = `table ${order.tableNumber}`
          .toLowerCase()
          .includes(q);
        const matchesItem = order.items.some((i) =>
          i.name.toLowerCase().includes(q)
        );
        if (!matchesId && !matchesTable && !matchesItem) return false;
      }
      return true;
    });
  }, [orders, searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <p className="text-label-uppercase text-accent">Service Queue</p>
          <Badge variant="outline" size="sm">
            Demo Orders Only
          </Badge>
        </div>
        <h1 className="text-display-lg text-text-primary">Orders Management</h1>
        <p className="text-xs text-text-secondary sm:text-sm">
          Simulated table orders for client demonstration. No real customer
          order submission is active.
        </p>
      </div>

      {/* Filters */}
      <Card variant="default" padding="md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery("")}
            placeholder="Search by order ID, table, or dish..."
            containerClassName="flex-1"
          />

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "All" | DemoOrderStatus)
            }
            aria-label="Filter by order status"
            className="h-11 rounded-md border border-border-default bg-bg-secondary px-3 text-sm text-text-primary focus:border-accent focus:outline-none sm:w-48"
          >
            <option value="All">All Statuses</option>
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Orders Table */}
      <Card variant="default" padding="none" className="overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-8 text-center text-sm text-text-secondary">
            No demo orders match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
              <thead className="border-b border-border-subtle bg-bg-secondary/80 text-text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Order ID</th>
                  <th className="px-4 py-3 font-medium">Table</th>
                  <th className="px-4 py-3 font-medium">Items</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {filteredOrders.map((order) => {
                  const totalQty = order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  );
                  return (
                    <tr key={order.id} className="hover:bg-surface-elevated/35">
                      <td className="px-4 py-3 font-medium text-text-primary">
                        {order.id}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="accent" size="sm">
                          TABLE {String(order.tableNumber).padStart(2, "0")}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-text-secondary">
                        {totalQty} {totalQty === 1 ? "item" : "items"}
                      </td>
                      <td className="px-4 py-3 font-medium text-accent-hover">
                        {formatInr(order.totalInr)}
                      </td>
                      <td className="px-4 py-3 text-text-muted">
                        {order.orderTime}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(
                              order.id,
                              e.target.value as DemoOrderStatus
                            )
                          }
                          aria-label={`Change status for ${order.id}`}
                          className="h-9 rounded-md border border-border-default bg-bg-secondary px-2.5 text-xs text-text-primary focus:border-accent focus:outline-none"
                        >
                          {ORDER_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Order Details Modal */}
      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `Demo Order ${selectedOrder.id}` : undefined}
        description={
          selectedOrder
            ? `TABLE ${String(selectedOrder.tableNumber).padStart(2, "0")} · ${selectedOrder.orderTime}`
            : undefined
        }
        size="md"
      >
        {selectedOrder ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="accent" size="sm">
                  TABLE {String(selectedOrder.tableNumber).padStart(2, "0")}
                </Badge>
                <Badge variant={STATUS_BADGE_VARIANT[selectedOrder.status]}>
                  {selectedOrder.status}
                </Badge>
              </div>
              <span className="text-xs text-text-muted">
                Illustrative Demo Order
              </span>
            </div>

            <div className="space-y-2 rounded-lg border border-border-subtle bg-bg-secondary/70 p-3.5">
              {selectedOrder.items.map((item) => (
                <div
                  key={item.itemId}
                  className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                >
                  <span className="text-text-primary">
                    {item.quantity} × {item.name}
                  </span>
                  <span className="font-medium text-text-secondary">
                    {formatInr(item.unitPriceInr * item.quantity)}
                  </span>
                </div>
              ))}
              <Separator variant="subtle" className="my-2" />
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-text-primary">Total</span>
                <span className="font-display text-xl text-accent-hover">
                  {formatInr(selectedOrder.totalInr)}
                </span>
              </div>
            </div>

            {selectedOrder.notes ? (
              <div className="rounded-md border border-border-subtle bg-bg-secondary/50 p-3 text-xs text-text-secondary">
                <span className="font-medium text-accent">Notes: </span>
                {selectedOrder.notes}
              </div>
            ) : null}

            <div className="flex justify-end">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedOrder(null)}
              >
                Close
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
