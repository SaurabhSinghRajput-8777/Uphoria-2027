export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
