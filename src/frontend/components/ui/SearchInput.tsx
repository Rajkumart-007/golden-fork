"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@frontend/utils/cn";

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  onClear?: () => void;
  clearLabel?: string;
  containerClassName?: string;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    {
      value,
      onClear,
      clearLabel = "Clear search",
      placeholder = "Search...",
      disabled,
      className,
      containerClassName,
      "aria-label": ariaLabel = "Search",
      ...props
    },
    ref
  ) {
    const hasValue =
      typeof value === "string" ? value.length > 0 : Boolean(value);

    return (
      <div className={cn("relative flex items-center", containerClassName)}>
        <svg
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-text-muted"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>

        <input
          ref={ref}
          type="search"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={ariaLabel}
          className={cn(
            "h-11 w-full rounded-md bg-bg-secondary pl-10 pr-10 text-sm text-text-primary placeholder:text-text-muted",
            "border border-border-default transition-colors duration-200",
            "hover:border-border-strong focus:border-accent focus:outline-none",
            "disabled:cursor-not-allowed disabled:opacity-45",
            "[&::-webkit-search-cancel-button]:appearance-none",
            className
          )}
          {...props}
        />

        {hasValue && onClear && !disabled ? (
          <button
            type="button"
            onClick={onClear}
            aria-label={clearLabel}
            className="absolute right-2 flex h-7 w-7 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-surface-elevated hover:text-text-primary"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        ) : null}
      </div>
    );
  }
);
