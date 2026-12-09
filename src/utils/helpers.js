export const isTouchDevice = () =>
  window.matchMedia("(hover: none), (pointer: coarse)").matches;

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const lerp = (start, end, t) => start + (end - start) * t;

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/**
 * Runs `fn` once the DOM is ready.
 */
export const onReady = (fn) => {
  if (document.readyState !== "loading") {
    fn();
  } else {
    document.addEventListener("DOMContentLoaded", fn);
  }
};
