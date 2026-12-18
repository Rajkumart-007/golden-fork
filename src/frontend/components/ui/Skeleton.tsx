import type { HTMLAttributes } from "react";
import { cn } from "@frontend/utils/cn";

export type SkeletonVariant = "text" | "rectangular" | "circular";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
}

const VARIANT_CLASSES: Record<SkeletonVariant, string> = {
  text: "h-4 w-full rounded-sm",
  rectangular: "rounded-md",
  circular: "rounded-full",
};

export function Skeleton({
  variant = "rectangular",
  className,
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse bg-surface-elevated",
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    />
  );
}
