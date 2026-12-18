import { Suspense } from "react";
import { Skeleton } from "@frontend/components/ui";
import { RestaurantDemoProvider } from "@frontend/context/RestaurantDemoContext";
import { OrderTrackingView } from "@frontend/features/orders/components/OrderTrackingView";

function TrackingFallback() {
  return (
    <div className="mx-auto w-full max-w-lg space-y-4 px-4 py-16">
      <Skeleton className="mx-auto h-10 w-48" />
      <Skeleton className="h-72 w-full rounded-xl" />
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <RestaurantDemoProvider>
      <Suspense fallback={<TrackingFallback />}>
        <OrderTrackingView />
      </Suspense>
    </RestaurantDemoProvider>
  );
}
