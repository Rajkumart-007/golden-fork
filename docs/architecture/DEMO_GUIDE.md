# THE GOLDEN FORK — Client Demo Presentation Guide

This is a **frontend-only demonstration** using mock data and browser `localStorage` persistence. No backend, database, payment gateway, or real order submission is active.

---

## Demo Credentials & URLs

- **Customer Landing:** `/`
- **Customer Digital Menu:** `/menu` (or `/menu?table=1` through `/menu?table=5`)
- **Admin Login:** `/admin/login`
  - **Email:** `admin@goldenfork.demo`
  - **Password:** `GoldenFork@123`
- **Admin Kitchen Display:** `/admin/kitchen`
- **Admin Tables & QR Codes:** `/admin/tables`
- **Admin Settings & Reset:** `/admin/settings`

---

## Recommended 15-Step Presentation Flow

1. **Open Restaurant Landing (`/`):** Show the 2.5s cinematic QR scanning intro (or click **Skip Intro**), then scroll through the Hero, Signature Creations, Our Story, Experience, and Footer.
2. **Open Admin Tables & QR Codes (`/admin/tables`):** Sign in at `/admin/login` (use **Auto-fill**), open **Tables & QR Codes**, and show live client-side QR codes for Tables 1–5.
3. **Select or Scan a Demo Table:** Open `/menu?table=2` (or scan the Table 2 QR code on a phone on the same network).
4. **Browse Menu (`/menu?table=2`):** Switch categories (*Starters*, *Main Course*, *Biryani*, *Pizza*, *Burgers*, *Desserts*, *Beverages*), test search, Veg/Non-Veg filters, and note unavailable dishes cannot be ordered.
5. **Open Dish Details:** Click any dish card to inspect ingredients, allergens, and illustrative nutrition estimates.
6. **Preview AR / 3D Fallback:** Click **View on Your Table** to show the luxury 3D/AR preview experience and its honest asset-pending fallback (until `.glb`/`.usdz` models are added to `public/models/`).
7. **Add Dishes to Cart:** Add 2–3 dishes, adjust quantities, and open the Cart Drawer.
8. **Complete Demo Checkout:** Click **Proceed to Demo Checkout**, optionally enter a guest name and special instructions, and click **Confirm Demo Order**.
9. **View Order Confirmation:** Show `/order-confirmation/[orderId]` with the generated `ORD-XXXX` ID and illustrative prep time.
10. **Open Kitchen Display (`/admin/kitchen`):** In another tab (or via **Track Your Order** → **Open Kitchen Display ↗**), show the new ticket in **Pending**.
11. **Update Order Status:** Click **Start Preparing** (`Pending → Preparing`) and **Mark Ready** (`Preparing → Ready`) on the Kitchen Display.
12. **Show Customer Tracking (`/track/[orderId]`):** Return to the customer tracking page to show the live synchronized progress steps.
13. **Demonstrate Restaurant Closed Mode:** In `/admin/settings`, toggle **Restaurant Open for Ordering** off, then reload `/menu` to show the closed banner and disabled ordering controls while browsing remains active.
14. **Demonstrate Menu Management (`/admin/menu`):** Toggle a dish's availability or add/edit a dish and show it reflected on `/menu`.
15. **Reset Demo State:** In `/admin/settings`, click **Reset Demo State** and confirm to restore the initial sample data before the next client demo.
