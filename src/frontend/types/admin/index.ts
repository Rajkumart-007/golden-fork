import type { MenuCategoryId } from "@frontend/types/menu";

export interface AdminCategory {
  readonly id: Exclude<MenuCategoryId, "all"> | string;
  readonly label: string;
  readonly description: string;
  readonly isEnabled: boolean;
}

export type DemoOrderStatus =
  | "Pending"
  | "Preparing"
  | "Ready"
  | "Served"
  | "Cancelled";

export interface DemoOrderItem {
  readonly itemId: string;
  readonly name: string;
  readonly quantity: number;
  readonly unitPriceInr: number;
}

export interface DemoOrder {
  readonly id: string;
  readonly tableNumber: number;
  readonly customerName?: string;
  readonly items: ReadonlyArray<DemoOrderItem>;
  readonly subtotalInr?: number;
  readonly taxInr?: number;
  readonly totalInr: number;
  readonly orderTime: string;
  readonly createdAtMs?: number;
  readonly status: DemoOrderStatus;
  readonly notes?: string;
}

export type TableAvailability = "Available" | "Occupied" | "Reserved";

export interface DemoTable {
  readonly id: string;
  readonly tableNumber: number;
  readonly seats: number;
  readonly isActive: boolean;
  readonly availability: TableAvailability;
}

export interface RestaurantSettings {
  readonly name: string;
  readonly logoUrl: string;
  readonly phone: string;
  readonly email: string;
  readonly address: string;
  readonly openingTime: string;
  readonly closingTime: string;
  readonly isOpen: boolean;
}

export interface DemoRevenuePoint {
  readonly day: string;
  readonly amountInr: number;
}
