import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join, relative, resolve, sep } from "node:path";

export interface ProjectConfig {
  componentsRoot: string;
  tailwindConfigPath: string;
  tokensCssPath: string;
}

export const DEFAULT_CONFIG: ProjectConfig = {
  componentsRoot: "src",
  tailwindConfigPath: "tailwind.config.js",
  tokensCssPath: "src/styles/tuip-tokens.css",
};

export function configPath(cwd: string): string {
  return join(cwd, "tuip.json");
}

export function isInitialized(cwd: string): boolean {
  return existsSync(configPath(cwd));
}

/**
 * Whether `target` sits inside `root`, with both resolved to absolute paths first.
 *
 * The decision is made on the relative path between the two, never on a string
 * prefix. `target.startsWith(root)` would accept `/work/project-evil` as being
 * inside `/work/project`, because one string genuinely does begin with the
 * other — the containment would be an accident of naming. A relative path that
 * neither climbs out nor is absolute is the only shape that means "contained".
 */
export function isWithin(root: string, target: string): boolean {
  const rel = relative(resolve(root), resolve(target));
  if (rel === "") return true;
  // An absolute result means the two live on different Windows drives, so no
  // relative path between them exists.
  if (isAbsolute(rel)) return false;
  // Compare `..` as a whole path segment: a directory legitimately named
  // `..config` starts with `..` without climbing anywhere.
  return rel !== ".." && !rel.startsWith(`..${sep}`);
}

export interface ResolvedDestination {
  /** The absolute path to write to. */
  path: string;
  /** What the configuration or registry asked for, for error messages. */
  requested: string;
}

/**
 * Resolves a destination against the project root and refuses anything that
 * lands outside it.
 *
 * Composition uses `resolve` rather than `join` on purpose: `join(root, "/etc/x")`
 * silently reinterprets an absolute path as relative and buries it inside the
 * project, whereas `resolve` keeps it absolute so this check can reject it. An
 * absolute path in a project's configuration is a mistake worth seeing, not one
 * worth normalising away.
 */
export function resolveWithinProject(
  root: string,
  requested: string,
): ResolvedDestination | { error: string } {
  const path = resolve(root, requested);
  if (!isWithin(root, path)) {
    return {
      error: `"${requested}" resolves to ${path}, which is outside the project at ${resolve(root)}`,
    };
  }
  return { path, requested };
}

function readStringField(source: Record<string, unknown>, key: keyof ProjectConfig): string | undefined {
  const value = source[key];
  if (value === undefined) return undefined;
  if (typeof value !== "string") {
    throw new Error(`tuip.json: "${key}" must be a string, but it is ${typeof value}.`);
  }
  return value;
}

/**
 * The config comes from the project the CLI was invoked on, which may have been
 * cloned from anywhere — so its shape is validated rather than asserted. A
 * `JSON.parse` result typed as `ProjectConfig` is a claim, not a check.
 */
export function readProjectConfig(cwd: string): ProjectConfig {
  if (!isInitialized(cwd)) return DEFAULT_CONFIG;

  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(configPath(cwd), "utf8"));
  } catch (cause) {
    throw new Error(`tuip.json is not valid JSON: ${(cause as Error).message}`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("tuip.json: expected a JSON object at the top level.");
  }

  const source = parsed as Record<string, unknown>;
  return {
    componentsRoot: readStringField(source, "componentsRoot") ?? DEFAULT_CONFIG.componentsRoot,
    tailwindConfigPath:
      readStringField(source, "tailwindConfigPath") ?? DEFAULT_CONFIG.tailwindConfigPath,
    tokensCssPath: readStringField(source, "tokensCssPath") ?? DEFAULT_CONFIG.tokensCssPath,
  };
}

export function writeProjectConfig(cwd: string, config: ProjectConfig): void {
  writeFileSync(configPath(cwd), JSON.stringify(config, null, 2), "utf8");
}
