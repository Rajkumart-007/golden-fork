"use client";

import { useEffect, useId } from "react";
import { IconButton } from "@frontend/components/ui";
import { RESTAURANT_INFO } from "@frontend/data/restaurant";
import type { MenuItem } from "@frontend/types/menu";
import { FoodModelViewer } from "./FoodModelViewer";
import { FoodNutritionPanel } from "./FoodNutritionPanel";

export interface FoodARExperienceProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function FoodARExperience({ item, onClose }: FoodARExperienceProps) {
  const titleId = useId();

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex flex-col bg-bg-primary pb-[env(safe-area-inset-bottom)] text-text-primary"
    >
      {/* Top Bar */}
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-border-subtle bg-bg-secondary/90 px-4 py-3.5 backdrop-blur-md sm:px-6">
        <div className="min-w-0">
          <p className="text-label-uppercase text-accent">
            {RESTAURANT_INFO.name} · Table Preview
          </p>
          <h2
            id={titleId}
            className="truncate font-display text-xl font-semibold text-text-primary sm:text-2xl"
          >
            {item.name}
          </h2>
        </div>

        <IconButton
          aria-label="Close table preview"
          variant="surface"
          size="md"
          onClick={onClose}
        >
          <svg
            className="h-4 w-4"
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
        </IconButton>
      </header>

      {/* Main Content: 3D/AR Stage + Non-obstructive Info Panel */}
      <div className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 grid-cols-1 gap-4 overflow-y-auto p-4 sm:p-6 lg:grid-cols-12 lg:gap-6">
        <div className="min-h-[340px] lg:col-span-8 lg:min-h-0">
          <FoodModelViewer item={item} />
        </div>

        <div className="lg:col-span-4">
          <FoodNutritionPanel item={item} />
        </div>
      </div>
    </div>
  );
}
