import { Suspense } from "react";
import { Skeleton } from "@frontend/components/ui";
import { CartProvider } from "@frontend/context/CartContext";
import { RestaurantDemoProvider } from "@frontend/context/RestaurantDemoContext";
import { MenuExperience } from "@frontend/features/menu/components";

function MenuLoadingFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <Skeleton className="h-24 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-full" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-72 w-full rounded-lg" />
        <Skeleton className="h-72 w-full rounded-lg" />
        <Skeleton className="h-72 w-full rounded-lg" />
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<MenuLoadingFallback />}>
      <RestaurantDemoProvider>
        <CartProvider>
          <MenuExperience />
        </CartProvider>
      </RestaurantDemoProvider>
    </Suspense>
  );
}
