"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@frontend/utils/cn";

export type IconButtonVariant = "primary" | "secondary" | "ghost" | "surface";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  "aria-label": string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  isLoading?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  primary:
    "bg-accent text-text-inverse hover:bg-accent-hover border border-transparent",
  secondary:
    "bg-surface-elevated text-text-primary hover:bg-surface-card border border-border-default",
  surface:
    "bg-surface-card text-text-primary hover:bg-surface-elevated border border-border-subtle",
  ghost:
    "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-elevated/70 border border-transparent",
};

const SIZE_CLASSES: Record<IconButtonSize, string> = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-12 w-12",
};

export function IconButton({
  variant = "ghost",
  size = "md",
  isLoading = false,
  disabled,
  type = "button",
  className,
  children,
  ...props
}: IconButtonProps) {
  const isDisabled = Boolean(disabled || isLoading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-200",
        "disabled:pointer-events-none disabled:opacity-45",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      ) : (
        children
      )}
    </button>
  );
}
