import { loadRegistry } from "../registry";

export function runList(): void {
  const registry = loadRegistry();
  console.log("Available Tuya UI components:\n");
  for (const component of registry) {
    if (component.category === "utility") continue;
    console.log(`  ${component.name.padEnd(12)} [${component.category}]  ${component.description}`);
  }
  console.log(`\nAdd one with: tuip add <component>`);
}
