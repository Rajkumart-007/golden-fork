/**
 * Cubic-bezier easing curves for CSS transitions and future motion drivers.
 */
export const EASING_CURVES = {
  /** Smooth deceleration for UI reveals, sheets, and modals */
  luxuryOut: "cubic-bezier(0.22, 1, 0.36, 1)",
  /** Balanced ease for state toggles and hover interactions */
  smoothInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  /** Gentle acceleration for exit transitions */
  subtleIn: "cubic-bezier(0.4, 0, 1, 1)",
} as const;

export const EASING_TUPLES = {
  luxuryOut: [0.22, 1, 0.36, 1] as const,
  smoothInOut: [0.4, 0, 0.2, 1] as const,
  subtleIn: [0.4, 0, 1, 1] as const,
} as const;

export type EasingKey = keyof typeof EASING_CURVES;
