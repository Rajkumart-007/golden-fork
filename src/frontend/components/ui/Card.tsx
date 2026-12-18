import type { HTMLAttributes } from "react";
import { cn } from "@frontend/utils/cn";

export type CardVariant = "default" | "elevated" | "outlined";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "bg-surface-card border border-border-subtle shadow-sm",
  elevated: "bg-surface-elevated border border-border-default shadow-md",
  outlined: "bg-bg-secondary border border-border-default",
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: "",
  sm: "p-3 sm:p-4",
  md: "p-4 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function Card({
  variant = "default",
  padding = "md",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg transition-colors duration-200",
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        interactive && "hover:border-border-strong hover:bg-surface-elevated/80",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
