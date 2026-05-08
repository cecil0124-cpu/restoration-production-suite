#!/usr/bin/env node
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");

const backup = spawnSync(process.execPath, ["scripts/backup.js"], { cwd: ROOT, stdio: "inherit" });
if (backup.status !== 0) {
  process.exit(backup.status);
}

console.log("[deploy:backup] Backup package generated.");
console.log("[deploy:backup] Restore/import remains operator-controlled through documented workflows.");
