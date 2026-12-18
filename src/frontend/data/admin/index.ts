import { MENU_CATEGORIES } from "@frontend/data/menu";
import { RESTAURANT_INFO } from "@frontend/data/restaurant";
import type {
  AdminCategory,
  DemoOrder,
  DemoRevenuePoint,
  DemoTable,
  RestaurantSettings,
} from "@frontend/types/admin";

export const ADMIN_DEMO_CREDENTIALS = {
  email: "admin@goldenfork.demo",
  password: "GoldenFork@123",
} as const;

export const INITIAL_ADMIN_CATEGORIES: ReadonlyArray<AdminCategory> =
  MENU_CATEGORIES.filter((c) => c.id !== "all").map((c) => ({
    id: c.id,
    label: c.label,
    description: `Curated ${c.label.toLowerCase()} selections from our kitchen.`,
    isEnabled: true,
  }));

export const INITIAL_DEMO_ORDERS: ReadonlyArray<DemoOrder> = [
  {
    id: "ORD-1042",
    tableNumber: 2,
    items: [
      {
        itemId: "a5-wagyu-tenderloin",
        name: "A5 Miyazaki Wagyu Tenderloin",
        quantity: 1,
        unitPriceInr: 3450,
      },
      {
        itemId: "saffron-citrus-elixir",
        name: "Smoked Saffron & Blood Orange Elixir",
        quantity: 2,
        unitPriceInr: 460,
      },
    ],
    totalInr: 4370,
    orderTime: "7:42 PM",
    status: "Preparing",
    notes: "Medium-rare on the Wagyu.",
  },
  {
    id: "ORD-1041",
    tableNumber: 5,
    items: [
      {
        itemId: "royal-dum-biryani",
        name: "Royal Saffron Dum Biryani",
        quantity: 2,
        unitPriceInr: 1150,
      },
      {
        itemId: "truffle-paneer-tikka",
        name: "Charred Truffle Paneer Tikka",
        quantity: 1,
        unitPriceInr: 680,
      },
    ],
    totalInr: 2980,
    orderTime: "7:28 PM",
    status: "Pending",
  },
  {
    id: "ORD-1040",
    tableNumber: 1,
    items: [
      {
        itemId: "hokkaido-scallops",
        name: "Seared Hokkaido Scallops",
        quantity: 2,
        unitPriceInr: 1450,
      },
      {
        itemId: "gold-chocolate-tart",
        name: "Valrhona 70% Gold Chocolate Tart",
        quantity: 1,
        unitPriceInr: 690,
      },
    ],
    totalInr: 3590,
    orderTime: "7:10 PM",
    status: "Ready",
  },
  {
    id: "ORD-1039",
    tableNumber: 3,
    items: [
      {
        itemId: "truffle-burrata-pizza",
        name: "Wild Mushroom & Burrata Pizza",
        quantity: 1,
        unitPriceInr: 1090,
      },
      {
        itemId: "wagyu-brioche-burger",
        name: "Wagyu & Aged Cheddar Brioche Burger",
        quantity: 1,
        unitPriceInr: 1180,
      },
    ],
    totalInr: 2270,
    orderTime: "6:45 PM",
    status: "Served",
  },
  {
    id: "ORD-1038",
    tableNumber: 4,
    items: [
      {
        itemId: "black-truffle-risotto",
        name: "Acquerello Black Truffle Risotto",
        quantity: 1,
        unitPriceInr: 1380,
      },
    ],
    totalInr: 1380,
    orderTime: "6:20 PM",
    status: "Cancelled",
    notes: "Guest switched to tasting menu.",
  },
];

export const INITIAL_DEMO_TABLES: ReadonlyArray<DemoTable> = [
  { id: "table-1", tableNumber: 1, seats: 2, isActive: true, availability: "Occupied" },
  { id: "table-2", tableNumber: 2, seats: 4, isActive: true, availability: "Occupied" },
  { id: "table-3", tableNumber: 3, seats: 4, isActive: true, availability: "Reserved" },
  { id: "table-4", tableNumber: 4, seats: 6, isActive: true, availability: "Available" },
  { id: "table-5", tableNumber: 5, seats: 2, isActive: false, availability: "Available" },
];

export const INITIAL_RESTAURANT_SETTINGS: RestaurantSettings = {
  name: RESTAURANT_INFO.name,
  logoUrl: "/images/restaurant/hero-table.jpg",
  phone: RESTAURANT_INFO.phone,
  email: RESTAURANT_INFO.email,
  address: RESTAURANT_INFO.address,
  openingTime: "17:00",
  closingTime: "23:30",
  isOpen: true,
};

export const DEMO_REVENUE_SERIES: ReadonlyArray<DemoRevenuePoint> = [
  { day: "Mon", amountInr: 18400 },
  { day: "Tue", amountInr: 24900 },
  { day: "Wed", amountInr: 29200 },
  { day: "Thu", amountInr: 34600 },
  { day: "Fri", amountInr: 48500 },
  { day: "Sat", amountInr: 56200 },
  { day: "Today", amountInr: 14590 },
];
