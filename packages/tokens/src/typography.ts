/**
 * IBM Plex Sans carries the whole interface, numbers included: open shapes that
 * hold up at 12px in a dense table, and enough weights to build hierarchy
 * without turning generic. IBM Plex Mono is reserved for literal strings — IDs,
 * branches, code — where fixed width actually means something.
 *
 * The system serves both itself rather than assuming they are installed; the
 * stacks below name a fallback only for the moment before the fonts load.
 */
export const fontFamily = {
  sans: '"IBM Plex Sans", system-ui, -apple-system, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, "SFMono-Regular", Consolas, monospace',
} as const;

/** Three weights in use: body, interface emphasis, and titles. */
export const fontWeight = {
  regular: "400",
  medium: "500",
  semibold: "600",
} as const;

export interface TextStyle {
  fontSize: string;
  lineHeight: string;
  fontWeight: string;
  letterSpacing?: string;
}

/**
 * The system's type scale: seven styles, and no eighth. A screen that seems to
 * need a size this scale does not have almost always has a hierarchy problem
 * rather than a missing step — the fix is to change level, not to invent a size.
 *
 * Each style bundles size, leading and weight, so they cannot be combined into
 * a pairing nobody approved.
 */
export const textStyle = {
  /** Screen title. One per view, top left. */
  display: { fontSize: "34px", lineHeight: "40px", fontWeight: fontWeight.semibold },
  /** Section, or panel title. */
  headingLg: { fontSize: "24px", lineHeight: "32px", fontWeight: fontWeight.semibold },
  /** Card title. */
  headingMd: { fontSize: "18px", lineHeight: "26px", fontWeight: fontWeight.semibold },
  /**
   * The default: paragraphs, table cells, form values. 16px because the readers
   * include occasional and external users — this is not optimised for the expert.
   */
  body: { fontSize: "16px", lineHeight: "26px", fontWeight: fontWeight.regular },
  /** Help text, metadata, content inside compact tables. */
  bodySm: { fontSize: "14px", lineHeight: "22px", fontWeight: fontWeight.regular },
  /** Column heading and other small caps rubrics. */
  label: {
    fontSize: "12px",
    lineHeight: "16px",
    fontWeight: fontWeight.semibold,
    letterSpacing: "0.09em",
  },
} as const satisfies Record<string, TextStyle>;

/**
 * Business figures. Tabular numerals give every digit the same width, so a
 * column of numbers compares vertically at a glance — which is the whole reason
 * one would otherwise reach for a monospaced family, without the terminal look
 * that comes with it.
 */
export const numeric = {
  fontVariantNumeric: "tabular-nums",
} as const;
