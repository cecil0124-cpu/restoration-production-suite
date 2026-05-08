#!/usr/bin/env node
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const checks = [
  ["Environment", ["scripts/validate-env.js"]],
  ["Lint", ["scripts/lint.js"]]
];

let failed = false;

for (const [label, args] of checks) {
  console.log(`[release] ${label}`);
  const result = spawnSync(process.execPath, args, { cwd: ROOT, stdio: "inherit" });
  if (result.status !== 0) {
    failed = true;
  }
}

if (failed) {
  console.error("[release:fail] Resolve failed checks before staging or production deployment.");
  process.exit(1);
}

console.log("[release:pass] Development checks passed. Run `npm run test:smoke` against a running service before deployment.");
