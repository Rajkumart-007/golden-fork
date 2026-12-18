/**
 * Standardized animation durations (in milliseconds and seconds)
 * tuned for a calm, refined luxury dining interface.
 */
export const ANIMATION_DURATION_MS = {
  instant: 100,
  fast: 150,
  normal: 240,
  slow: 380,
  deliberate: 520,
} as const;

export const ANIMATION_DURATION_S = {
  instant: 0.1,
  fast: 0.15,
  normal: 0.24,
  slow: 0.38,
  deliberate: 0.52,
} as const;

export const STAGGER_DELAY_S = {
  tight: 0.03,
  normal: 0.05,
  relaxed: 0.08,
} as const;

export type AnimationDurationKey = keyof typeof ANIMATION_DURATION_MS;
