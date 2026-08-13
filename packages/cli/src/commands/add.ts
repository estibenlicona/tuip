import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import prompts from "prompts";
import { findComponent, loadRegistry, resolveWithDependencies } from "../registry";
import { readProjectConfig, resolveWithinProject } from "../project-config";

interface PlannedWrite {
  /** The destination the registry declared, as it reads in messages. */
  target: string;
  /** Absolute path, already verified to sit inside the project. */
  path: string;
  content: string;
}

export async function runAdd(cwd: string, requestedNames: string[]): Promise<void> {
  if (requestedNames.length === 0) {
    console.error("Specify at least one component to add, e.g. `tuip add button`.");
    process.exitCode = 1;
    return;
  }

  const registry = loadRegistry();

  const unknown = requestedNames.filter((name) => !findComponent(registry, name));
  if (unknown.length > 0) {
    console.error(`Unknown component(s): ${unknown.join(", ")}`);
    console.error("Run `tuip list` to see available components.");
    process.exitCode = 1;
    return;
  }

  const config = readProjectConfig(cwd);

  const componentsRoot = resolveWithinProject(cwd, config.componentsRoot);
  if ("error" in componentsRoot) {
    console.error(`Refusing to write outside the project. componentsRoot ${componentsRoot.error}`);
    console.error("Nothing was written. Check the componentsRoot in tuip.json.");
    process.exitCode = 1;
    return;
  }

  const toWrite = resolveWithDependencies(registry, requestedNames);

  // Every destination is resolved and checked before the first file is opened.
  // Validating inside the write loop would let an invalid destination on the
  // third component leave the first two already written to disk.
  const planned: PlannedWrite[] = [];
  const rejected: string[] = [];

  for (const component of toWrite) {
    for (const file of component.files) {
      const destination = resolveWithinProject(componentsRoot.path, file.target);
      if ("error" in destination) {
        rejected.push(`${component.name} -> ${destination.error}`);
        continue;
      }
      planned.push({ target: file.target, path: destination.path, content: file.content });
    }
  }

  if (rejected.length > 0) {
    console.error("Refusing to write outside the project. Nothing was written.");
    for (const entry of rejected) console.error(`  - ${entry}`);
    process.exitCode = 1;
    return;
  }

  for (const file of planned) {
    if (existsSync(file.path)) {
      const response = await prompts({
        type: "confirm",
        name: "overwrite",
        message: `${file.target} already exists. Overwrite?`,
        initial: false,
      });
      if (!response.overwrite) {
        console.log(`Skipped ${file.target}`);
        continue;
      }
    }

    mkdirSync(dirname(file.path), { recursive: true });
    writeFileSync(file.path, file.content, "utf8");
    console.log(`Added ${file.target}`);
  }

  const npmDependencies = [...new Set(toWrite.flatMap((component) => component.npmDependencies))];
  if (npmDependencies.length > 0) {
    console.log(`\nMake sure these npm dependencies are installed: ${npmDependencies.join(", ")}`);
  }
}
