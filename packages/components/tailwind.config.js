import { tuyaUiTailwindPreset } from "@tuya-ui/tokens/tailwind-preset";

/** @type {import('tailwindcss').Config} */
export default {
  presets: [tuyaUiTailwindPreset],
  content: ["./src/**/*.{ts,tsx}"],
  // Tokens meant for app-level consumers rather than any tuip component itself
  // — content-scanning only sees classes written inside this package's own
  // src/, so a class with no in-repo user here would otherwise get purged
  // from the published stylesheet before an app ever gets to use it.
  //
  // The type scale belongs here wholesale rather than style by style: it is a
  // closed, named set meant to be consumed by screens, and which of its steps
  // a component in this package happens to use is unrelated to which ones an
  // app needs. `metric` is the case that exposed this — a style defined for
  // summary cards, which live in apps, so nothing here would ever reference it.
  safelist: [
    "bg-neutral-canvas",
    "text-display",
    "text-heading-lg",
    "text-heading-md",
    "text-body",
    "text-body-sm",
    "text-label",
    "text-metric",
  ],
};
