export const borderWidth = {
  default: "1px",
  bold: "2px",
} as const;

/**
 * The focus ring, defined once here so every control shows the same one instead
 * of each resolving it on its own. Its colour is the brand border token, which
 * is where the brand red keeps its role on a surface that carries no text.
 */
export const focusRing = {
  width: borderWidth.bold,
  /** Gap between the control's edge and the ring. */
  offset: "2px",
} as const;
