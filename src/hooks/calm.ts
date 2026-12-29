/** The visitor asked their system for less motion. Asked at the moment of moving, so it needs no re-render. */
export const calm = () =>
  typeof window !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
