"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@frontend/utils/cn";
import { IconButton } from "./IconButton";

export type DrawerSide = "bottom" | "right" | "left";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  side?: DrawerSide;
  title?: string;
  description?: string;
  closeLabel?: string;
  children: ReactNode;
  className?: string;
}

const PANEL_POSITION_CLASSES: Record<DrawerSide, string> = {
  bottom:
    "animate-drawer-bottom inset-x-0 bottom-0 max-h-[88dvh] w-full rounded-t-xl border-t border-border-default",
  right:
    "animate-drawer-right inset-y-0 right-0 h-full w-full max-w-md border-l border-border-default",
  left:
    "animate-drawer-left inset-y-0 left-0 h-full w-full max-w-md border-r border-border-default",
};

export function Drawer({
  isOpen,
  onClose,
  side = "bottom",
  title,
  description,
  closeLabel = "Close drawer",
  children,
  className,
}: DrawerProps) {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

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
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descriptionId : undefined}
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        className={cn(
          "fixed z-10 flex flex-col bg-surface-card p-5 shadow-elevated focus:outline-none sm:p-6",
          PANEL_POSITION_CLASSES[side],
          className
        )}
      >
        {side === "bottom" ? (
          <div
            className="mx-auto mb-4 h-1 w-10 shrink-0 rounded-full bg-border-strong"
            aria-hidden="true"
          />
        ) : null}

        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="space-y-1">
            {title ? (
              <h2
                id={titleId}
                className="text-heading-md font-display text-text-primary"
              >
                {title}
              </h2>
            ) : null}
            {description ? (
              <p id={descriptionId} className="text-sm text-text-secondary">
                {description}
              </p>
            ) : null}
          </div>

          <IconButton
            aria-label={closeLabel}
            variant="ghost"
            size="sm"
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
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
