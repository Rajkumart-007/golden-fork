import { Suspense } from "react";
import { Skeleton } from "@frontend/components/ui";
import { RestaurantDemoProvider } from "@frontend/context/RestaurantDemoContext";
import { OrderConfirmationView } from "@frontend/features/orders/components/OrderConfirmationView";

function ConfirmationFallback() {
  return (
    <div className="mx-auto w-full max-w-lg space-y-4 px-4 py-16">
      <Skeleton className="mx-auto h-14 w-14 rounded-full" />
      <Skeleton className="h-64 w-full rounded-xl" />
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <RestaurantDemoProvider>
      <Suspense fallback={<ConfirmationFallback />}>
        <OrderConfirmationView />
      </Suspense>
    </RestaurantDemoProvider>
  );
}
