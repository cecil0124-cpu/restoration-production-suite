#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const VALID_PROFILES = new Set([
  "Development",
  "Church Local",
  "Cloud Dashboard",
  "Church Production",
  "Rehearsal",
  "Demo",
  "Safe Monitoring Only"
]);

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relativePath), "utf8"));
}

function numberEnv(name, fallback, min, max) {
  const raw = process.env[name];
  const value = raw === undefined ? fallback : Number(raw);
  if (!Number.isFinite(value) || value < min || value > max) {
    return { ok: false, message: `${name} must be a number between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

const defaultConfig = readJson("config/default.json");
const profile = process.env.RPS_PROFILE || defaultConfig.profile;
const checks = [
  numberEnv("PORT", defaultConfig.port, 1, 65535),
  numberEnv("RPS_SESSION_TIMEOUT_MS", defaultConfig.sessionTimeoutMs, 60000, 86400000),
  numberEnv("RPS_RATE_LIMIT_WINDOW_MS", defaultConfig.rateLimitWindowMs, 1000, 3600000),
  numberEnv("RPS_RATE_LIMIT_MAX_REQUESTS", defaultConfig.rateLimitMaxRequests, 1, 10000),
  numberEnv("RPS_LOG_RETENTION_DAYS", defaultConfig.logRetentionDays, 1, 3650)
];

const warnings = [];
const failures = [];

for (const check of checks) {
  if (!check.ok) failures.push(check.message);
}

if (!VALID_PROFILES.has(profile)) {
  failures.push(`RPS_PROFILE must be one of: ${Array.from(VALID_PROFILES).join(", ")}.`);
}

if ((process.env.HOST || defaultConfig.host).trim() === "") {
  failures.push("HOST must not be empty.");
}

if (!/^https?:\/\//.test(process.env.VMIX_API_URL || defaultConfig.vmixApiUrl)) {
  failures.push("VMIX_API_URL must start with http:// or https://.");
}

if (!process.env.RPS_ADMIN_PIN || process.env.RPS_ADMIN_PIN === "change-me") {
  warnings.push("RPS_ADMIN_PIN is using a development value. Set a strong local PIN before production.");
}

if ((profile.includes("Production") || profile === "Church Local") && !process.env.RPS_API_TOKEN) {
  warnings.push("RPS_API_TOKEN is not set. Production write requests should require a local token.");
}

if (process.env.RPS_HTTPS_ENABLED === "true") {
  warnings.push("HTTPS is marked enabled. Confirm TLS is terminated by a trusted local proxy or future certificate wiring.");
}

for (const warning of warnings) {
  console.warn(`[env:warning] ${warning}`);
}

if (failures.length > 0) {
  for (const failure of failures) {
    console.error(`[env:fail] ${failure}`);
  }
  process.exit(1);
}

console.log(`[env:pass] Environment validated for ${profile}.`);
