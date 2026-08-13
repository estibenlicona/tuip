import { tuyaUiTailwindPreset } from "@tuya-ui/tokens/tailwind-preset";

/** @type {import('tailwindcss').Config} */
export default {
  presets: [tuyaUiTailwindPreset],
  content: ["./index.html", "./src/**/*.{ts,tsx}", "../../packages/components/src/**/*.tsx"],
};
