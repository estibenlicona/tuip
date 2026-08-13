/**
 * Single source of truth for Tuya CA brand design tokens, following a
 * two-layer architecture (primitives -> semantic) equivalent to Atlassian
 * Design Tokens. Components only ever consume the semantic layer.
 */

import { primitives } from "./primitives";
import { semanticColorsDark, semanticColorsLight } from "./semantic-colors";
import { fontFamily, fontWeight, numeric, textStyle } from "./typography";
import { shadow } from "./shadow";
import { elevationDark, elevationLight } from "./elevation";
import { motion } from "./motion";
import { borderWidth, focusRing } from "./border";
import {
  breakpoint,
  breakpointBehaviour,
  controlHeight,
  layer,
  maxWidth,
  overlayWidth,
  shell,
  touchTarget,
} from "./layout";

export { primitives } from "./primitives";
export { semanticColorsLight, semanticColorsDark } from "./semantic-colors";
export type { SemanticColorPalette } from "./semantic-colors";
export type { PrimitivePalette } from "./primitives";
export { textStyle, numeric } from "./typography";
export type { TextStyle } from "./typography";
export { elevationLight, elevationDark } from "./elevation";
export type { ElevationPalette } from "./elevation";
export { motion } from "./motion";
export { borderWidth, focusRing } from "./border";
export {
  breakpoint,
  breakpointBehaviour,
  controlHeight,
  layer,
  maxWidth,
  overlayWidth,
  shell,
  touchTarget,
} from "./layout";
export { shadow } from "./shadow";

/** Semantic color tokens, keyed by mode. This is what components consume. */
export const color = {
  light: semanticColorsLight,
  dark: semanticColorsDark,
} as const;

// The primitive palette is theme-independent and re-exported above; the dark
// theme is a different assignment of it, made in the semantic layer.

export const typography = {
  fontFamily,
  fontWeight,
  textStyle,
  numeric,
} as const;

/**
 * The spacing scale: a 4px base, every step a multiple, no intermediate values.
 * This is the inventory — what to reach for is the alias below.
 */
export const spacing = {
  100: "4px",
  200: "8px",
  300: "12px",
  400: "16px",
  500: "24px",
  600: "32px",
  700: "48px",
  800: "64px",
  900: "96px",
} as const;

/**
 * A number does not say when to use it; the alias does. Laying out means
 * picking the relationship, not the pixel — which is also what lets the whole
 * system's rhythm be recalibrated without touching a single screen.
 *
 * The rule that settles most doubts: space communicates belonging, so the gap
 * inside a group is always smaller than the gap between groups. When they are
 * equal, nobody can tell where one idea ends.
 */
export const spaceAlias = {
  /** Touching: a status dot and its text, a digit and its unit. */
  hug: spacing[100],
  /** Within a row: icon and label inside a button, buttons of a group. */
  inline: spacing[200],
  /** Between parts of one component: a label and its field. */
  stack: spacing[300],
  /** Between related siblings: two fields of the same block. */
  group: spacing[400],
  /** Inner padding of cards, panels, modals, comfortable table cells. */
  inset: spacing[500],
  /** Between distinct blocks of one section. */
  block: spacing[600],
  /** Between sections. The jump that says "another topic starts here". */
  section: spacing[700],
  /** Air between the top bar and the page header. */
  pageTop: spacing[800],
  /** Bottom close, so the last block is not stuck to the end of the scroll. */
  pageBottom: spacing[900],
} as const;

/**
 * Contained corners: heavy rounding reads as consumer software rather than as a
 * tool. The difference in radius already hints at what is clickable.
 */
export const radius = {
  none: "0px",
  /** Controls and fields. */
  control: "3px",
  /** Cards, modals and menus. */
  surface: "6px",
  /** Chips and avatars only — never a control. */
  pill: "9999px",
} as const;

export const elevation = {
  light: elevationLight,
  dark: elevationDark,
} as const;

export const tokens = {
  color,
  primitives,
  typography,
  spacing,
  spaceAlias,
  radius,
  shadow,
  breakpoint,
  elevation,
  motion,
  borderWidth,
  focusRing,
  controlHeight,
  touchTarget,
  maxWidth,
  overlayWidth,
  shell,
  layer,
} as const;

export type ColorMode = "light" | "dark";
export type Tokens = typeof tokens;
