import { EASING_CURVES } from "./easings";
import { ANIMATION_DURATION_MS } from "./timings";

export interface TransitionPreset {
  readonly durationMs: number;
  readonly easing: string;
  readonly cssValue: string;
}

function createTransitionPreset(
  durationMs: number,
  easing: string
): TransitionPreset {
  return {
    durationMs,
    easing,
    cssValue: `${durationMs}ms ${easing}`,
  };
}

/**
 * Reusable transition presets for consistent motion across UI primitives.
 */
export const TRANSITION_PRESETS = {
  micro: createTransitionPreset(
    ANIMATION_DURATION_MS.fast,
    EASING_CURVES.smoothInOut
  ),
  standard: createTransitionPreset(
    ANIMATION_DURATION_MS.normal,
    EASING_CURVES.luxuryOut
  ),
  panel: createTransitionPreset(
    ANIMATION_DURATION_MS.slow,
    EASING_CURVES.luxuryOut
  ),
  editorial: createTransitionPreset(
    ANIMATION_DURATION_MS.deliberate,
    EASING_CURVES.luxuryOut
  ),
} as const;

export type TransitionPresetKey = keyof typeof TRANSITION_PRESETS;
