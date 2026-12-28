/**
 * KADRA Signature Motion Language: "Aperture & Tension"
 * Centralized easing curves, springs, and viewport triggers reused across
 * Framer Motion and GSAP choreography.
 */

export const EASE_APERTURE = [0.16, 1, 0.3, 1] as const;
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_SHARP = [0.76, 0, 0.24, 1] as const;

export const SPRING_MAGNETIC = {
  type: "spring" as const,
  stiffness: 260,
  damping: 22,
  mass: 0.6,
};

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
  mass: 0.75,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: "some" as const,
};

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.getAttribute("data-reduced-motion") === "true") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
