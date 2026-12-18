"use client";

import Image from "next/image";
import { Badge } from "@frontend/components/ui";

export type ARStateVariant = "ar-unsupported" | "model-unavailable" | "model-error";

export interface ARUnsupportedStateProps {
  variant: ARStateVariant;
  dishName?: string;
  fallbackImage?: string;
  fallbackImageAlt?: string;
}

export function ARUnsupportedState({
  variant,
  dishName,
  fallbackImage,
  fallbackImageAlt,
}: ARUnsupportedStateProps) {
  if (variant === "ar-unsupported") {
    return (
      <div
        role="status"
        className="flex items-center gap-2.5 rounded-lg border border-border-accent/45 bg-bg-primary/85 px-3.5 py-2.5 text-xs text-text-secondary backdrop-blur-md"
      >
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-accent"
        />
        <span>
          AR is not supported on this device. You can still explore the 3D food
          model.
        </span>
      </div>
    );
  }

  const isError = variant === "model-error";

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-surface-card p-6 text-center">
      {fallbackImage ? (
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <Image
            src={fallbackImage}
            alt={fallbackImageAlt ?? dishName ?? "Dish preview"}
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            className="object-cover blur-xs"
          />
        </div>
      ) : null}

      <div className="relative z-10 max-w-md space-y-4 rounded-xl border border-border-default bg-bg-primary/90 p-6 shadow-elevated backdrop-blur-md">
        <div className="flex justify-center">
          <Badge variant={isError ? "error" : "accent"} size="sm">
            {isError ? "3D Model Error" : "3D Asset Pending"}
          </Badge>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-2xl font-semibold text-text-primary">
            {isError
              ? "Unable to Load 3D Model"
              : "3D Table Preview Unavailable"}
          </h3>
          <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">
            {isError
              ? `We encountered an issue loading the 3D model for ${dishName ?? "this dish"}. Please review the dish details and nutrition profile alongside.`
              : `No 3D model asset (.glb / .usdz) has been added for ${dishName ?? "this dish"} yet. Once placed in public/models/, interactive 3D rotation and supported device AR placement will activate automatically.`}
          </p>
        </div>
      </div>
    </div>
  );
}
