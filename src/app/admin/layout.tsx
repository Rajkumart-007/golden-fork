import type { ReactNode } from "react";
import { RestaurantDemoProvider } from "@frontend/context/RestaurantDemoContext";
import { AdminAuthProvider } from "@frontend/features/admin/hooks/useAdminAuth";
import { AdminLayout } from "@frontend/features/admin/layouts/AdminLayout";

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <RestaurantDemoProvider>
      <AdminAuthProvider>
        <AdminLayout>{children}</AdminLayout>
      </AdminAuthProvider>
    </RestaurantDemoProvider>
  );
}
