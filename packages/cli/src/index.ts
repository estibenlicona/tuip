import { Command } from "commander";
import { runInit } from "./commands/init";
import { runList } from "./commands/list";
import { runAdd } from "./commands/add";

const program = new Command();

/**
 * A rejected project configuration is a normal outcome, not a crash: the CLI
 * runs on someone else's machine, so it reports the reason and exits rather
 * than printing a stack trace at a user who did not write this code.
 */
function reportAndExit(error: unknown): never {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}

program.name("tuip").description("CLI for the Tuya UI design system").version("0.1.0");

program
  .command("init")
  .description("Initialize Tuya CA design tokens and Tailwind config in the current project")
  .action(() => {
    try {
      runInit(process.cwd());
    } catch (error) {
      reportAndExit(error);
    }
  });

program
  .command("list")
  .description("List the components available in the Tuya UI catalog")
  .action(() => {
    try {
      runList();
    } catch (error) {
      reportAndExit(error);
    }
  });

program
  .command("add")
  .argument("<components...>", "component names to add")
  .description("Copy one or more components (and their internal dependencies) into the project")
  .action(async (components: string[]) => {
    try {
      await runAdd(process.cwd(), components);
    } catch (error) {
      reportAndExit(error);
    }
  });

program.parse();
