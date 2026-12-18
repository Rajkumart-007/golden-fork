import type { HTMLAttributes } from "react";
import { cn } from "@frontend/utils/cn";

export type BadgeVariant = "default" | "accent" | "success" | "error" | "outline";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default:
    "bg-surface-elevated text-text-secondary border border-border-subtle",
  accent:
    "bg-accent-subtle text-accent-hover border border-border-accent",
  success:
    "bg-success-subtle text-success border border-success/30",
  error:
    "bg-error-subtle text-error border border-error/30",
  outline:
    "bg-transparent text-text-secondary border border-border-default",
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-[11px]",
  md: "px-2.5 py-1 text-xs",
};

export function Badge({
  variant = "default",
  size = "md",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium tracking-wide",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
