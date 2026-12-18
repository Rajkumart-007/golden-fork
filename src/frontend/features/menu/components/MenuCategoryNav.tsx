"use client";

import { useEffect, useRef } from "react";
import type { MenuCategory, MenuCategoryId } from "@frontend/types/menu";
import { cn } from "@frontend/utils/cn";

export interface MenuCategoryNavProps {
  categories: ReadonlyArray<MenuCategory>;
  activeCategory: MenuCategoryId;
  onSelectCategory: (category: MenuCategoryId) => void;
}

export function MenuCategoryNav({
  categories,
  activeCategory,
  onSelectCategory,
}: MenuCategoryNavProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  useEffect(() => {
    const container = scrollContainerRef.current;
    const activeButton = buttonRefs.current.get(activeCategory);
    if (!container || !activeButton) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();

    const buttonCenter =
      buttonRect.left -
      containerRect.left +
      container.scrollLeft +
      buttonRect.width / 2;
    const rawTargetLeft = buttonCenter - containerRect.width / 2;
    const maxScrollLeft = Math.max(
      0,
      container.scrollWidth - container.clientWidth
    );
    const targetLeft = Math.min(maxScrollLeft, Math.max(0, rawTargetLeft));

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    container.scrollTo({
      left: targetLeft,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [activeCategory, categories]);

  return (
    <nav
      aria-label="Menu categories"
      className="border-b border-border-subtle bg-bg-primary/95"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={scrollContainerRef}
          className="flex gap-2 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  if (el) {
                    buttonRefs.current.set(category.id, el);
                  } else {
                    buttonRefs.current.delete(category.id);
                  }
                }}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 sm:text-sm",
                  isActive
                    ? "border-accent bg-accent text-text-inverse shadow-sm"
                    : "border-border-subtle bg-surface-card text-text-secondary hover:border-border-default hover:text-text-primary"
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
