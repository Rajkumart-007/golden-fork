"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Badge,
  Button,
  Drawer,
  IconButton,
  Separator,
  Skeleton,
} from "@frontend/components/ui";
import { useRestaurantDemo } from "@frontend/context/RestaurantDemoContext";
import { useAdminAuth } from "@frontend/features/admin/hooks/useAdminAuth";
import { cn } from "@frontend/utils/cn";

const ADMIN_NAV_ITEMS: ReadonlyArray<{
  readonly href: string;
  readonly label: string;
}> = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/menu", label: "Menu Management" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/kitchen", label: "Kitchen Display" },
  { href: "/admin/tables", label: "Tables & QR Codes" },
  { href: "/admin/settings", label: "Restaurant Settings" },
];

export function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isHydrated, isAuthenticated, adminEmail, logout } = useAdminAuth();
  const { settings } = useRestaurantDemo();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const isLoginRoute = pathname === "/admin/login";

  useEffect(() => {
    if (!isHydrated || isLoginRoute) return;
    if (!isAuthenticated) {
      router.replace("/admin/login");
    }
  }, [isHydrated, isAuthenticated, isLoginRoute, router]);

  if (isLoginRoute) {
    return <>{children}</>;
  }

  if (!isHydrated || !isAuthenticated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg-primary p-6">
        <div className="w-full max-w-md space-y-4">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    setMobileNavOpen(false);
    router.replace("/admin/login");
  };

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label="Admin navigation" className="flex flex-col gap-1">
      {ADMIN_NAV_ITEMS.map((item) => {
        const isActive =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex h-11 items-center rounded-md px-3.5 text-sm font-medium transition-colors",
              isActive
                ? "border border-border-accent/50 bg-accent-subtle text-accent-hover"
                : "border border-transparent text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-dvh bg-bg-primary text-text-primary">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-border-subtle bg-bg-secondary p-5 lg:flex">
        <div className="space-y-6">
          <div className="space-y-1">
            <p className="text-label-uppercase text-accent">Admin Portal</p>
            <p className="font-display text-xl font-semibold tracking-wider text-text-primary">
              {settings.name}
            </p>
            <Badge variant="outline" size="sm">
              Frontend Demo
            </Badge>
          </div>

          <Separator variant="subtle" />

          {renderNavLinks()}
        </div>

        <div className="space-y-3 border-t border-border-subtle pt-4">
          <p className="truncate text-xs text-text-muted">{adminEmail}</p>
          <Button variant="ghost" size="sm" fullWidth onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border-subtle bg-bg-primary/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <IconButton
              aria-label="Open admin menu"
              variant="surface"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileNavOpen(true)}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            </IconButton>

            <div className="flex items-center gap-2.5">
              <span className="font-display text-lg font-semibold text-text-primary lg:hidden">
                {settings.name}
              </span>
              <Badge
                variant={settings.isOpen ? "success" : "error"}
                size="sm"
              >
                {settings.isOpen ? "Restaurant Open" : "Restaurant Closed"}
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link href="/menu?table=1">
              <Button variant="secondary" size="sm">
                View Menu ↗
              </Button>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="animate-fade-up mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Navigation Drawer */}
      <Drawer
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        side="left"
        title={settings.name}
        description="Demo Admin Console"
      >
        <div className="flex h-full flex-col justify-between gap-6">
          {renderNavLinks(() => setMobileNavOpen(false))}

          <div className="space-y-3 border-t border-border-subtle pt-4">
            <p className="truncate text-xs text-text-muted">{adminEmail}</p>
            <Button
              variant="danger"
              size="sm"
              fullWidth
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
