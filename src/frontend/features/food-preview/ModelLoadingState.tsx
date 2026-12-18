"use client";

export interface ModelLoadingStateProps {
  dishName: string;
}

export function ModelLoadingState({ dishName }: ModelLoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-bg-primary/90 px-6 text-center backdrop-blur-xs"
    >
      <div className="relative flex h-14 w-14 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-spin rounded-full border-2 border-border-accent border-t-accent-hover"
        />
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full bg-accent"
        />
      </div>
      <div className="space-y-1">
        <p className="text-label-uppercase text-accent">Preparing 3D Plate</p>
        <p className="text-xs text-text-secondary">
          Loading interactive model for {dishName}...
        </p>
      </div>
    </div>
  );
}
