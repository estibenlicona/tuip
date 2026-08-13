import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { loadTailwindPresetExtend, loadTokensCss } from "../registry";
import {
  DEFAULT_CONFIG,
  isInitialized,
  resolveWithinProject,
  writeProjectConfig,
  type ProjectConfig,
} from "../project-config";

const TAILWIND_CANDIDATES = [
  "tailwind.config.js",
  "tailwind.config.cjs",
  "tailwind.config.mjs",
  "tailwind.config.ts",
];

function findExistingTailwindConfig(cwd: string): string | undefined {
  return TAILWIND_CANDIDATES.map((file) => join(cwd, file)).find((path) => existsSync(path));
}

function writeFileEnsuringDir(path: string, content: string) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, "utf8");
}

export function runInit(cwd: string): void {
  if (isInitialized(cwd)) {
    console.log("tuip is already initialized in this project (tuip.json found).");
    console.log("Delete tuip.json first if you want to re-run initialization from scratch.");
    return;
  }

  const config: ProjectConfig = { ...DEFAULT_CONFIG };

  // Both destinations are checked before either is written. Today they come
  // from DEFAULT_CONFIG and cannot escape, but the check is what keeps that
  // true if init ever starts reading a project-supplied path.
  const tokensCss = resolveWithinProject(cwd, config.tokensCssPath);
  const tailwindConfig = resolveWithinProject(cwd, config.tailwindConfigPath);
  const rejected = [tokensCss, tailwindConfig].filter(
    (destination): destination is { error: string } => "error" in destination,
  );

  if (rejected.length > 0) {
    console.error("Refusing to write outside the project. Nothing was written.");
    for (const entry of rejected) console.error(`  - ${entry.error}`);
    process.exitCode = 1;
    return;
  }

  writeFileEnsuringDir((tokensCss as { path: string }).path, loadTokensCss());
  console.log(`Created ${config.tokensCssPath}`);

  const existingTailwindConfig = findExistingTailwindConfig(cwd);
  const presetExtend = loadTailwindPresetExtend();

  if (existingTailwindConfig) {
    console.log(`Found existing ${existingTailwindConfig}.`);
    console.log(
      "tuip did not modify it automatically. Merge the following into your theme.extend:",
    );
    console.log(JSON.stringify(presetExtend, null, 2));
  } else {
    const tailwindConfigContent = `/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: ${JSON.stringify(presetExtend, null, 2)},
  },
  plugins: [],
};
`;
    writeFileSync((tailwindConfig as { path: string }).path, tailwindConfigContent, "utf8");
    console.log(`Created ${config.tailwindConfigPath}`);
  }

  writeProjectConfig(cwd, config);
  console.log("\ntuip initialized. Import the tokens stylesheet in your app entry point:");
  console.log(`  import "./${config.tokensCssPath.replace(/^src\//, "")}";`);
  console.log('\nMake sure your tsconfig/jsconfig defines the "@/*" -> "./src/*" path alias,');
  console.log("used by components added via `tuip add`.");
}
