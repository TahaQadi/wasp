import { exec } from "child_process";

import { createLogger } from "./logging.js";

export async function checkDependencies() {
  const logger = createLogger("check-dependencies");
  const shouldRequireDocker = process.env.REQUIRE_DOCKER === "1";
  const requiredCommands = shouldRequireDocker ? ["docker"] : [];

  for (const cmd of requiredCommands) {
    if (!(await commandExists(cmd))) {
      logger.error(`Required command '${cmd}' not found. Please install it.`);
      process.exit(1);
    }
  }
  if (!shouldRequireDocker) {
    logger.info("Skipping docker dependency check (sqlite dev mode)");
  }
}

function commandExists(command: string): Promise<boolean> {
  return new Promise((resolve) => {
    exec(`command -v ${command}`, (error) => {
      resolve(!error);
    });
  });
}
