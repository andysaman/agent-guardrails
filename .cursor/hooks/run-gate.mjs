/**
 * Cursor hook entry. Always present in git so fail-closed cannot deadlock
 * before dist/ exists. Delegates to dist/run-gate.js once built.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { decideBootstrap } from "./bootstrap-policy.mjs";

const distGate = path.resolve(process.cwd(), "dist/run-gate.js");
const stdin = readFileSync(0, "utf8");

if (existsSync(distGate)) {
  const result = spawnSync(process.execPath, [distGate], {
    input: stdin,
    encoding: "utf8",
    maxBuffer: 4 * 1024 * 1024,
  });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  process.exit(result.status === null ? 1 : result.status);
}

let command = "";
try {
  const input = JSON.parse(stdin);
  if (input && typeof input === "object" && !Array.isArray(input)) {
    command = typeof input.command === "string" ? input.command : "";
  }
} catch {
  command = "";
}

process.stdout.write(JSON.stringify(decideBootstrap(command)));
