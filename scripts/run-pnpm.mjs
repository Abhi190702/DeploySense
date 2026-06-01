import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const pnpmExecPath = process.env.npm_execpath?.includes("pnpm") ? process.env.npm_execpath : undefined;

const command = pnpmExecPath ? process.execPath : process.platform === "win32" ? "pnpm.cmd" : "pnpm";
const commandArgs = pnpmExecPath ? [pnpmExecPath, ...args] : args;

const result = spawnSync(command, commandArgs, {
  stdio: "inherit",
  env: process.env,
  shell: false
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
