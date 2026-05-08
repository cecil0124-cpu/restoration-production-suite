#!/usr/bin/env node
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const env = {
  ...process.env,
  RPS_PROFILE: process.env.RPS_PROFILE || "Cloud Dashboard",
  RPS_SAFE_STARTUP_MODE: process.env.RPS_SAFE_STARTUP_MODE || "true",
  RPS_HTTPS_ENABLED: process.env.RPS_HTTPS_ENABLED || "true"
};

const validation = spawnSync(process.execPath, ["scripts/validate-env.js"], {
  cwd: ROOT,
  env,
  stdio: "inherit"
});

if (validation.status !== 0) {
  process.exit(validation.status);
}

console.log("[deploy:cloud] Cloud dashboard profile validated.");
console.log("[deploy:cloud] This helper does not publish externally yet. Use a secure gateway, VPN, and token-gated write requests.");
