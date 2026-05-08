#!/usr/bin/env node
const http = require("http");

const PORT = Number(process.env.PORT || 5055);
const HOST = process.env.HOST || "127.0.0.1";
const REQUIRED_ENDPOINTS = [
  "/status",
  "/readiness",
  "/reliability/status",
  "/validation/status",
  "/training/status",
  "/analytics/production"
];

function getJson(pathname) {
  return new Promise((resolve, reject) => {
    const request = http.get({ host: HOST, port: PORT, path: pathname, timeout: 3000 }, (response) => {
      let body = "";
      response.setEncoding("utf8");
      response.on("data", (chunk) => {
        body += chunk;
      });
      response.on("end", () => {
        if (response.statusCode < 200 || response.statusCode >= 300) {
          reject(new Error(`${pathname} returned HTTP ${response.statusCode}`));
          return;
        }
        try {
          resolve(JSON.parse(body));
        } catch (error) {
          reject(new Error(`${pathname} did not return valid JSON: ${error.message}`));
        }
      });
    });
    request.on("timeout", () => {
      request.destroy(new Error(`${pathname} timed out`));
    });
    request.on("error", reject);
  });
}

(async () => {
  const results = [];
  for (const endpoint of REQUIRED_ENDPOINTS) {
    const data = await getJson(endpoint);
    results.push({ endpoint, ok: Boolean(data) });
  }
  console.log(`[smoke:pass] ${results.length} production endpoints responded on http://${HOST}:${PORT}.`);
})().catch((error) => {
  console.error(`[smoke:fail] ${error.message}`);
  console.error("Start the service with `npm start` before running smoke tests.");
  process.exit(1);
});
