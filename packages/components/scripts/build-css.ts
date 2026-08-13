import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const packageRoot = join(__dirname, "..");
const outDir = join(packageRoot, "dist");
mkdirSync(outDir, { recursive: true });

const tokensCssPath = join(packageRoot, "../tokens/dist/tokens.css");
const utilitiesInput = join(outDir, ".tailwind-input.css");
const utilitiesOutput = join(outDir, ".tailwind-output.css");

// Generated in isolation from `@tuya-ui/tokens/css` (concatenated below) so the
// Tailwind CLI never needs to resolve a workspace package's subpath export —
// its bundled postcss-import only understands relative/file imports.
writeFileSync(utilitiesInput, "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n");

execSync(
  `npx tailwindcss -c tailwind.config.js -i "${utilitiesInput}" -o "${utilitiesOutput}" --minify`,
  { cwd: packageRoot, stdio: "inherit" },
);

const tokensCss = readFileSync(tokensCssPath, "utf8");
const utilitiesCss = readFileSync(utilitiesOutput, "utf8");
writeFileSync(join(outDir, "styles.css"), `${tokensCss}\n${utilitiesCss}`);

rmSync(utilitiesInput);
rmSync(utilitiesOutput);

console.log("Generated dist/styles.css");
