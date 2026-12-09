export const MOTION_DURATIONS = {
  micro: 0.22,
  ui: 0.34,
  reveal: 0.78,
  hero: 1.1,
  opening: 1.45,
} as const;

export const MOTION_EASE = {
  editorial: 'power3.out',
  curtain: 'power3.inOut',
  linear: 'none',
} as const;

export const MOTION_LIMITS = {
  heroPointerPx: 6,
  magneticButtonPx: 4,
} as const;

export const OPENING_SESSION_KEY = 'harihara_brand_opening_seen';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointerDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}
