import type { HTMLAttributes } from "react";
import { cn } from "@frontend/utils/cn";

export type SeparatorOrientation = "horizontal" | "vertical";
export type SeparatorVariant = "subtle" | "default" | "accent";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: SeparatorOrientation;
  variant?: SeparatorVariant;
  decorative?: boolean;
}

const VARIANT_CLASSES: Record<SeparatorVariant, string> = {
  subtle: "bg-border-subtle",
  default: "bg-border-default",
  accent: "bg-border-accent",
};

export function Separator({
  orientation = "horizontal",
  variant = "subtle",
  decorative = true,
  className,
  ...props
}: SeparatorProps) {
  return (
    <div
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={cn(
        "shrink-0",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    />
  );
}
