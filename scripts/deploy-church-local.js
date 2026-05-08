#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const runtimeDirs = [
  "data/runtime",
  "data/runtime/logs",
  "data/backups"
];

const env = { ...process.env, RPS_PROFILE: process.env.RPS_PROFILE || "Church Local" };
const validation = spawnSync(process.execPath, ["scripts/validate-env.js"], {
  cwd: ROOT,
  env,
  stdio: "inherit"
});

if (validation.status !== 0) {
  process.exit(validation.status);
}

for (const directory of runtimeDirs) {
  fs.mkdirSync(path.join(ROOT, directory), { recursive: true });
}

console.log("[deploy:church-local] Runtime directories verified.");
console.log("[deploy:church-local] Start with `npm start` on the Church Mac mini.");
console.log("[deploy:church-local] Confirm `/readiness` before Sunday production.");
