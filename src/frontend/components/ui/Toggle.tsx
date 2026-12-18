"use client";

import { useId } from "react";
import { cn } from "@frontend/utils/cn";

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  "aria-label"?: string;
  className?: string;
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  "aria-label": ariaLabel,
  className,
}: ToggleProps) {
  const labelId = useId();
  const descriptionId = useId();

  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      {(label || description) && (
        <div className="flex flex-col gap-0.5">
          {label ? (
            <span
              id={labelId}
              className={cn(
                "text-sm font-medium text-text-primary",
                disabled && "opacity-45"
              )}
            >
              {label}
            </span>
          ) : null}
          {description ? (
            <span
              id={descriptionId}
              className={cn(
                "text-xs text-text-secondary",
                disabled && "opacity-45"
              )}
            >
              {description}
            </span>
          ) : null}
        </div>
      )}

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        aria-label={!label ? (ariaLabel ?? "Toggle setting") : undefined}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200",
          "disabled:cursor-not-allowed disabled:opacity-45",
          checked
            ? "border-accent bg-accent"
            : "border-border-default bg-surface-elevated"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none inline-block h-4 w-4 rounded-full transition-transform duration-200",
            checked
              ? "translate-x-6 bg-text-inverse"
              : "translate-x-1 bg-text-secondary"
          )}
        />
      </button>
    </div>
  );
}
