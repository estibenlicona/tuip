import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export interface RegistryFile {
  target: string;
  content: string;
}

export interface RegistryComponent {
  name: string;
  category: string;
  description: string;
  dependencies: string[];
  npmDependencies: string[];
  files: RegistryFile[];
}

const __dirname = dirname(fileURLToPath(import.meta.url));

/** Assets ship next to dist/ inside the published package (see package.json "files"). */
function assetPath(name: string): string {
  return join(__dirname, "..", "assets", name);
}

export function loadRegistry(): RegistryComponent[] {
  const raw = readFileSync(assetPath("registry.json"), "utf8");
  return JSON.parse(raw) as RegistryComponent[];
}

export function loadTokensCss(): string {
  return readFileSync(assetPath("tokens.css"), "utf8");
}

export function loadTailwindPresetExtend(): unknown {
  const raw = readFileSync(assetPath("tailwind-preset.json"), "utf8");
  return JSON.parse(raw);
}

export function findComponent(
  registry: RegistryComponent[],
  name: string,
): RegistryComponent | undefined {
  return registry.find((component) => component.name === name);
}

/** Resolves a component and every internal dependency it transitively needs, deduplicated. */
export function resolveWithDependencies(
  registry: RegistryComponent[],
  names: string[],
): RegistryComponent[] {
  const resolved = new Map<string, RegistryComponent>();
  const visit = (name: string) => {
    if (resolved.has(name)) return;
    const component = findComponent(registry, name);
    if (!component) return;
    resolved.set(name, component);
    for (const dependency of component.dependencies) {
      visit(dependency);
    }
  };
  for (const name of names) {
    visit(name);
  }
  return [...resolved.values()];
}
