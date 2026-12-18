"use client";

import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "@frontend/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    hint,
    error,
    id,
    disabled,
    className,
    containerClassName,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", containerClassName)}>
      {label ? (
        <label
          htmlFor={inputId}
          className="text-xs font-medium tracking-wide text-text-secondary"
        >
          {label}
        </label>
      ) : null}

      <input
        ref={ref}
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "h-11 w-full rounded-md bg-bg-secondary px-3.5 text-sm text-text-primary placeholder:text-text-muted",
          "border border-border-default transition-colors duration-200",
          "hover:border-border-strong focus:border-accent focus:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-45",
          error && "border-error focus:border-error",
          className
        )}
        {...props}
      />

      {error ? (
        <p id={errorId} role="alert" className="text-xs text-error">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
