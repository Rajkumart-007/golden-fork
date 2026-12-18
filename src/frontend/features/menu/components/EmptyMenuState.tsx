"use client";

import { Button, Card } from "@frontend/components/ui";

export interface EmptyMenuStateProps {
  onClearFilters: () => void;
}

export function EmptyMenuState({ onClearFilters }: EmptyMenuStateProps) {
  return (
    <Card
      variant="outlined"
      padding="lg"
      className="mx-auto max-w-md space-y-4 text-center"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border-accent bg-accent-subtle text-accent">
        <svg
          className="h-5 w-5"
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
      </div>
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl font-semibold text-text-primary">
          No Matching Dishes
        </h3>
        <p className="text-sm text-text-secondary">
          No dishes match your current search or dietary filters.
        </p>
      </div>
      <Button variant="secondary" size="sm" onClick={onClearFilters}>
        Clear All Filters
      </Button>
    </Card>
  );
}
