#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const SYNTAX_FILES = [
  "src/server.js",
  "public/app.js",
  "scripts/validate-env.js",
  "scripts/lint.js",
  "scripts/test-smoke.js",
  "scripts/backup.js",
  "scripts/release-check.js",
  "scripts/deploy-church-local.js",
  "scripts/deploy-backup.js",
  "scripts/deploy-cloud-dashboard.js"
];
const SCAN_DIRS = ["src", "public", "scripts", "docs", "apps", "packages", "integrations", "services", "config"];
const TEXT_EXTENSIONS = new Set([".js", ".json", ".md", ".html", ".css"]);

function collectFiles(directory) {
  const absolute = path.join(ROOT, directory);
  if (!fs.existsSync(absolute)) return [];
  const entries = fs.readdirSync(absolute, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(absolute, entry.name);
    const relative = path.relative(ROOT, full);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules") continue;
      files.push(...collectFiles(relative));
    } else if (TEXT_EXTENSIONS.has(path.extname(entry.name))) {
      files.push(relative);
    }
  }
  return files;
}

let failed = false;

for (const relative of SYNTAX_FILES) {
  const absolute = path.join(ROOT, relative);
  if (!fs.existsSync(absolute)) continue;
  const result = spawnSync(process.execPath, ["--check", absolute], { encoding: "utf8" });
  if (result.status !== 0) {
    failed = true;
    console.error(`[lint:syntax] ${relative}`);
    process.stderr.write(result.stderr || result.stdout);
  }
}

for (const relative of SCAN_DIRS.flatMap(collectFiles)) {
  const text = fs.readFileSync(path.join(ROOT, relative), "utf8");
  const lines = text.split(/\n/);
  lines.forEach((line, index) => {
    if (/[ \t]+$/.test(line)) {
      failed = true;
      console.error(`[lint:whitespace] ${relative}:${index + 1} has trailing whitespace.`);
    }
  });
}

if (failed) {
  process.exit(1);
}

console.log("[lint:pass] Syntax and formatting checks passed.");
