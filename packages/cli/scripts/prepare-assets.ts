import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tuyaUiTailwindPreset } from "@tuya-ui/tokens/tailwind-preset";

const __dirname = dirname(fileURLToPath(import.meta.url));
const cliRoot = join(__dirname, "..");
const assetsDir = join(cliRoot, "assets");
mkdirSync(assetsDir, { recursive: true });

const tokensCssSource = join(cliRoot, "..", "tokens", "dist", "tokens.css");
if (!existsSync(tokensCssSource)) {
  throw new Error(
    `Missing ${tokensCssSource}. Run "pnpm --filter @tuya-ui/tokens build" before building the CLI.`,
  );
}
copyFileSync(tokensCssSource, join(assetsDir, "tokens.css"));

writeFileSync(
  join(assetsDir, "tailwind-preset.json"),
  JSON.stringify(tuyaUiTailwindPreset.theme.extend, null, 2),
  "utf8",
);

const registrySource = join(cliRoot, "..", "components", "dist", "registry.json");
if (!existsSync(registrySource)) {
  throw new Error(
    `Missing ${registrySource}. Run "pnpm --filter @tuya-ui/components generate:registry" before building the CLI.`,
  );
}
copyFileSync(registrySource, join(assetsDir, "registry.json"));

console.log(`Prepared CLI assets in ${assetsDir}`);
