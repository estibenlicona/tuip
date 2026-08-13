import {
  borderWidth,
  breakpoint,
  color,
  controlHeight,
  focusRing,
  layer,
  maxWidth,
  overlayWidth,
  radius,
  shadow,
  spaceAlias,
  spacing,
  touchTarget,
  typography,
} from "./tokens";
import { toKebabCase } from "./css-var-name";

/**
 * One map per colour property instead of a single shared `colors` theme. The
 * shared theme forced the property into every key, so a background utility read
 * `bg-background-neutral-default`; keyed per property, the same token is
 * `bg-neutral-default` and the utility matches the variable that backs it
 * (`--color-bg-neutral-default`) segment for segment.
 */
function propertyVars(property: "bg" | "text" | "border" | "icon", group: unknown) {
  function walk(pathSegments: string[], value: unknown): Array<[string, string]> {
    if (typeof value === "string") {
      const path = pathSegments.map(toKebabCase).join("-");
      return [[path, `var(--color-${property}-${path})`]];
    }
    if (typeof value === "object" && value !== null) {
      return Object.entries(value).flatMap(([key, nested]) => walk([...pathSegments, key], nested));
    }
    return [];
  }
  return Object.fromEntries(walk([], group));
}

/**
 * Each style of the scale becomes one utility (`text-display`, `text-body-sm`)
 * rather than three classes that can be combined into a pairing the scale never
 * defined — Tailwind's `fontSize` accepts exactly the shape a style already has.
 */
function fontSizeScale() {
  return Object.fromEntries(
    Object.entries(typography.textStyle).map(([name, style]) => [
      toKebabCase(name),
      [
        style.fontSize,
        {
          lineHeight: style.lineHeight,
          fontWeight: style.fontWeight,
          ...("letterSpacing" in style ? { letterSpacing: style.letterSpacing } : {}),
        },
      ],
    ]),
  );
}

/**
 * Tailwind preset mapping Tuya CA semantic design tokens to utility classes
 * (e.g. `bg-brand-bold`, `text-neutral-default`) backed by
 * the CSS Variables emitted by `@tuya-ui/tokens/css`. Only the semantic
 * layer is exposed here — primitives are never Tailwind utilities.
 */
export const tuyaUiTailwindPreset = {
  theme: {
    /**
     * Replaces Tailwind's size scale rather than extending it. Extending would
     * leave `text-sm`, `text-xs` and the rest resolving to Tailwind's own
     * values, so the scale would be closed in the documentation and open in
     * practice — and the first person in a hurry would reach for the size that
     * still worked.
     */
    fontSize: fontSizeScale(),
    extend: {
      backgroundColor: propertyVars("bg", color.light.background),
      textColor: propertyVars("text", color.light.text),
      borderColor: propertyVars("border", color.light.border),
      // Icons inherit `currentColor`, so the icon role reaches them through
      // text utilities; fill and stroke are here for the rare standalone case.
      fill: propertyVars("icon", color.light.icon),
      stroke: propertyVars("icon", color.light.icon),
      // Kept so `ring-`, `divide-` and `outline-` utilities still resolve.
      colors: propertyVars("border", color.light.border),
      fontFamily: {
        sans: typography.fontFamily.sans.split(", "),
        mono: typography.fontFamily.mono.split(", "),
      },
      fontWeight: typography.fontWeight,
      /**
       * Both the scale and the aliases. The alias is what laying out should
       * reach for (`p-inset`, `gap-stack`), and the numbered step stays
       * available for the cases that genuinely need a specific value.
       */
      spacing: { ...spacing, ...spaceAlias },
      borderRadius: radius,
      borderWidth,
      boxShadow: shadow,
      screens: breakpoint,
      zIndex: layer,
      maxWidth,
      // Named overlay widths (`w-modal-sm`, `w-drawer-lg`, ...) so a
      // component picks the step it needs instead of an arbitrary pixel
      // value — the same reasoning as `maxWidth`, one level narrower.
      width: Object.fromEntries(
        Object.entries(overlayWidth).map(([name, value]) => [toKebabCase(name), value]),
      ),
      height: controlHeight,
      // A field whose content can wrap (a combobox's chips) needs a floor, not
      // a fixed height — the same control-height steps, applied as a minimum.
      minHeight: { ...controlHeight, touch: touchTarget },
      // The focus ring comes from the token, so every control shows the same
      // one instead of each hardcoding a width that happens to match today.
      ringWidth: { focus: focusRing.width },
      ringOffsetWidth: { focus: focusRing.offset },
    },
  },
};

export default tuyaUiTailwindPreset;
