import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  semanticColorsLight,
  semanticColorsDark,
  identityColorsLight,
  identityColorsDark,
  identityColorNames,
  accentColors,
  accentColorNames,
  type SemanticColorPalette,
  type IdentityColorPalette,
  type AccentColorPalette,
} from "../src/tokens";
import { flattenTokens } from "../src/css-var-name";
import { contrastRatio } from "../src/wcag-contrast";

const __dirname = dirname(fileURLToPath(import.meta.url));
const cssPath = join(__dirname, "..", "dist", "tokens.css");
const css = readFileSync(cssPath, "utf8");

let failures = 0;

function checkCssInSync(label: string, pairs: Array<[string, string]>) {
  for (const [name, value] of pairs) {
    const expected = `${name}: ${value};`;
    if (!css.includes(expected)) {
      failures++;
      console.error(`[${label}] Missing or stale token in generated CSS: ${expected}`);
    }
  }
}

checkCssInSync("color/light", flattenTokens(["color"], semanticColorsLight));
checkCssInSync("color/dark", flattenTokens(["color"], semanticColorsDark));
checkCssInSync("accent", flattenTokens(["color", "accent"], accentColors));

interface ContrastCheck {
  label: string;
  text: string;
  background: string;
  minRatio: number;
}

const STATUS_ROLES = ["danger", "warning", "success", "info", "discovery"] as const;

/**
 * Explicit allowlist of text/background pairings actually used by Tuya UI
 * components. Not exhaustive over every semantic combination on purpose —
 * see design.md, "Verificación de contraste WCAG AA".
 */
function buildContrastChecks(mode: "light" | "dark", colors: SemanticColorPalette): ContrastCheck[] {
  return [
    {
      label: `${mode}: body text on page background`,
      text: colors.text.neutral.default,
      background: colors.background.neutral.default,
      minRatio: 4.5,
    },
    {
      label: `${mode}: subtle text on page background`,
      text: colors.text.neutral.subtle,
      background: colors.background.neutral.default,
      minRatio: 4.5,
    },
    {
      label: `${mode}: subtlest text on page background (UI-scale text)`,
      text: colors.text.neutral.subtlest,
      background: colors.background.neutral.default,
      minRatio: 3,
    },
    {
      label: `${mode}: link/brand text on page background`,
      text: colors.text.brand.default,
      background: colors.background.neutral.default,
      minRatio: 4.5,
    },
    {
      label: `${mode}: danger text on page background`,
      text: colors.text.danger.default,
      background: colors.background.neutral.default,
      minRatio: 4.5,
    },
    {
      label: `${mode}: primary button label on brand.bold background`,
      text: colors.text.brand.onBold,
      background: colors.background.brand.bold,
      minRatio: 4.5,
    },
    {
      label: `${mode}: danger badge label on danger.bold background`,
      text: colors.text.danger.onBold,
      background: colors.background.danger.bold,
      minRatio: 4.5,
    },
    {
      label: `${mode}: destructive button label on danger.bold hover background`,
      text: colors.text.danger.onBold,
      background: colors.background.danger.boldHover,
      minRatio: 4.5,
    },
    {
      label: `${mode}: destructive button label on danger.bold pressed background`,
      text: colors.text.danger.onBold,
      background: colors.background.danger.boldPressed,
      minRatio: 4.5,
    },
    {
      label: `${mode}: success badge label on success.bold background`,
      text: colors.text.success.onBold,
      background: colors.background.success.bold,
      minRatio: 4.5,
    },
    {
      label: `${mode}: warning badge label on warning.bold background`,
      text: colors.text.warning.onBold,
      background: colors.background.warning.bold,
      minRatio: 4.5,
    },
    {
      label: `${mode}: discovery badge label on discovery.bold background`,
      text: colors.text.discovery.onBold,
      background: colors.background.discovery.bold,
      minRatio: 4.5,
    },
    {
      label: `${mode}: info text on page background`,
      text: colors.text.info.default,
      background: colors.background.neutral.default,
      minRatio: 4.5,
    },
    {
      label: `${mode}: info badge label on info.bold background`,
      text: colors.text.info.onBold,
      background: colors.background.info.bold,
      minRatio: 4.5,
    },

    /**
     * A status role on its own tint — the chip, the callout, the table cell.
     * This is the pairing the definition documents for all five roles, and the
     * one the previous palette never checked: warning sat at 4.44:1 on its own
     * tint for as long as nobody measured it.
     */
    ...STATUS_ROLES.map((role) => ({
      label: `${mode}: ${role} text on ${role}.subtle background`,
      text: colors.text[role].default,
      background: colors.background[role].subtle,
      minRatio: 4.5,
    })),

    /** Selection and active-row surfaces carry ordinary body text. */
    {
      label: `${mode}: body text on selected background`,
      text: colors.text.neutral.default,
      background: colors.background.neutral.selected,
      minRatio: 4.5,
    },
    {
      label: `${mode}: brand text on selected background`,
      text: colors.text.brand.default,
      background: colors.background.neutral.selected,
      minRatio: 4.5,
    },

    /**
     * Non-text contrast. The definition sets the floor for borders and icons at
     * 3:1 against the adjacent background, and the focus ring has to clear it
     * on every surface it can land on.
     */
    {
      label: `${mode}: focus ring against page background`,
      text: colors.border.neutral.focus,
      background: colors.background.neutral.default,
      minRatio: 3,
    },
    {
      label: `${mode}: focus ring against subtle background`,
      text: colors.border.neutral.focus,
      background: colors.background.neutral.subtle,
      minRatio: 3,
    },
    {
      label: `${mode}: bold border against page background`,
      text: colors.border.neutral.bold,
      background: colors.background.neutral.default,
      minRatio: 3,
    },
    {
      label: `${mode}: neutral icon against page background`,
      text: colors.icon.neutral.default,
      background: colors.background.neutral.default,
      minRatio: 3,
    },
    {
      label: `${mode}: header text on subtlest background`,
      text: colors.text.neutral.default,
      background: colors.background.neutral.subtlest,
      minRatio: 4.5,
    },

    /** Switch: the white thumb has to read against its track in both states. */
    {
      label: `${mode}: switch thumb against switch track (off)`,
      text: colors.background.neutral.default,
      background: colors.background.neutral.strong,
      minRatio: 3,
    },
    {
      label: `${mode}: switch thumb against switch track (on)`,
      text: colors.background.neutral.default,
      background: colors.background.brand.bold,
      minRatio: 3,
    },
  ];
}

/**
 * Las iniciales del avatar son texto pequeño (12px), así que el par de cada
 * color de identidad debe llegar al mínimo de texto normal, no al de texto
 * grande.
 *
 * Los dos modos dan números distintos: el claro usa el tono vivo diluido al 7%
 * como fondo y el oscuro lo usa entero, así que no alcanza con verificar uno
 * solo. Es también el chequeo que atrapa un `LIGHT_FILL_STRENGTH` subido de
 * más, que junta el fondo con el texto hasta volverlo ilegible.
 */
function buildIdentityContrastChecks(
  mode: "light" | "dark",
  colors: IdentityColorPalette,
): ContrastCheck[] {
  return identityColorNames.map((name) => ({
    label: `${mode}: avatar initials on ${name} fill`,
    text: colors.text[name],
    background: colors.background[name],
    minRatio: 4.5,
  }));
}

/**
 * Un matiz de acento no trae superficie propia: tiñe segmentos que se apoyan en
 * lo que sea que haya debajo. Así que no alcanza con medirlo contra una
 * superficie elegida como representativa — se lo mide contra **todas** las que
 * el sistema puede poner debajo de la pieza, y un matiz que sólo pasara sobre
 * el fondo más favorable no estaría verificado.
 *
 * Las cuatro son las que un listado produce: la superficie de la fila, el
 * lienzo de la página, la fila seleccionada (que en tema claro lleva el tinte
 * de marca, el fondo más oscuro de los tres claros) y la fila en tema oscuro.
 * El piso es 3:1, el de un componente de interfaz: los segmentos son gráficos,
 * no texto.
 *
 * El aro del segmento vacío entra al mismo barrido. Su color es el borde neutro
 * fuerte, que ya cambia solo entre temas, pero el par contra cada superficie
 * sigue siendo lo que hay que medir.
 */
interface AccentSurface {
  label: string;
  value: string;
  /** El aro del segmento vacío toma el borde neutro del tema de esa superficie. */
  ring: string;
}

const ACCENT_SURFACES: AccentSurface[] = [
  {
    label: "row surface (light)",
    value: semanticColorsLight.background.neutral.default,
    ring: semanticColorsLight.border.neutral.bold,
  },
  {
    label: "page canvas (light)",
    value: semanticColorsLight.background.neutral.subtlest,
    ring: semanticColorsLight.border.neutral.bold,
  },
  {
    label: "selected row (light)",
    value: semanticColorsLight.background.neutral.selected,
    ring: semanticColorsLight.border.neutral.bold,
  },
  {
    label: "row surface (dark)",
    value: semanticColorsDark.background.neutral.default,
    ring: semanticColorsDark.border.neutral.bold,
  },
];

function buildAccentContrastChecks(colors: AccentColorPalette): ContrastCheck[] {
  return ACCENT_SURFACES.flatMap((surface) => [
    ...accentColorNames.map((name) => ({
      label: `accent ${name} filled segment on ${surface.label}`,
      text: colors[name].fill,
      background: surface.value,
      minRatio: 3,
    })),
    {
      label: `empty segment ring on ${surface.label}`,
      text: surface.ring,
      background: surface.value,
      minRatio: 3,
    },
  ]);
}

for (const check of [
  ...buildContrastChecks("light", semanticColorsLight),
  ...buildContrastChecks("dark", semanticColorsDark),
  ...buildIdentityContrastChecks("light", identityColorsLight),
  ...buildIdentityContrastChecks("dark", identityColorsDark),
  ...buildAccentContrastChecks(accentColors),
]) {
  const ratio = contrastRatio(check.text, check.background);
  if (ratio < check.minRatio) {
    failures++;
    console.error(
      `[contrast] ${check.label}: ${ratio.toFixed(2)}:1 (needs >= ${check.minRatio}:1) — text ${check.text} on ${check.background}`,
    );
  } else {
    console.log(`[contrast] ${check.label}: ${ratio.toFixed(2)}:1 OK`);
  }
}

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}

console.log("\nAll tokens are reflected in the generated CSS and pass WCAG AA contrast checks.");
