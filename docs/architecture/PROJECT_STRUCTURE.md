# QR MENU — Project Structure & Architecture

This document defines the folder architecture, layer boundaries, and development conventions for **QR MENU**.
The project is currently a **frontend-only demo** built with Next.js (App Router), TypeScript, and Tailwind CSS, structured to cleanly accommodate future backend integration without refactoring the UI layer.

---

## 1. High-Level Overview

```text
D:\Project\qr\
├── src/
│   ├── app/          # Next.js App Router (routes, layouts, global styles)
│   ├── frontend/     # All client-side UI, features, state, and mock data
│   ├── backend/      # Isolated placeholder for future server-side logic
│   └── shared/       # Cross-layer types, constants, and pure utilities
├── public/           # Static media assets (images, icons, fonts, videos, 3D models)
└── docs/             # Architecture and development documentation
```

---

## 2. Folder Responsibilities

### `src/app/` — Next.js App Router
- **Purpose:** Routing entry point, root layout, metadata, and global CSS (`globals.css`).
- **Rules:**
  - Keep route files thin: compose pages using layouts and feature components from `@frontend/*`.
  - Do not place business logic, reusable UI primitives, or mock datasets directly inside `src/app/`.
  - API route handlers (`src/app/api/*`) are intentionally omitted during the frontend-only demo phase.

### `src/frontend/` — Frontend Application Layer
All client-facing and admin-facing UI code lives here:
- `components/ui/` — Low-level, domain-agnostic UI primitives (buttons, badges, modals, drawers, inputs).
- `components/common/` — Reusable domain-aware components shared across features (headers, loaders, empty states).
- `features/` — Self-contained feature modules grouped by domain:
  - `customer/` — Customer-facing QR menu experience.
  - `admin/` — Restaurant management / dashboard views (demo).
  - `menu/` — Menu browsing, categories, dish cards, dietary filters.
  - `cart/` — Shopping cart state UI, item customization, quantity controls.
  - `orders/` — Order summary, demo order confirmation, status views.
  - `tables/` — Table QR context and table selection/preview.
  - `food-preview/` — Rich dish detail views, media, and 3D/model previews.
- `layouts/` — Page-level layout shells (customer mobile shell, admin shell).
- `hooks/` — Custom React hooks (e.g., viewport, scroll spy, local storage).
- `context/` — React Context providers (e.g., `CartContext`, `TableContext`).
- `services/` — Frontend data-access adapters (currently reading from `data/`, later swapped for API calls).
- `utils/` — Frontend-only helper functions (DOM, formatting, UI helpers).
- `types/` — Frontend-specific TypeScript types (UI state, component props).
- `constants/` — Frontend-only constants (routes, UI breakpoints, animation timings).
- `data/` — Static mock data for the client demo (restaurants, categories, dishes, tables).

### `src/backend/` — Future Backend Layer (Isolated)
Reserved exclusively for server-side architecture once the client approves full-stack implementation. **No database, auth, or API logic is active during the demo phase.**
- `modules/` — Domain-oriented backend modules.
- `services/` — Core business logic and orchestration.
- `controllers/` — Request/response handlers invoked by future route handlers.
- `middleware/` — Auth, rate-limiting, error-handling, and request guards.
- `repositories/` — Database access layer (ORM/queries).
- `validators/` — Request payload and schema validation.
- `config/` — Environment, database, and third-party service configuration.
- `types/` — Backend-only DTOs, database models, and internal types.

### `src/shared/` — Cross-Layer Shared Resources
Contains code that is safe and meaningful for **both** `src/frontend` and `src/backend` to import:
- `types/` — Core domain models (e.g., `MenuItem`, `Category`, `Order`, `Table`).
- `constants/` — Domain-wide constants (currency codes, order statuses, dietary tags).
- `utils/` — Pure, environment-agnostic functions (price calculations, validation helpers).

### `public/` — Static Assets
- `images/food/` — Dish photography.
- `images/categories/` — Category thumbnails and banners.
- `images/restaurant/` — Restaurant logos, hero images, ambiance photos.
- `icons/` — Custom SVG icons and favicons.
- `fonts/` — Self-hosted font files (when not using `next/font`).
- `videos/` — Promotional or dish preview videos.
- `models/` — 3D food models (`.glb` / `.gltf` / `.usdz`) for future AR/3D preview.

### `docs/` — Project Documentation
- `architecture/` — System design, folder structure, and architectural decision records.
- `development/` — Setup guides, coding standards, and contributor workflows.

---

## 3. Path Aliases (`tsconfig.json`)

| Alias | Target | Usage |
| --- | --- | --- |
| `@/*` | `./src/*` | General root-relative imports |
| `@app/*` | `./src/app/*` | App Router files |
| `@frontend/*` | `./src/frontend/*` | All frontend components, features, hooks, data |
| `@backend/*` | `./src/backend/*` | Future backend modules (server-only) |
| `@shared/*` | `./src/shared/*` | Shared types, constants, pure utilities |

---

## 4. Dependency & Import Rules

1. **Strict Layer Isolation:**
   - `src/frontend/` **must never** import from `src/backend/`.
   - `src/backend/` **must never** import from `src/frontend/` or `src/app/`.
   - `src/shared/` **must never** import from `src/frontend/`, `src/backend/`, or `src/app/`.
   - `src/app/` may import from `@frontend/*` and `@shared/*` (and `@backend/*` only in future server-only route handlers).
2. **Avoid Circular Imports:**
   - Keep dependency flow unidirectional: `app -> frontend -> shared` and (future) `app/api -> backend -> shared`.
   - Within `frontend/features/*`, avoid cross-feature circular imports; extract shared UI to `frontend/components/` or shared types to `frontend/types/` / `shared/types/`.
3. **File Naming Conventions:**
   - React components: `PascalCase.tsx` (e.g., `DishCard.tsx`, `CartDrawer.tsx`).
   - Hooks: `camelCase.ts` prefixed with `use` (e.g., `useCart.ts`).
   - Utilities, services, types, constants: `camelCase.ts` or `kebab-case.ts` (keep consistent within each directory).
   - Feature folders: `kebab-case` (e.g., `food-preview/`).
4. **Demo-to-Production Transition:**
   - Components should consume data through `src/frontend/services/` rather than importing `src/frontend/data/` directly where possible, making it trivial to switch from mock data to live API endpoints later.

---

## 5. Design System & Styling Conventions

### Color Palette & CSS Variables (`src/app/globals.css`)
All visual tokens are defined as CSS custom properties in `:root` and exposed to Tailwind CSS v4 via `@theme inline`:
- **Backgrounds & Surfaces:** `--color-bg-primary` (`#101010`), `--color-bg-secondary` (`#151515`), `--color-surface-card` (`#1B1B1B`), `--color-surface-elevated` (`#242424`).
- **Accents:** `--color-accent-primary` (`#C9A66B`), `--color-accent-secondary` (`#E5C991`), `--color-accent-subtle`.
- **Text:** `--color-text-primary` (`#F5F0E8`), `--color-text-secondary` (`#A6A098`), `--color-text-muted` (`#716D67`), `--color-text-inverse` (`#101010`).
- **Semantic:** `--color-error` (`#D45C5C`), `--color-success` (`#72B58A`).
- **Borders, Radius, Shadows, Spacing & Transitions:** Configured via `--color-border-*`, `--radius-*`, `--shadow-*`, `--space-*`, and `--transition-*` variables.

### Typography (`src/app/layout.tsx` & `src/app/globals.css`)
- **Display / Editorial Headings (`--font-display`):** `Cormorant_Garamond` loaded via `next/font/google`.
- **Body / UI Sans (`--font-sans`):** `Plus_Jakarta_Sans` loaded via `next/font/google`.
- **Hierarchy Helpers:** `.text-display-xl`, `.text-display-lg`, `.text-heading-md`, and `.text-label-uppercase` provide responsive `clamp()` sizing and consistent line-heights/tracking.

### Reusable UI Primitives (`src/frontend/components/ui/`)
Exported cleanly from `@frontend/components/ui`:
- `Button` — Primary, secondary, ghost, and danger variants with loading and disabled states.
- `IconButton` — Circular icon-only button requiring an accessible `aria-label`.
- `Badge` — Status and dietary/category tag pill (`default`, `accent`, `success`, `error`, `outline`).
- `Card` — Surface container (`default`, `elevated`, `outlined`) with responsive padding.
- `Input` — Labeled text input with hint, error alert, and `aria-invalid` / `aria-describedby` wiring.
- `SearchInput` — Search field with built-in icon and optional clear action.
- `Modal` — Accessible centered dialog with `Escape` key handling, backdrop dismiss, and scroll lock.
- `Drawer` — Accessible slide-over / mobile bottom-sheet panel (`bottom`, `right`, `left`).
- `Separator` — Horizontal or vertical divider (`subtle`, `default`, `accent`).
- `Skeleton` — Loading placeholder (`text`, `rectangular`, `circular`).
- `Toggle` — Accessible `role="switch"` control with label and description support.

### Animation Foundation (`src/frontend/utils/animations/`)
- `timings.ts` — Standardized duration constants (`ANIMATION_DURATION_MS`, `ANIMATION_DURATION_S`, `STAGGER_DELAY_S`).
- `easings.ts` — Luxury deceleration and smooth easing curves (`EASING_CURVES`, `EASING_TUPLES`).
- `transitions.ts` — Reusable CSS transition presets (`TRANSITION_PRESETS`).

### Responsive Conventions
- Mobile-first styling (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`).
- Touch-friendly interactive targets (`h-11` / `44px` default for buttons and inputs).
