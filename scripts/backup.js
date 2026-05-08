#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const BACKUP_DIR = path.join(ROOT, "data", "backups");
const INCLUDE = [
  "package.json",
  "README.md",
  "src/server.js",
  "public/index.html",
  "public/app.js",
  "public/styles.css",
  "data/knowledge-base.json",
  "config/default.json",
  "config/church-local.json",
  "config/cloud-dashboard.json",
  "packages/shared-types/contracts.json"
];

function safeRead(relative) {
  const absolute = path.join(ROOT, relative);
  if (!fs.existsSync(absolute)) return null;
  return fs.readFileSync(absolute, "utf8");
}

fs.mkdirSync(BACKUP_DIR, { recursive: true });

const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
const backup = {
  app: "Restoration Production Suite",
  generatedAt: new Date().toISOString(),
  safety: {
    controlsRequireConfirmation: true,
    autoSafeOffByDefault: true,
    automaticRoutingMutePluginStreamStopChanges: false
  },
  files: {}
};

for (const relative of INCLUDE) {
  backup.files[relative] = safeRead(relative);
}

const runtimeSettings = safeRead("data/runtime/settings.json");
if (runtimeSettings) {
  backup.runtimeSettings = JSON.parse(runtimeSettings);
}

const outputPath = path.join(BACKUP_DIR, `platform-backup-${timestamp}.json`);
fs.writeFileSync(outputPath, JSON.stringify(backup, null, 2));
console.log(`[backup:pass] Wrote ${path.relative(ROOT, outputPath)}.`);
