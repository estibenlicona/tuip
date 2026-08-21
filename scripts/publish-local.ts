import { execSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

/**
 * Builds @tuya-ui/tokens and @tuya-ui/components and packs the latter into a
 * .tgz other local projects can install directly — no npm registry, no
 * private registry, nothing to publish. Rerun this after any change you want
 * a consumer project to pick up.
 */
const root = process.cwd();
const outDir = join(root, ".local-packages");
mkdirSync(outDir, { recursive: true });

for (const file of readdirSync(outDir)) {
  if (file.endsWith(".tgz")) rmSync(join(outDir, file));
}

console.log("Building @tuya-ui/tokens...");
execSync("pnpm --filter @tuya-ui/tokens run build", { stdio: "inherit", cwd: root });

console.log("Building @tuya-ui/components...");
execSync("pnpm --filter @tuya-ui/components run build", { stdio: "inherit", cwd: root });

console.log("Packing @tuya-ui/components...");
execSync(`pnpm pack --pack-destination "${outDir}"`, {
  stdio: "inherit",
  cwd: join(root, "packages/components"),
});

console.log("Packing @tuya-ui/tokens...");
execSync(`pnpm pack --pack-destination "${outDir}"`, {
  stdio: "inherit",
  cwd: join(root, "packages/tokens"),
});


const tgz = readdirSync(outDir).find((file) => file.endsWith(".tgz"));
if (!tgz) throw new Error("pnpm pack no generó ningún .tgz en " + outDir);

const tgzPath = join(outDir, tgz);
console.log(`\nListo: ${tgzPath}`);
console.log("\nEn el otro proyecto local, instalalo con:\n");
console.log(`  npm install "${tgzPath}"`);
console.log(`  # o con pnpm: pnpm add "${tgzPath}"`);
console.log(`  # o con yarn: yarn add "${tgzPath}"`);
console.log("\nDespués de cambiar algo acá, volvé a correr `pnpm run publish:local` y repetí el install.");
