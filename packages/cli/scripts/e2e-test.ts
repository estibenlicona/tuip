import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const cliEntry = join(__dirname, "..", "dist", "index.js");

if (!existsSync(cliEntry)) {
  console.error(`Missing ${cliEntry}. Run "pnpm build" first.`);
  process.exit(1);
}

const workdir = mkdtempSync(join(tmpdir(), "tuip-e2e-"));
let failures = 0;

function check(condition: boolean, message: string) {
  if (!condition) {
    failures++;
    console.error(`FAIL: ${message}`);
  } else {
    console.log(`OK: ${message}`);
  }
}

function runIn(cwd: string, args: string[]): string {
  return execFileSync("node", [cliEntry, ...args], { cwd, encoding: "utf8" });
}

function run(args: string[]): string {
  return runIn(workdir, args);
}

/** Runs a command expected to fail, returning whether it did. */
function expectFailure(cwd: string, args: string[]): boolean {
  try {
    runIn(cwd, args);
    return false;
  } catch {
    return true;
  }
}

run(["init"]);
check(existsSync(join(workdir, "tuip.json")), "init creates tuip.json");
check(existsSync(join(workdir, "tailwind.config.js")), "init creates tailwind.config.js");
check(
  existsSync(join(workdir, "src", "styles", "tuip-tokens.css")),
  "init creates tokens CSS file",
);

run(["add", "button"]);
check(
  existsSync(join(workdir, "src", "components", "ui", "button.tsx")),
  "add button writes button.tsx",
);
check(existsSync(join(workdir, "src", "lib", "cn.ts")), "add button also writes its cn.ts dependency");

const buttonSource = readFileSync(join(workdir, "src", "components", "ui", "button.tsx"), "utf8");
check(buttonSource.includes("export const Button"), "button.tsx contains the Button export");

check(
  expectFailure(workdir, ["add", "does-not-exist"]),
  "add exits with a non-zero code for an unknown component",
);

// --- Write containment -----------------------------------------------------
// The CLI runs on someone else's machine against a repository they may have
// cloned, so tuip.json is untrusted input. These cases cover what happens when
// it points somewhere it should not.

/** Creates an initialized project inside its own parent, and returns both paths. */
function makeProject(name: string): { parent: string; project: string } {
  const parent = mkdtempSync(join(tmpdir(), "tuip-containment-"));
  const project = join(parent, name);
  mkdirSync(project, { recursive: true });
  runIn(project, ["init"]);
  return { parent, project };
}

function writeConfig(project: string, componentsRoot: string) {
  writeFileSync(
    join(project, "tuip.json"),
    JSON.stringify({ componentsRoot, tailwindConfigPath: "tailwind.config.js", tokensCssPath: "src/styles/tuip-tokens.css" }, null, 2),
    "utf8",
  );
}

// 1. A componentsRoot that climbs out of the project.
{
  const { parent, project } = makeProject("app");
  writeConfig(project, join("..", "escaped"));
  const failed = expectFailure(project, ["add", "button"]);
  check(failed, "add refuses a componentsRoot that escapes the project");
  check(
    !existsSync(join(parent, "escaped")),
    "add writes nothing outside the project when the destination escapes",
  );
  rmSync(parent, { recursive: true, force: true });
}

// 2. A sibling directory whose name merely begins with the project's name.
//    A string-prefix check would accept this; comparing resolved paths does not.
{
  const { parent, project } = makeProject("app");
  const sibling = join(parent, "app-evil");
  mkdirSync(sibling, { recursive: true });
  writeConfig(project, join("..", "app-evil"));
  const failed = expectFailure(project, ["add", "button"]);
  check(failed, "add refuses a sibling directory whose name starts with the project's name");
  check(
    !existsSync(join(sibling, "components")),
    "add writes nothing into a same-prefix sibling directory",
  );
  rmSync(parent, { recursive: true, force: true });
}

// 3. An absolute componentsRoot, which `join` would have folded back inside.
{
  const { parent, project } = makeProject("app");
  writeConfig(project, join(parent, "absolute-escape"));
  const failed = expectFailure(project, ["add", "button"]);
  check(failed, "add refuses an absolute componentsRoot pointing outside the project");
  check(
    !existsSync(join(parent, "absolute-escape")),
    "add writes nothing outside the project for an absolute destination",
  );
  rmSync(parent, { recursive: true, force: true });
}

// 4. A legitimate nested componentsRoot still works — the check must not get in
//    the way of a normal project layout.
{
  const { parent, project } = makeProject("app");
  writeConfig(project, join("packages", "ui", "src"));
  runIn(project, ["add", "button"]);
  check(
    existsSync(join(project, "packages", "ui", "src", "components", "ui", "button.tsx")),
    "add still writes to a deeply nested componentsRoot inside the project",
  );
  rmSync(parent, { recursive: true, force: true });
}

// 5. A tuip.json whose fields are not strings is rejected rather than trusted.
{
  const { parent, project } = makeProject("app");
  writeFileSync(join(project, "tuip.json"), JSON.stringify({ componentsRoot: 42 }), "utf8");
  check(
    expectFailure(project, ["add", "button"]),
    "add rejects a tuip.json whose componentsRoot is not a string",
  );
  rmSync(parent, { recursive: true, force: true });
}

rmSync(workdir, { recursive: true, force: true });

if (failures > 0) {
  console.error(`\n${failures} e2e check(s) failed.`);
  process.exit(1);
}
console.log("\nAll CLI e2e checks passed.");
