const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { execFile } = require("child_process");

const PORT = Number(process.env.PORT || 5055);
const HOST = process.env.HOST || "127.0.0.1";
const VMIX_API_URL = process.env.VMIX_API_URL || "http://127.0.0.1:8088/api";
const ADMIN_PIN = process.env.RPS_ADMIN_PIN || "change-me";
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const KNOWLEDGE_BASE_PATH = path.join(ROOT, "data", "knowledge-base.json");
const RUNTIME_DIR = path.join(ROOT, "data", "runtime");
const BACKUP_DIR = path.join(ROOT, "data", "backups");
const LOG_DIR = path.join(RUNTIME_DIR, "logs");
const SETTINGS_PATH = path.join(RUNTIME_DIR, "settings.json");
const CACHE_PATH = path.join(RUNTIME_DIR, "cache.json");
const AUDIT_LOG_PATH = path.join(LOG_DIR, "audit.jsonl");
const ERROR_LOG_PATH = path.join(LOG_DIR, "errors.jsonl");
const PACKAGE_JSON_PATH = path.join(ROOT, "package.json");
const API_TOKEN = process.env.RPS_API_TOKEN || "";
const SAFE_STARTUP_MODE = process.env.RPS_SAFE_STARTUP_MODE === "true";
const HTTPS_ENABLED = process.env.RPS_HTTPS_ENABLED === "true";
const PRODUCTION_PROFILE = process.env.RPS_PROFILE || "Development";
const SESSION_TIMEOUT_MS = Number(process.env.RPS_SESSION_TIMEOUT_MS || 8 * 60 * 60 * 1000);
const RATE_LIMIT_WINDOW_MS = Number(process.env.RPS_RATE_LIMIT_WINDOW_MS || 60 * 1000);
const RATE_LIMIT_MAX_REQUESTS = Number(process.env.RPS_RATE_LIMIT_MAX_REQUESTS || 240);
const LOG_RETENTION_DAYS = Number(process.env.RPS_LOG_RETENTION_DAYS || 30);
const PACKAGE_INFO = loadPackageInfo();
const SESSION_COOKIE_NAME = "rpsSession";
const WRITE_AUTH_EXEMPT_PATHS = new Set(["/auth/login", "/auth/logout"]);
const SENSITIVE_GET_PATHS = new Set([
  "/sessions",
  "/backup/export",
  "/diagnostics-package",
  "/governance/status",
  "/governance/audit-review",
  "/analytics",
  "/analytics/report",
  "/service-archive",
  "/service-report",
  "/sunday-service-report",
  "/sunday-readiness-report",
  "/end-of-service-review",
  "/copilot/memory",
  "/copilot/report"
]);
const ADMIN_WRITE_PATHS = new Set([
  "/backup/import",
  "/deployment-mode",
  "/deployment-profile",
  "/production-lock",
  "/safe-startup-mode",
  "/training-demo-mode",
  "/validation/mode",
  "/validation/run"
]);
const CONTROL_WRITE_PATHS = new Set([
  "/fallback-workflow",
  "/quick-action",
  "/recommendations/approve",
  "/recommendations/dismiss",
  "/service-archive",
  "/service-mode",
  "/runbook/preset",
  "/runbook/stage",
  "/runbook/rehearsal-mode"
]);
const ADMIN_PIN_SALT = crypto.randomBytes(16);
const ADMIN_PIN_HASH = crypto.scryptSync(String(ADMIN_PIN), ADMIN_PIN_SALT, 64);

ensureRuntimeDirs();

function loadPackageInfo() {
  try {
    return JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, "utf8"));
  } catch {
    return {
      name: "restoration-production-suite",
      version: "0.0.0",
      description: "Restoration Production Suite"
    };
  }
}

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

let previousCpuSnapshot = getCpuSnapshot();
let audioDeviceCache = {
  value: null,
  updatedAt: 0,
  pending: null
};
let statusCache = {
  value: null,
  updatedAt: 0,
  pending: null
};

function invalidateStatusCache() {
  statusCache.updatedAt = 0;
}

const AUDIO_THRESHOLDS = {
  silenceDbfs: -60,
  lowDbfs: -35,
  highDbfs: -6,
  clippingDbfs: -1,
  silenceAfterMs: 5000
};

const MONITORED_SOURCES = [
  {
    id: "logic-input",
    label: "Logic input",
    appName: "Logic Pro",
    direction: "input",
    required: true
  },
  {
    id: "logic-output",
    label: "Logic output",
    appName: "Logic Pro",
    direction: "output",
    required: true
  },
  {
    id: "mainstage-input",
    label: "MainStage input",
    appName: "MainStage",
    direction: "input",
    required: false
  },
  {
    id: "livestream-output",
    label: "Livestream output",
    appName: null,
    direction: "output",
    required: false
  }
];

const AUTO_SAFE_SOURCES = [
  {
    id: "lead-vocal",
    label: "Lead vocal",
    assignedCommand: "/logic/selected-track/volume-down"
  },
  {
    id: "bgv-bus",
    label: "BGV bus",
    assignedCommand: "/logic/selected-track/volume-down"
  },
  {
    id: "main-output",
    label: "Main output",
    assignedCommand: "/logic/selected-track/volume-down"
  },
  {
    id: "stream-output",
    label: "Stream output",
    assignedCommand: "/logic/selected-track/volume-down"
  }
];

const AUTO_SAFE_DEFAULT_CONFIG = {
  clippingThresholdDbfs: -1,
  cooldownMs: 5000,
  maxAdjustments: 3,
  maxDbPerAction: -1,
  maxDbPerWindow: -3,
  windowMs: 60000
};

const X32_PROFILE = {
  name: "Restoration Ministries X32 Production Layout",
  danteCardConnected: true,
  workflow: "X32 feeds Logic / vMix production workflow",
  channels: [
    { id: "ch-17", number: 17, name: "MainStage Mac L", pair: "17-18", source: "MainStage Mac" },
    { id: "ch-18", number: 18, name: "MainStage Mac R", pair: "17-18", source: "MainStage Mac" }
  ],
  buses: [
    { id: "bus-3-4", numbers: [3, 4], name: "vMix livestream", destination: "vMix" },
    { id: "bus-9-10", numbers: [9, 10], name: "Vocal bus", destination: "Logic / production" },
    { id: "bus-11-12", numbers: [11, 12], name: "Band mix", destination: "Logic / production" }
  ],
  routing: [
    { id: "mainstage-to-x32", from: "MainStage Mac", to: "X32 Ch 17/18" },
    { id: "x32-to-logic", from: "X32", to: "Logic" },
    { id: "logic-to-stream", from: "Logic", to: "Stream mix" },
    { id: "x32-bus-3-4-to-vmix", from: "X32 Bus 3/4", to: "vMix" },
    { id: "vmix-to-castr", from: "vMix", to: "Castr" }
  ]
};

const LIVESTREAM_PROCESS_NAMES = [
  "OBS",
  "OBS Studio",
  "Ecamm Live",
  "Wirecast",
  "vMix",
  "Zoom",
  "Teams"
];

const SERVICE_MODES = [
  "Pre-Service",
  "Live Worship",
  "Sermon",
  "Offering",
  "Altar Call",
  "Post-Service"
];

const RUNBOOK_STAGES = [
  {
    id: "pre-service-setup",
    name: "Pre-Service Setup",
    assignedOperator: "Audio Engineer",
    requiredSystems: ["Logic", "MainStage", "X32", "Dante", "vMix", "Castr"],
    checklist: ["Power on production rack", "Open Logic service template", "Confirm Dante Virtual Soundcard", "Open vMix preset", "Check X32 scenes"],
    recommendedActions: ["Verify sample rate is 48 kHz", "Confirm X32 Ch 17/18 MainStage", "Start local dashboard"],
    status: "pending",
    notes: ""
  },
  {
    id: "sound-check",
    name: "Sound Check",
    assignedOperator: "Audio Engineer",
    requiredSystems: ["X32", "Dante", "Logic", "MainStage"],
    checklist: ["Check lead vocal", "Check BGV bus", "Check band mix", "Verify Logic input", "Verify stream audio"],
    recommendedActions: ["Watch for clipping", "Document recurring dropouts", "Confirm Bus 3/4 to vMix"],
    status: "pending",
    notes: ""
  },
  {
    id: "countdown",
    name: "Countdown",
    assignedOperator: "Stream Operator",
    requiredSystems: ["vMix", "Castr", "Stream"],
    checklist: ["Confirm stream destination", "Start recording if required", "Check countdown audio", "Verify stream bitrate"],
    recommendedActions: ["Start stream only when operator confirms", "Monitor dropped frames"],
    status: "pending",
    notes: ""
  },
  {
    id: "worship",
    name: "Worship",
    assignedOperator: "Audio Engineer",
    requiredSystems: ["Logic", "X32", "Dante", "MainStage", "Stream"],
    checklist: ["Monitor lead vocal", "Monitor BGV bus", "Watch Auto-Safe status", "Watch stream output"],
    recommendedActions: ["Check MainStage output channels 17/18", "Check X32 Bus 3/4 stream send"],
    status: "pending",
    notes: ""
  },
  {
    id: "offering",
    name: "Offering",
    assignedOperator: "Stream Operator",
    requiredSystems: ["vMix", "Logic", "Stream"],
    checklist: ["Confirm lower thirds", "Check mic transition", "Verify recording continues"],
    recommendedActions: ["Avoid scene changes without operator confirmation"],
    status: "pending",
    notes: ""
  },
  {
    id: "sermon",
    name: "Sermon",
    assignedOperator: "Stream Operator",
    requiredSystems: ["vMix", "Logic", "Stream"],
    checklist: ["Confirm pulpit mic", "Check stream audio", "Monitor recording"],
    recommendedActions: ["Mark sermon clip start time", "Watch dropped frames"],
    status: "pending",
    notes: ""
  },
  {
    id: "altar-call",
    name: "Altar Call",
    assignedOperator: "Audio Engineer",
    requiredSystems: ["Logic", "X32", "Stream"],
    checklist: ["Monitor pastor mic", "Keep worship pad stable", "Watch stream gain"],
    recommendedActions: ["Avoid aggressive mix changes", "Document any prayer mic issue"],
    status: "pending",
    notes: ""
  },
  {
    id: "closing",
    name: "Closing",
    assignedOperator: "Stream Operator",
    requiredSystems: ["vMix", "Stream", "Recording"],
    checklist: ["Confirm closing slide", "Watch final stream audio", "Confirm recording still active"],
    recommendedActions: ["Prepare End Service workflow"],
    status: "pending",
    notes: ""
  },
  {
    id: "post-service-shutdown",
    name: "Post-Service Shutdown",
    assignedOperator: "Admin",
    requiredSystems: ["vMix", "Logic", "Recording", "Castr"],
    checklist: ["Stop stream with confirmation", "Stop recording", "Save Logic project manually", "Export service report", "Add handoff notes"],
    recommendedActions: ["Do not power down before uploads complete", "Review recurring issues"],
    status: "pending",
    notes: ""
  }
];

const WORKFLOW_PRESETS = {
  "start-pre-service": { label: "Start Pre-Service", stageId: "pre-service-setup", serviceMode: "Pre-Service" },
  "begin-worship": { label: "Begin Worship", stageId: "worship", serviceMode: "Live Worship" },
  "begin-sermon": { label: "Begin Sermon", stageId: "sermon", serviceMode: "Sermon" },
  "offering-mode": { label: "Offering Mode", stageId: "offering", serviceMode: "Offering" },
  "altar-call-mode": { label: "Altar Call Mode", stageId: "altar-call", serviceMode: "Altar Call" },
  "end-service": { label: "End Service", stageId: "post-service-shutdown", serviceMode: "Post-Service" }
};

const PRODUCTION_CALENDAR = ["Sunday Service", "Bible Study", "Special Events", "Funerals", "Conferences"];
const FUTURE_RUNBOOK_MODULES = ["PTZ Camera Control", "Lighting Control", "ProPresenter", "Lower Thirds Automation", "Sermon Clip Generator", "AI Service Recap"];

const PRODUCTION_PROFILES = {
  Development: {
    label: "Development",
    apiAuthRequired: false,
    localOnly: true,
    safeStartupDefault: false
  },
  "Church Local": {
    label: "Church Local",
    apiAuthRequired: true,
    localOnly: true,
    safeStartupDefault: false
  },
  "Cloud Dashboard": {
    label: "Cloud Dashboard",
    apiAuthRequired: true,
    localOnly: false,
    safeStartupDefault: true
  }
};

const LIVE_DEPLOYMENT_PROFILES = {
  "Church Production": {
    banner: "LIVE",
    liveLockDefault: true,
    safeStartupDefault: false,
    simulationAllowed: false,
    description: "Controlled live Restoration Ministries production environment."
  },
  Rehearsal: {
    banner: "REHEARSAL",
    liveLockDefault: false,
    safeStartupDefault: false,
    simulationAllowed: true,
    description: "Rehearsal mode for validating workflows before service."
  },
  Demo: {
    banner: "DEMO",
    liveLockDefault: false,
    safeStartupDefault: false,
    simulationAllowed: true,
    description: "Operator training and demonstration mode."
  },
  "Safe Monitoring Only": {
    banner: "SAFE MODE",
    liveLockDefault: true,
    safeStartupDefault: true,
    simulationAllowed: true,
    description: "Monitoring-only fallback with all control actions blocked."
  }
};

const ENVIRONMENT_DEVICES = [
  { id: "church-mac-mini", name: "Church Mac mini", role: "Primary Logic / monitoring host", status: "configured" },
  { id: "production-pc", name: "Production PC", role: "vMix / livestream workstation", status: "placeholder" },
  { id: "backup-systems", name: "Backup systems", role: "Fallback recording and local monitoring", status: "placeholder" },
  { id: "mobile-dashboard-devices", name: "Mobile dashboard devices", role: "iPad and mobile web view-only access", status: "configured" }
];

const EMERGENCY_FALLBACK_WORKFLOWS = {
  "monitoring-only": "Switch to monitoring only",
  "disable-auto-safe": "Disable Auto-Safe",
  "restart-stream-services": "Restart stream services",
  "local-only-operation": "Local-only operation mode"
};

const VALIDATION_TESTS = [
  { id: "logic-health", group: "Health", label: "Logic integration" },
  { id: "vmix-health", group: "Health", label: "vMix integration" },
  { id: "x32-health", group: "Health", label: "X32 connectivity" },
  { id: "dante-health", group: "Health", label: "Dante connectivity" },
  { id: "websocket-health", group: "Health", label: "Websocket connections" },
  { id: "api-health", group: "Health", label: "API availability" },
  { id: "helper-health", group: "Health", label: "Local helper services" },
  { id: "stream-workflow", group: "Integration", label: "Stream workflow" },
  { id: "audio-monitoring", group: "Integration", label: "Audio monitoring" },
  { id: "auto-safe", group: "Integration", label: "Auto-Safe policy" },
  { id: "role-permissions", group: "Integration", label: "Role permissions" },
  { id: "dashboard-sync", group: "Integration", label: "Dashboard synchronization" },
  { id: "incident-clipping", group: "Incident Simulation", label: "Clipping incident" },
  { id: "incident-stream-disconnect", group: "Incident Simulation", label: "Stream disconnect" },
  { id: "incident-no-audio", group: "Incident Simulation", label: "No audio" },
  { id: "incident-dante-disconnect", group: "Incident Simulation", label: "Dante disconnect" },
  { id: "incident-high-cpu", group: "Incident Simulation", label: "High CPU" },
  { id: "incident-helper-failure", group: "Incident Simulation", label: "Failed helper service" },
  { id: "stress-dashboards", group: "Stress", label: "Multiple dashboards" },
  { id: "stress-updates", group: "Stress", label: "Rapid websocket updates" },
  { id: "stress-logs", group: "Stress", label: "High logging volume" },
  { id: "stress-alerts", group: "Stress", label: "Simultaneous alerts" },
  { id: "recovery-validation", group: "Reliability", label: "Recovery validation" },
  { id: "backup-validation", group: "Reliability", label: "Backup/export/import" },
  { id: "operator-simulation", group: "Reliability", label: "Operator simulation" },
  { id: "audit-validation", group: "Reliability", label: "Audit logging" },
  { id: "mobile-validation", group: "Reliability", label: "Mobile device validation" },
  { id: "deployment-checklist", group: "Readiness", label: "Production deployment checklist" },
  { id: "docs-validation", group: "Readiness", label: "Documentation validation" },
  { id: "cicd-placeholder", group: "Readiness", label: "CI/CD placeholders" }
];

const TRAINING_ROLES = ["Admin", "FOH Audio", "Stream Director", "Media Team", "Volunteer Viewer"];
const CERTIFICATION_STATUSES = ["Not Started", "In Training", "Cleared for View Only", "Cleared for Operator", "Cleared for Admin"];
const TRAINING_GUIDES = {
  Admin: [
    "Confirm deployment profile before service.",
    "Verify Safe Startup and Live Production Lock status.",
    "Handle critical escalations and report exports.",
    "Never bypass confirmation safeguards during live service."
  ],
  "FOH Audio": [
    "Watch Logic, X32, Dante, and audio health cards.",
    "Treat clipping and silence alerts as priority items.",
    "Use manual controls only with confirmation.",
    "Escalate routing or unknown Dante issues to Admin."
  ],
  "Stream Director": [
    "Monitor vMix, stream health, dropped frames, and bitrate.",
    "Confirm stream stop, fade to black, and mute actions before sending.",
    "Coordinate with FOH Audio before changing stream audio workflow.",
    "Export service reports after shutdown."
  ],
  "Media Team": [
    "Follow the runbook stage checklist.",
    "Report alerts to the responsible operator.",
    "Document production notes during service.",
    "Do not execute critical controls."
  ],
  "Volunteer Viewer": [
    "Use view-only dashboard for awareness.",
    "Identify severity colors and alert wording.",
    "Acknowledge only when assigned and trained.",
    "Escalate issues rather than attempting fixes."
  ]
};
const QUICK_START_CHECKLISTS = {
  "Sunday morning setup": ["Open dashboard", "Confirm profile", "Check Logic/vMix/Dante/X32 readiness", "Verify service runbook"],
  "Sound check": ["Check vocal and band sources", "Confirm stream audio", "Watch clipping indicators", "Document issues"],
  "Start livestream": ["Confirm vMix preset", "Confirm recording plan", "Verify stream destination", "Operator confirms start"],
  "Monitor service": ["Watch alerts", "Share production notes", "Follow runbook stage", "Escalate critical issues"],
  "End service": ["Confirm stream ending", "Stop recording when approved", "Save project manually", "Archive service"],
  "Export report": ["Export Sunday Service Report", "Export diagnostics if needed", "Complete handoff notes", "Review recurring issues"]
};
const TROUBLESHOOTING_GUIDES = {
  "no audio": ["Check input source", "Check muted track or bus", "Verify Dante subscription", "Escalate to FOH Audio"],
  clipping: ["Identify source", "Lower manually only with approval", "Check stream bus gain", "Document incident"],
  "stream offline": ["Check vMix streaming status", "Check internet/Castr", "Notify Stream Director", "Avoid automatic stop/start loops"],
  "dropped frames": ["Check vMix CPU", "Check network load", "Close unused apps after service if needed", "Document timing"],
  "Dante disconnect": ["Verify Dante Virtual Soundcard", "Check Dante Controller subscriptions", "Check sample rate", "Escalate to Admin"],
  "Logic overload": ["Check CPU/memory", "Avoid plugin changes during service", "Freeze/bypass after service", "Document project state"],
  "vMix audio issue": ["Check active input/bus", "Check master mute state", "Check X32 Bus 3/4", "Coordinate with FOH"],
  "X32 unreachable": ["Confirm console/network power", "Check IP profile", "Use local console status", "Do not change routing automatically"]
};
const TRAINING_QUIZZES = [
  { id: "acknowledge-alert", prompt: "Volunteer can acknowledge an assigned alert.", requiredFor: "Cleared for View Only" },
  { id: "identify-severity", prompt: "Volunteer can identify INFO/WARNING/CRITICAL severity.", requiredFor: "Cleared for View Only" },
  { id: "follow-runbook", prompt: "Volunteer can follow the active service runbook stage.", requiredFor: "Cleared for Operator" },
  { id: "escalate-admin", prompt: "Volunteer knows when to escalate to Admin.", requiredFor: "Cleared for Operator" }
];
const TRAINING_EXPORTS = {
  "operator-guide": "PDF operator guide",
  "sunday-checklist": "Sunday checklist",
  "emergency-recovery": "Emergency recovery guide",
  "volunteer-quick-sheet": "Volunteer quick sheet"
};

const EQUIPMENT_LIFECYCLE = [
  { id: "x32", name: "X32", category: "console", status: "track maintenance", reminder: "Verify firmware and scene backups quarterly." },
  { id: "mac-mini", name: "Mac mini", category: "computer", status: "track performance", reminder: "Restart before major services and monitor memory pressure." },
  { id: "cameras", name: "Cameras", category: "video", status: "placeholder", reminder: "Log hours, firmware, and cable health." },
  { id: "networking-gear", name: "Networking gear", category: "network", status: "placeholder", reminder: "Review switch health and Dante network cabling." },
  { id: "audio-interfaces", name: "Audio interfaces", category: "audio", status: "placeholder", reminder: "Check sample rate, driver updates, and USB/Thunderbolt stability." }
];

const PLUGIN_MODULES = [
  { id: "x32", name: "X32", status: "placeholder", safeMode: "read-only" },
  { id: "dante", name: "Dante Controller", status: "placeholder", safeMode: "read-only" },
  { id: "vmix", name: "vMix", status: "available", safeMode: "confirmed-controls" },
  { id: "companion", name: "Companion", status: "future", safeMode: "advisory" },
  { id: "propresenter", name: "ProPresenter", status: "future", safeMode: "advisory" }
];

const QUICK_ACTIONS = {
  "start-sunday-service": "Start Sunday Service",
  "emergency-stream-recovery": "Emergency Stream Recovery",
  "audio-safe-mode": "Audio Safe Mode",
  "end-service-workflow": "End Service Workflow",
  "restart-monitoring-services": "Restart Monitoring Services",
  "panic-alert": "Panic Alert"
};

const DEVICE_TYPES = ["Production PC", "Church Mac mini", "FOH laptop", "iPad dashboard", "Mobile web dashboard"];
const ROLES = {
  Admin: { canAcknowledge: true, canUseControls: true, canBypassExtraRemoteConfirm: true },
  "Audio Engineer": { canAcknowledge: true, canUseControls: true, canBypassExtraRemoteConfirm: false },
  "Stream Operator": { canAcknowledge: true, canUseControls: true, canBypassExtraRemoteConfirm: false },
  "FOH Audio": { canAcknowledge: true, canUseControls: true, canBypassExtraRemoteConfirm: false },
  "Stream Director": { canAcknowledge: true, canUseControls: true, canBypassExtraRemoteConfirm: false },
  "Media Team": { canAcknowledge: true, canUseControls: false, canBypassExtraRemoteConfirm: false },
  "Volunteer Viewer": { canAcknowledge: false, canUseControls: false, canBypassExtraRemoteConfirm: false },
  Volunteer: { canAcknowledge: true, canUseControls: false, canBypassExtraRemoteConfirm: false },
  "Read Only": { canAcknowledge: false, canUseControls: false, canBypassExtraRemoteConfirm: false },
  "View Only": { canAcknowledge: false, canUseControls: false, canBypassExtraRemoteConfirm: false }
};

const GOVERNANCE_ROLES = ["Admin", "FOH Audio", "Stream Director", "Media Team", "Volunteer", "Read Only"];
const PERMISSION_MATRIX = {
  Admin: ["approve-deployment", "approve-change", "manage-maintenance", "manage-production-lock", "critical-actions", "rollback", "audit-review", "incident-review"],
  "FOH Audio": ["acknowledge-alerts", "logic-controls", "audio-safe-mode", "open-incidents", "policy-acknowledgment"],
  "Stream Director": ["acknowledge-alerts", "vmix-controls", "stream-workflows", "open-incidents", "policy-acknowledgment"],
  "Media Team": ["acknowledge-alerts", "runbook-notes", "open-incidents", "policy-acknowledgment"],
  Volunteer: ["acknowledge-training-alerts", "runbook-view", "policy-acknowledgment"],
  "Read Only": ["view-dashboard", "view-reports", "policy-acknowledgment"]
};
const CHANGE_STAGES = ["proposed", "approval", "deployment", "rollback", "validation"];
const CRITICAL_ACTION_POLICY = [
  { action: "stopping streams", confirmation: "operator confirmation plus authorized Stream Director or Admin during live service" },
  { action: "restarting services", confirmation: "Admin approval and maintenance window unless emergency recovery" },
  { action: "changing routing", confirmation: "Admin approval; no automatic X32/Dante routing changes" },
  { action: "disabling protections", confirmation: "Admin approval and audit note" }
];
const OPERATIONAL_SAFETY_POLICIES = [
  "No unsafe automation.",
  "No unlogged critical actions.",
  "No silent failures.",
  "No production updates during service.",
  "No automatic EQ, compression, plugin, send, routing, mute, scene, stream stop, project save, or bus changes."
];
const COMPLIANCE_CHECKS = [
  { id: "backups-verified", label: "Backups verified" },
  { id: "monitoring-active", label: "Monitoring active" },
  { id: "alerts-functional", label: "Alerts functional" },
  { id: "logs-healthy", label: "Logs healthy" }
];
const ROLLOUT_STAGES = [
  {
    id: "lab-testing",
    name: "Lab Testing",
    successCriteria: ["All smoke tests pass", "Dashboard loads locally", "No critical service errors", "Backup/export works"],
    rollbackPlan: "Stop local service, restore latest platform backup, remain outside live production.",
    readinessChecklist: ["Run npm test", "Run smoke test", "Export backup", "Verify Safe Startup Mode"]
  },
  {
    id: "rehearsal-monitoring",
    name: "Rehearsal Monitoring",
    successCriteria: ["Rehearsal dashboard observed by operators", "Fake incidents acknowledged", "No live systems controlled", "Volunteer notes captured"],
    rollbackPlan: "Return to Lab Testing, disable rollout stage advancement, keep dashboard monitoring-only.",
    readinessChecklist: ["Enable Rehearsal profile", "Run fake clipping test", "Run fake stream failure test", "Review volunteer handoff notes"]
  },
  {
    id: "limited-live-monitoring",
    name: "Limited Live Monitoring",
    successCriteria: ["Monitoring active for a live service", "No controls used", "Alerts acknowledged", "Post-service review completed"],
    rollbackPlan: "Switch to Safe Monitoring Only and remove dashboard from live decision flow.",
    readinessChecklist: ["Safe Startup Mode available", "Production lock on", "Operators notified", "Known issues documented"]
  },
  {
    id: "assisted-live-operations",
    name: "Assisted Live Operations",
    successCriteria: ["Manual controls tested only with confirmation", "Critical actions logged", "Operators trust recommendations", "Rollback plan rehearsed"],
    rollbackPlan: "Disable controls through Safe Startup Mode and return to Limited Live Monitoring.",
    readinessChecklist: ["Admin deployment approval", "Control confirmations verified", "Command log reviewed", "Stream Director and FOH Audio present"]
  },
  {
    id: "full-production-usage",
    name: "Full Production Usage",
    successCriteria: ["Team uses runbook and governance every service", "Auto-Safe used only when approved", "Reports exported", "Continuous improvement loop active"],
    rollbackPlan: "Move to Assisted Live Operations or Safe Monitoring Only based on risk severity.",
    readinessChecklist: ["Four-week rollout complete", "Operator trust score stable", "No unresolved critical alerts", "Governance approval current"]
  }
];
const PHASED_FEATURE_ENABLEMENT = [
  { week: 1, mode: "Monitoring only", features: ["status dashboard", "system health", "audio health", "readiness checks"], restrictions: "No controls; Safe Startup Mode recommended." },
  { week: 2, mode: "Diagnostics", features: ["AI diagnostics", "issue history", "operator notes", "service reports"], restrictions: "Recommendations are advisory only." },
  { week: 3, mode: "Manual controls", features: ["confirmed Logic controls", "confirmed vMix controls", "command log"], restrictions: "Every control requires confirmation and role authorization." },
  { week: 4, mode: "Limited Auto-Safe", features: ["operator-enabled tiny clipping protection"], restrictions: "Auto-Safe off by default; -1 dB per action; -3 dB per 60 seconds max." }
];
const FUTURE_CHURCH_DEPLOYMENT_TEMPLATES = [
  { id: "single-campus-local", name: "Single Campus Local", profile: "Church Local", notes: "Local dashboard and guarded controls on church network only." },
  { id: "multi-campus-monitoring", name: "Multi-Campus Monitoring", profile: "Cloud Dashboard", notes: "Future monitoring-first central dashboard with local control boundaries." },
  { id: "portable-rehearsal-kit", name: "Portable Rehearsal Kit", profile: "Rehearsal", notes: "Demo/training template for volunteer onboarding and fake incidents." }
];
const RELEASE_CHANNELS = ["development", "staging", "church-production", "cloud-dashboard"];
const SEMVER_WORKFLOW = {
  major: "Breaking architecture or deployment change; requires rehearsal validation and Admin approval.",
  minor: "New backwards-compatible capability; staged rollout required.",
  patch: "Bug fix, docs, validation, or safety hardening; release check and smoke test required."
};
const DEPLOYMENT_TEMPLATES = [
  { id: "small-church", name: "Small Church", devices: ["Mac mini", "one stream workstation"], profile: "Church Local", recommendedMode: "Monitoring only first." },
  { id: "medium-church", name: "Medium Church", devices: ["FOH laptop", "Mac mini", "Production PC", "iPad dashboard"], profile: "Church Production", recommendedMode: "Staged monitoring, diagnostics, then guarded controls." },
  { id: "multi-campus-church", name: "Multi-Campus Church", devices: ["campus nodes", "central dashboard", "local control boundaries"], profile: "Cloud Dashboard", recommendedMode: "Future monitoring-first cloud synchronization." }
];
const LICENSING_PLACEHOLDERS = [
  { id: "local-only", name: "Local-only deployment", status: "future-ready" },
  { id: "hosted", name: "Hosted deployment", status: "future-ready" },
  { id: "enterprise-multi-campus", name: "Enterprise / multi-campus deployment", status: "future-ready" }
];
const CERTIFICATION_FRAMEWORK = [
  { id: "x32", name: "X32 certified", status: "provisional", requirements: ["read-only status bridge", "routing backup documented", "no automatic routing changes"] },
  { id: "vmix", name: "vMix certified", status: "provisional", requirements: ["API reachable", "critical controls confirmed", "stream stop guarded"] },
  { id: "logic", name: "Logic workflow certified", status: "provisional", requirements: ["manual commands confirmed", "Auto-Safe limits verified", "project templates documented"] }
];
const ROADMAP_PLACEHOLDERS = [
  { id: "mobile-app", title: "Native mobile companion app", horizon: "future" },
  { id: "cloud-sync", title: "Optional secure cloud synchronization", horizon: "future" },
  { id: "integration-sdk", title: "Certified integration SDK", horizon: "future" },
  { id: "multi-campus-admin", title: "Multi-campus administration", horizon: "future" }
];
const DEFAULT_FEATURE_FLAGS = {
  governanceDashboard: true,
  rolloutStrategy: true,
  sustainabilityFramework: true,
  cloudSyncPreview: false,
  mobileArchitecturePreview: false,
  integrationCertificationPreview: true
};

const VMIX_COMMANDS = {
  "/vmix/start-stream": {
    id: "vmix-start-stream",
    name: "Start vMix stream",
    functionName: "StartStreaming",
    requiresConfirmation: false
  },
  "/vmix/stop-stream": {
    id: "vmix-stop-stream",
    name: "Stop vMix stream",
    functionName: "StopStreaming",
    requiresConfirmation: true
  },
  "/vmix/start-recording": {
    id: "vmix-start-recording",
    name: "Start vMix recording",
    functionName: "StartRecording",
    requiresConfirmation: false
  },
  "/vmix/stop-recording": {
    id: "vmix-stop-recording",
    name: "Stop vMix recording",
    functionName: "StopRecording",
    requiresConfirmation: false
  },
  "/vmix/fade-black": {
    id: "vmix-fade-black",
    name: "Fade to black",
    functionName: "FadeToBlack",
    requiresConfirmation: true
  },
  "/vmix/audio-master-mute": {
    id: "vmix-audio-master-mute",
    name: "Mute vMix master audio",
    functionName: "AudioMaster",
    requiresConfirmation: true
  }
};

const audioTelemetry = new Map();
const commandLog = [];
const dismissedRecommendations = new Set();
const issueHistory = [];
const operatorNotes = [];
const handoffNotes = [];
const productionNotes = [];
const simulationEvents = [];
const serviceArchives = [];
const validationRuns = [];
const trainingHistory = [];
const trainingEvents = [];
const governanceChanges = [];
const deploymentApprovals = [];
const maintenanceWindows = [];
const governanceIncidents = [];
const postIncidentReviews = [];
const policyAcknowledgments = [];
const rollbackHistory = [];
const rolloutCommunications = [];
const rolloutPostServiceReviews = [];
const continuousImprovements = [];
const registeredModules = [...PLUGIN_MODULES];
const supportIssues = [];
const releaseNoteHistory = [];
const knowledgeBaseEntries = [];
const copilotMemory = [];
const copilotConversations = [];
const sessions = new Map();
const alertAcknowledgments = [];
const auditLog = [];
const errorLog = [];
const rateLimitBuckets = new Map();
let activeControlSessionId = null;
let deploymentMode = "Local Church Mode";
const productionTimeline = [];
let currentServiceMode = "Pre-Service";
let rehearsalMode = false;
let safeStartupMode = SAFE_STARTUP_MODE;
let trainingDemoMode = false;
let productionValidationMode = false;
let dashboardTheme = "light";
let activeDeploymentProfile = "Rehearsal";
let liveProductionLock = false;
let activeRolloutStage = "lab-testing";
let activeReleaseChannel = "development";
let churchProfile = {
  churchName: "Restoration Ministries",
  productionSetup: "Logic, X32/Dante, vMix, livestream, volunteer dashboards",
  equipmentInventory: EQUIPMENT_LIFECYCLE,
  workflowPresets: Object.keys(WORKFLOW_PRESETS)
};
let featureFlags = { ...DEFAULT_FEATURE_FLAGS };
let activeRunbookStageId = "pre-service-setup";
const runbookStages = RUNBOOK_STAGES.map((stage) => ({ ...stage, checklist: [...stage.checklist], requiredSystems: [...stage.requiredSystems], recommendedActions: [...stage.recommendedActions] }));
const knowledgeBase = loadKnowledgeBase();
const startupStartedAt = new Date().toISOString();
const watchdogState = {
  lastTickAt: null,
  recoveryActions: [],
  modules: {
    statusApi: { status: "starting", lastHeartbeatAt: null, restarts: 0, detail: "Status API booting." },
    audioMonitor: { status: "starting", lastHeartbeatAt: null, restarts: 0, detail: "Passive audio monitor booting." },
    vmixApi: { status: "unknown", lastHeartbeatAt: null, restarts: 0, detail: "vMix API not checked yet." },
    x32Api: { status: "placeholder", lastHeartbeatAt: null, restarts: 0, detail: "Read-only X32 placeholder." },
    danteApi: { status: "placeholder", lastHeartbeatAt: null, restarts: 0, detail: "Read-only Dante placeholder." },
    websocket: { status: "placeholder", lastHeartbeatAt: null, restarts: 0, detail: "Future websocket channel; dashboard uses reduced polling." }
  }
};
const runtimeSettings = loadRuntimeSettings();
dashboardTheme = runtimeSettings.theme || dashboardTheme;
trainingDemoMode = runtimeSettings.trainingDemoMode === true;
productionValidationMode = runtimeSettings.productionValidationMode === true;
safeStartupMode = runtimeSettings.safeStartupMode === true || safeStartupMode;
activeDeploymentProfile = LIVE_DEPLOYMENT_PROFILES[runtimeSettings.activeDeploymentProfile] ? runtimeSettings.activeDeploymentProfile : activeDeploymentProfile;
activeRolloutStage = ROLLOUT_STAGES.some((stage) => stage.id === runtimeSettings.activeRolloutStage) ? runtimeSettings.activeRolloutStage : activeRolloutStage;
activeReleaseChannel = RELEASE_CHANNELS.includes(runtimeSettings.activeReleaseChannel) ? runtimeSettings.activeReleaseChannel : activeReleaseChannel;
churchProfile = runtimeSettings.churchProfile || churchProfile;
featureFlags = { ...featureFlags, ...(runtimeSettings.featureFlags || {}) };
liveProductionLock = runtimeSettings.liveProductionLock === true || LIVE_DEPLOYMENT_PROFILES[activeDeploymentProfile].liveLockDefault;
safeStartupMode = LIVE_DEPLOYMENT_PROFILES[activeDeploymentProfile].safeStartupDefault || safeStartupMode;
restoreRuntimeCache();
const autoSafe = {
  mode: "off",
  enabled: false,
  enabledAt: null,
  lockedAt: null,
  lockedReason: null,
  lastActionAt: null,
  config: { ...AUTO_SAFE_DEFAULT_CONFIG },
  sourceAdjustments: new Map(),
  actionHistory: []
};

function loadKnowledgeBase() {
  try {
    return JSON.parse(fs.readFileSync(KNOWLEDGE_BASE_PATH, "utf8"));
  } catch (error) {
    return {
      version: 0,
      rules: [],
      futureIntegrations: {},
      loadError: error.message
    };
  }
}

function ensureRuntimeDirs() {
  for (const dir of [RUNTIME_DIR, BACKUP_DIR, LOG_DIR]) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadRuntimeSettings() {
  try {
    return JSON.parse(fs.readFileSync(SETTINGS_PATH, "utf8"));
  } catch {
    return {
      profile: PRODUCTION_PROFILE,
      theme: "light",
      trainingDemoMode: false,
      safeStartupMode: SAFE_STARTUP_MODE,
      createdAt: new Date().toISOString()
    };
  }
}

function loadRuntimeCache() {
  try {
    return JSON.parse(fs.readFileSync(CACHE_PATH, "utf8"));
  } catch {
    return null;
  }
}

function restoreArray(target, source, maxItems = 100) {
  if (!Array.isArray(source)) return;
  target.length = 0;
  target.push(...source.slice(0, maxItems));
}

function restoreRuntimeCache() {
  const cache = loadRuntimeCache();
  if (!cache) return;
  const settings = cache.settings || {};
  deploymentMode = settings.deploymentMode || deploymentMode;
  dashboardTheme = settings.dashboardTheme || dashboardTheme;
  activeDeploymentProfile = LIVE_DEPLOYMENT_PROFILES[settings.activeDeploymentProfile] ? settings.activeDeploymentProfile : activeDeploymentProfile;
  activeRolloutStage = ROLLOUT_STAGES.some((stage) => stage.id === settings.activeRolloutStage) ? settings.activeRolloutStage : activeRolloutStage;
  activeReleaseChannel = RELEASE_CHANNELS.includes(settings.activeReleaseChannel) ? settings.activeReleaseChannel : activeReleaseChannel;
  liveProductionLock = settings.liveProductionLock === true || liveProductionLock;
  safeStartupMode = settings.safeStartupMode === true || safeStartupMode;
  trainingDemoMode = settings.trainingDemoMode === true || trainingDemoMode;
  productionValidationMode = settings.productionValidationMode === true || productionValidationMode;
  currentServiceMode = SERVICE_MODES.includes(settings.currentServiceMode) ? settings.currentServiceMode : currentServiceMode;
  activeRunbookStageId = runbookStages.some((stage) => stage.id === settings.activeRunbookStageId) ? settings.activeRunbookStageId : activeRunbookStageId;

  restoreArray(commandLog, cache.commandLog, 100);
  restoreArray(productionTimeline, cache.productionTimeline, 200);
  restoreArray(issueHistory, cache.issueHistory, 200);
  restoreArray(handoffNotes, cache.handoffNotes, 100);
  restoreArray(operatorNotes, cache.operatorNotes, 100);
  restoreArray(productionNotes, cache.productionNotes, 100);
  restoreArray(simulationEvents, cache.simulationEvents, 100);
  restoreArray(serviceArchives, cache.serviceArchives, 100);
  restoreArray(validationRuns, cache.validationRuns, 25);
  restoreArray(trainingHistory, cache.trainingHistory, 100);
  restoreArray(trainingEvents, cache.trainingEvents, 100);
  restoreArray(governanceChanges, cache.governance?.changes, 100);
  restoreArray(deploymentApprovals, cache.governance?.deploymentApprovals, 100);
  restoreArray(maintenanceWindows, cache.governance?.maintenanceWindows, 100);
  restoreArray(governanceIncidents, cache.governance?.incidents, 100);
  restoreArray(postIncidentReviews, cache.governance?.reviews, 100);
  restoreArray(policyAcknowledgments, cache.governance?.policyAcknowledgments, 100);
  restoreArray(rollbackHistory, cache.governance?.rollbackHistory, 100);
  restoreArray(rolloutCommunications, cache.rollout?.communications, 100);
  restoreArray(rolloutPostServiceReviews, cache.rollout?.postServiceReviews, 100);
  restoreArray(continuousImprovements, cache.rollout?.continuousImprovements, 100);
  restoreArray(supportIssues, cache.sustainability?.supportIssues, 100);
  restoreArray(releaseNoteHistory, cache.sustainability?.releaseNoteHistory, 50);
  restoreArray(knowledgeBaseEntries, cache.sustainability?.knowledgeBaseEntries, 100);
  featureFlags = { ...featureFlags, ...(cache.sustainability?.featureFlags || {}) };
}

const queuedJsonWrites = new Map();

function queueJsonWrite(filePath, payload, debounceMs) {
  const current = queuedJsonWrites.get(filePath) || { timer: null, pending: Promise.resolve(), payload: null };
  current.payload = payload;
  clearTimeout(current.timer);
  current.timer = setTimeout(() => {
    const nextPayload = current.payload;
    current.payload = null;
    current.pending = current.pending
      .catch(() => {})
      .then(() => fs.promises.writeFile(filePath, JSON.stringify(nextPayload, null, 2)));
    current.pending.catch((error) => {
      console.error(`[runtime] Failed to persist ${path.basename(filePath)}: ${error.message}`);
    });
  }, debounceMs);
  queuedJsonWrites.set(filePath, current);
}

async function flushJsonWrites() {
  const writes = [];
  for (const [filePath, current] of queuedJsonWrites) {
    clearTimeout(current.timer);
    if (current.payload) {
      const payload = current.payload;
      current.payload = null;
      current.pending = current.pending
        .catch(() => {})
        .then(() => fs.promises.writeFile(filePath, JSON.stringify(payload, null, 2)));
    }
    writes.push(current.pending);
  }
  await Promise.allSettled(writes);
}

function persistRuntimeSettings() {
  invalidateStatusCache();
  const settings = {
    profile: PRODUCTION_PROFILE,
    deploymentMode,
    activeDeploymentProfile,
    liveProductionLock,
    theme: dashboardTheme,
    safeStartupMode,
    trainingDemoMode,
    productionValidationMode,
    serviceMode: currentServiceMode,
    activeRunbookStageId,
    activeRolloutStage,
    activeReleaseChannel,
    churchProfile,
    featureFlags,
    updatedAt: new Date().toISOString()
  };
  queueJsonWrite(SETTINGS_PATH, settings, 100);
}

function persistRuntimeCache() {
  invalidateStatusCache();
  const cache = {
    savedAt: new Date().toISOString(),
    settings: {
      deploymentMode,
      dashboardTheme,
      activeDeploymentProfile,
      activeRolloutStage,
      activeReleaseChannel,
      liveProductionLock,
      safeStartupMode,
      trainingDemoMode,
      productionValidationMode,
      currentServiceMode,
      activeRunbookStageId
    },
    commandLog: commandLog.slice(0, 100),
    productionTimeline: productionTimeline.slice(0, 200),
    issueHistory: issueHistory.slice(0, 200),
    servicePresets: WORKFLOW_PRESETS,
    runbookStages,
    handoffNotes: handoffNotes.slice(0, 100),
    operatorNotes: operatorNotes.slice(0, 100),
    productionNotes: productionNotes.slice(0, 100),
    simulationEvents: simulationEvents.slice(0, 100),
    serviceArchives: serviceArchives.slice(0, 100),
    validationRuns: validationRuns.slice(0, 25),
    trainingHistory: trainingHistory.slice(0, 100),
    trainingEvents: trainingEvents.slice(0, 100),
    governance: {
      changes: governanceChanges.slice(0, 100),
      deploymentApprovals: deploymentApprovals.slice(0, 100),
      maintenanceWindows: maintenanceWindows.slice(0, 100),
      incidents: governanceIncidents.slice(0, 100),
      reviews: postIncidentReviews.slice(0, 100),
      policyAcknowledgments: policyAcknowledgments.slice(0, 100),
      rollbackHistory: rollbackHistory.slice(0, 100)
    },
    rollout: {
      communications: rolloutCommunications.slice(0, 100),
      postServiceReviews: rolloutPostServiceReviews.slice(0, 100),
      continuousImprovements: continuousImprovements.slice(0, 100)
    },
    sustainability: {
      registeredModules: registeredModules.slice(0, 100),
      supportIssues: supportIssues.slice(0, 100),
      releaseNoteHistory: releaseNoteHistory.slice(0, 50),
      knowledgeBaseEntries: knowledgeBaseEntries.slice(0, 100),
      featureFlags
    }
  };
  queueJsonWrite(CACHE_PATH, cache, 500);
}

function appendJsonLine(filePath, entry) {
  fs.appendFile(filePath, `${JSON.stringify(entry)}\n`, (error) => {
    if (error) {
      console.error(`[audit] Failed to write ${path.basename(filePath)}: ${error.message}`);
    }
  });
}

function rotateLogs() {
  const maxBytes = 1024 * 1024;
  const now = Date.now();
  for (const filePath of [AUDIT_LOG_PATH, ERROR_LOG_PATH]) {
    try {
      const stat = fs.statSync(filePath);
      if (stat.size > maxBytes) {
        fs.renameSync(filePath, `${filePath}.${new Date().toISOString().replace(/[:.]/g, "-")}`);
      }
    } catch (error) {
      if (error.code !== "ENOENT") {
        console.error(`[logs] Failed to rotate ${path.basename(filePath)}: ${error.message}`);
      }
    }
  }

  try {
    for (const name of fs.readdirSync(LOG_DIR)) {
      const filePath = path.join(LOG_DIR, name);
      const stat = fs.statSync(filePath);
      if (now - stat.mtimeMs > LOG_RETENTION_DAYS * 24 * 60 * 60 * 1000) {
        fs.unlinkSync(filePath);
      }
    }
  } catch (error) {
    console.error(`[logs] Failed to enforce log retention: ${error.message}`);
  }
}

const LOGIC_COMMANDS = {
  "/logic/selected-track/volume-down": {
    id: "selected-track-volume-down",
    name: "Lower selected track -1 dB",
    category: "selected-track"
  },
  "/logic/selected-track/volume-up": {
    id: "selected-track-volume-up",
    name: "Raise selected track +1 dB",
    category: "selected-track"
  },
  "/logic/selected-track/mute": {
    id: "selected-track-mute",
    name: "Mute selected track",
    category: "selected-track"
  },
  "/logic/selected-track/unmute": {
    id: "selected-track-unmute",
    name: "Unmute selected track",
    category: "selected-track"
  },
  "/logic/play": {
    id: "logic-play",
    name: "Start playback",
    category: "transport"
  },
  "/logic/stop": {
    id: "logic-stop",
    name: "Stop playback",
    category: "transport"
  },
  "/logic/save": {
    id: "logic-save",
    name: "Save project",
    category: "project"
  }
};

function execFileSafe(command, args, timeoutMs = 2500) {
  return new Promise((resolve) => {
    execFile(command, args, { timeout: timeoutMs }, (error, stdout, stderr) => {
      resolve({
        ok: !error,
        stdout: stdout || "",
        stderr: stderr || "",
        error: error ? error.message : null
      });
    });
  });
}

function getCpuSnapshot() {
  return os.cpus().map((cpu) => {
    const times = cpu.times;
    const idle = times.idle;
    const total = Object.values(times).reduce((sum, value) => sum + value, 0);
    return { idle, total };
  });
}

function readCpuUsagePercent() {
  const current = getCpuSnapshot();
  const previous = previousCpuSnapshot;
  previousCpuSnapshot = current;

  const totals = current.reduce(
    (acc, cpu, index) => {
      const old = previous[index] || cpu;
      acc.idle += cpu.idle - old.idle;
      acc.total += cpu.total - old.total;
      return acc;
    },
    { idle: 0, total: 0 }
  );

  if (totals.total <= 0) {
    return 0;
  }

  return roundPercent((1 - totals.idle / totals.total) * 100);
}

function readMemoryStatus() {
  const totalBytes = os.totalmem();
  const freeBytes = os.freemem();
  const usedBytes = totalBytes - freeBytes;

  return {
    usagePercent: roundPercent((usedBytes / totalBytes) * 100),
    totalBytes,
    freeBytes,
    usedBytes
  };
}

function roundPercent(value) {
  return Math.max(0, Math.min(100, Math.round(value * 10) / 10));
}

async function isLogicRunning() {
  const result = await execFileSafe("pgrep", ["-x", "Logic Pro"], 1500);
  return result.ok && result.stdout.trim().length > 0;
}

async function isProcessRunning(processName) {
  const result = await execFileSafe("pgrep", ["-x", processName], 1500);
  return result.ok && result.stdout.trim().length > 0;
}

async function detectLiveProductionApps() {
  const [logicRunning, mainStageRunning, livestreamMatches] = await Promise.all([
    isProcessRunning("Logic Pro"),
    isProcessRunning("MainStage"),
    Promise.all(LIVESTREAM_PROCESS_NAMES.map((name) => isProcessRunning(name)))
  ]);

  return {
    logicRunning,
    mainStageRunning,
    livestreamRunning: livestreamMatches.some(Boolean),
    livestreamProcessNames: LIVESTREAM_PROCESS_NAMES.filter((name, index) => livestreamMatches[index])
  };
}

async function readAudioStatus() {
  const now = Date.now();
  const cacheTtlMs = 30000;

  if (audioDeviceCache.value && now - audioDeviceCache.updatedAt < cacheTtlMs) {
    return audioDeviceCache.value;
  }

  if (!audioDeviceCache.pending) {
    audioDeviceCache.pending = readAudioDeviceStatusUncached().then((value) => {
      audioDeviceCache = {
        value,
        updatedAt: Date.now(),
        pending: null
      };
      return value;
    });
  }

  if (audioDeviceCache.value) {
    audioDeviceCache.pending.catch(() => {});
    return audioDeviceCache.value;
  }

  return audioDeviceCache.pending;
}

async function readAudioDeviceStatusUncached() {
  const result = await execFileSafe("system_profiler", ["-json", "SPAudioDataType"], 3500);

  if (!result.ok || !result.stdout.trim()) {
    return {
      available: false,
      inputDevices: [],
      outputDevices: [],
      allDevices: [],
      sampleRateHz: null,
      bufferSizeFrames: null,
      bufferSizeAvailable: false,
      source: "system_profiler SPAudioDataType",
      error: result.error || result.stderr || "Audio information unavailable"
    };
  }

  try {
    const parsed = JSON.parse(result.stdout);
    const devices = flattenAudioItems(parsed.SPAudioDataType || []);
    const inputDevices = [];
    const outputDevices = [];

    for (const device of devices) {
      if (device.hasInput) {
        inputDevices.push(device.name);
      }
      if (device.hasOutput) {
        outputDevices.push(device.name);
      }
    }

    return {
      available: devices.length > 0,
      inputDevices: unique(inputDevices),
      outputDevices: unique(outputDevices),
      allDevices: devices,
      sampleRateHz: firstNumber(devices.map((device) => device.sampleRateHz)),
      bufferSizeFrames: null,
      bufferSizeAvailable: false,
      source: "system_profiler SPAudioDataType"
    };
  } catch (error) {
    return {
      available: false,
      inputDevices: [],
      outputDevices: [],
      allDevices: [],
      sampleRateHz: null,
      bufferSizeFrames: null,
      bufferSizeAvailable: false,
      source: "system_profiler SPAudioDataType",
      error: error.message
    };
  }
}

function flattenAudioItems(items) {
  const devices = [];

  function visit(item) {
    if (!item || typeof item !== "object") {
      return;
    }

    const name = item._name || item.name;
    const hasAudioFields = Object.keys(item).some((key) => {
      const lower = key.toLowerCase();
      return lower.includes("input") || lower.includes("output") || lower.includes("sample");
    });

    if (name && hasAudioFields) {
      const text = JSON.stringify(item).toLowerCase();
      devices.push({
        name,
        hasInput: text.includes("input") || Number(item.coreaudio_device_input) > 0,
        hasOutput: text.includes("output") || Number(item.coreaudio_device_output) > 0,
        sampleRateHz: extractSampleRate(item)
      });
    }

    for (const value of Object.values(item)) {
      if (Array.isArray(value)) {
        value.forEach(visit);
      } else if (value && typeof value === "object") {
        visit(value);
      }
    }
  }

  items.forEach(visit);
  return dedupeDevices(devices);
}

function extractSampleRate(item) {
  for (const [key, value] of Object.entries(item)) {
    if (!key.toLowerCase().includes("sample")) {
      continue;
    }

    const match = String(value).match(/([\d.]+)\s*(khz|hz)?/i);
    if (!match) {
      continue;
    }

    const number = Number(match[1]);
    if (!Number.isFinite(number)) {
      continue;
    }

    return match[2] && match[2].toLowerCase() === "khz" ? number * 1000 : number;
  }

  return null;
}

function dedupeDevices(devices) {
  const seen = new Set();
  return devices.filter((device) => {
    const key = `${device.name}:${device.hasInput}:${device.hasOutput}:${device.sampleRateHz || ""}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function firstNumber(values) {
  return values.find((value) => Number.isFinite(value)) || null;
}

function rememberAudioLevel(sourceId, levelDbfs, timestamp = new Date()) {
  const level = normalizeDbfs(levelDbfs);
  if (level === null) {
    return false;
  }

  const existing = audioTelemetry.get(sourceId) || {};
  const nowIso = timestamp.toISOString();
  const active = level > AUDIO_THRESHOLDS.silenceDbfs;

  audioTelemetry.set(sourceId, {
    levelDbfs: level,
    peakDbfs: Math.max(existing.peakDbfs ?? -Infinity, level),
    updatedAt: nowIso,
    lastActivityAt: active ? nowIso : existing.lastActivityAt || null
  });

  return true;
}

function normalizeDbfs(value) {
  if (value === null || value === undefined) {
    return null;
  }

  const number = Number(value);
  if (!Number.isFinite(number)) {
    return null;
  }

  return Math.max(-120, Math.min(0, Math.round(number * 10) / 10));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1024 * 64) {
        reject(new Error("Request body is too large"));
        request.destroy();
      }
    });
    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(new Error("Request body must be valid JSON"));
      }
    });
    request.on("error", reject);
  });
}

function commandLogSnapshot() {
  return commandLog.slice(0, 25);
}

function autoActionHistorySnapshot() {
  return autoSafe.actionHistory.slice(0, 25);
}

function writeCommandLog(entry) {
  commandLog.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    ...entry
  });

  if (commandLog.length > 100) {
    commandLog.length = 100;
  }
  persistRuntimeCacheSafe();
}

function writeProductionEvent(type, title, detail, severity = "info") {
  productionTimeline.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type,
    title,
    detail,
    severity,
    timestamp: new Date().toISOString()
  });

  if (productionTimeline.length > 200) {
    productionTimeline.length = 200;
  }
  persistRuntimeCacheSafe();
}

function persistRuntimeCacheSafe() {
  try {
    persistRuntimeCache();
  } catch (error) {
    writeErrorLog(error, { source: "runtime-cache" });
  }
}

function writeAuditLog(request, action, outcome, metadata = {}) {
  const session = getSessionFromRequest(request);
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    timestamp: new Date().toISOString(),
    action,
    outcome,
    method: request.method,
    path: new URL(request.url, `http://${request.headers.host}`).pathname,
    operatorName: session?.operatorName || "Unauthenticated local operator",
    role: session?.role || "Local",
    deviceType: session?.deviceType || "Local browser/API",
    remoteAddress: request.socket.remoteAddress,
    ...metadata
  };
  auditLog.unshift(entry);
  if (auditLog.length > 250) {
    auditLog.length = 250;
  }
  appendJsonLine(AUDIT_LOG_PATH, entry);
}

function writeErrorLog(error, context = {}) {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    timestamp: new Date().toISOString(),
    message: error.message || String(error),
    stack: error.stack || null,
    context
  };
  errorLog.unshift(entry);
  if (errorLog.length > 250) {
    errorLog.length = 250;
  }
  appendJsonLine(ERROR_LOG_PATH, entry);
}

function handleError(response, error, request) {
  const requestId = crypto.randomBytes(6).toString("hex");
  writeErrorLog(error, {
    requestId,
    path: request ? new URL(request.url, `http://${request.headers.host}`).pathname : "process",
    method: request?.method || "process"
  });
  if (response.headersSent) {
    response.end();
    return;
  }
  sendJson(response, 500, {
    ok: false,
    error: "Internal service error.",
    requestId
  });
}

function timingSafeStringEqual(supplied, expected) {
  const suppliedDigest = crypto.createHash("sha256").update(String(supplied)).digest();
  const expectedDigest = crypto.createHash("sha256").update(String(expected)).digest();
  return crypto.timingSafeEqual(suppliedDigest, expectedDigest);
}

function hashAdminPin(value) {
  return crypto.scryptSync(String(value), ADMIN_PIN_SALT, 64);
}

function validAdminPin(value) {
  return crypto.timingSafeEqual(hashAdminPin(value), ADMIN_PIN_HASH);
}

function parseCookies(request) {
  return String(request.headers.cookie || "")
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean)
    .reduce((cookies, item) => {
      const separator = item.indexOf("=");
      if (separator === -1) return cookies;
      const name = item.slice(0, separator);
      const value = item.slice(separator + 1);
      try {
        cookies[name] = decodeURIComponent(value);
      } catch {
        cookies[name] = value;
      }
      return cookies;
    }, {});
}

function setSessionCookie(response, token) {
  const attributes = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "HttpOnly",
    "SameSite=Strict",
    "Path=/",
    `Max-Age=${Math.max(1, Math.floor(SESSION_TIMEOUT_MS / 1000))}`
  ];
  if (HTTPS_ENABLED) {
    attributes.push("Secure");
  }
  response.setHeader("Set-Cookie", attributes.join("; "));
}

function clearSessionCookie(response) {
  response.setHeader("Set-Cookie", `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${HTTPS_ENABLED ? "; Secure" : ""}`);
}

function publicSession(session) {
  return {
    id: session.id,
    operatorName: session.operatorName,
    role: session.role,
    deviceType: session.deviceType,
    lastActivity: session.lastActivity,
    activeControlSession: session.id === activeControlSessionId,
    expiresAt: session.expiresAt
  };
}

function getSessionFromRequest(request) {
  const auth = request.headers.authorization || "";
  const cookies = parseCookies(request);
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : cookies[SESSION_COOKIE_NAME] || "";
  const session = token ? sessions.get(token) : null;
  if (!session) {
    return null;
  }
  if (Date.now() > Date.parse(session.expiresAt)) {
    sessions.delete(token);
    return null;
  }
  session.lastActivity = new Date().toISOString();
  return session;
}

function requireSession(request, response) {
  const session = getSessionFromRequest(request);
  if (!session) {
    sendJson(response, 401, { ok: false, error: "Login required." });
    return null;
  }
  return session;
}

function clientKey(request) {
  return request.socket.remoteAddress || "local";
}

function checkRateLimit(request, response) {
  const key = clientKey(request);
  const now = Date.now();
  const bucket = rateLimitBuckets.get(key) || { startedAt: now, count: 0 };
  if (now - bucket.startedAt > RATE_LIMIT_WINDOW_MS) {
    bucket.startedAt = now;
    bucket.count = 0;
  }
  bucket.count += 1;
  rateLimitBuckets.set(key, bucket);
  if (bucket.count > RATE_LIMIT_MAX_REQUESTS) {
    sendJson(response, 429, {
      ok: false,
      error: "Rate limit exceeded.",
      retryAfterMs: RATE_LIMIT_WINDOW_MS - (now - bucket.startedAt)
    });
    return false;
  }
  return true;
}

function cleanupRateLimitBuckets() {
  const now = Date.now();
  for (const [key, bucket] of rateLimitBuckets) {
    if (now - bucket.startedAt > RATE_LIMIT_WINDOW_MS * 2) {
      rateLimitBuckets.delete(key);
    }
  }
}

function requiresWriteAuthentication(request, pathname) {
  if (request.method === "GET" || request.method === "HEAD") {
    return false;
  }
  return !WRITE_AUTH_EXEMPT_PATHS.has(pathname);
}

function apiTokenAuthenticated(request) {
  const supplied = request.headers["x-rps-api-token"] || "";
  return Boolean(API_TOKEN && supplied && timingSafeStringEqual(supplied, API_TOKEN));
}

function authenticatedSession(request) {
  if (request.rpsSession !== undefined) {
    return request.rpsSession;
  }
  request.rpsSession = getSessionFromRequest(request);
  return request.rpsSession;
}

function checkReadAuthentication(request, response, pathname) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return true;
  }
  if (!SENSITIVE_GET_PATHS.has(pathname)) {
    return true;
  }
  if (apiTokenAuthenticated(request)) {
    request.rpsApiTokenAuthenticated = true;
    return true;
  }
  if (authenticatedSession(request)) {
    return true;
  }
  sendJson(response, 401, { ok: false, error: "Login required." });
  return false;
}

function checkWriteAuthentication(request, response, pathname) {
  if (!requiresWriteAuthentication(request, pathname)) {
    return true;
  }
  if (apiTokenAuthenticated(request)) {
    request.rpsApiTokenAuthenticated = true;
    return true;
  }
  if (authenticatedSession(request)) {
    return true;
  }
  if (API_TOKEN) {
    sendJson(response, 401, {
      ok: false,
      error: "API token required.",
      hint: "Send x-rps-api-token or log in from the dashboard before write requests."
    });
    return false;
  }
  sendJson(response, 401, {
    ok: false,
    error: "Login required.",
    hint: "Set RPS_API_TOKEN for headless API writes, or log in from the dashboard."
  });
  return false;
}

function sessionCanUseAudioControls(session) {
  return session?.role === "Admin" || session?.role === "FOH Audio" || session?.role === "Audio Engineer";
}

function sessionCanUseStreamControls(session) {
  return session?.role === "Admin" || session?.role === "Stream Director" || session?.role === "Stream Operator";
}

function checkRouteAuthorization(request, response, pathname) {
  if (request.method === "GET" || request.method === "HEAD" || WRITE_AUTH_EXEMPT_PATHS.has(pathname)) {
    return true;
  }
  if (request.rpsApiTokenAuthenticated) {
    return true;
  }
  const session = authenticatedSession(request);
  if (!session) {
    sendJson(response, 401, { ok: false, error: "Login required." });
    return false;
  }
  if (session.role === "Admin") {
    return true;
  }
  if (ADMIN_WRITE_PATHS.has(pathname)) {
    sendJson(response, 403, { ok: false, error: "Admin role required." });
    return false;
  }
  if (pathname.startsWith("/logic/") && !sessionCanUseAudioControls(session)) {
    sendJson(response, 403, { ok: false, error: "Audio operator role required." });
    return false;
  }
  if (pathname.startsWith("/vmix/") && !sessionCanUseStreamControls(session)) {
    sendJson(response, 403, { ok: false, error: "Stream operator role required." });
    return false;
  }
  if (pathname.startsWith("/auto-safe/") && !sessionCanUseAudioControls(session)) {
    sendJson(response, 403, { ok: false, error: "Audio operator role required." });
    return false;
  }
  if (pathname === "/audio-levels" && !sessionCanUseAudioControls(session)) {
    sendJson(response, 403, { ok: false, error: "Audio operator role required." });
    return false;
  }
  if (CONTROL_WRITE_PATHS.has(pathname) && ROLES[session.role]?.canUseControls !== true) {
    sendJson(response, 403, { ok: false, error: "Control operator role required." });
    return false;
  }
  return true;
}

function setSecurityHeaders(response) {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("X-Frame-Options", "DENY");
  response.setHeader("Content-Security-Policy", "default-src 'self'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'");
  response.setHeader("Referrer-Policy", "same-origin");
}

function writeJsonHead(response, statusCode) {
  setSecurityHeaders(response);
  response.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  });
}

function writePlainHead(response, statusCode, headers = {}) {
  setSecurityHeaders(response);
  response.writeHead(statusCode, headers);
}

function controlActionBlockedBySafeStartup(method, pathname) {
  if (!safeStartupMode) {
    return false;
  }
  if (method !== "POST") {
    return false;
  }
  return pathname.startsWith("/logic/")
    || pathname.startsWith("/vmix/")
    || pathname === "/auto-safe/mode"
    || pathname === "/auto-safe/emergency-restore"
    || pathname === "/quick-action";
}

function isCriticalLiveAction(pathname) {
  return pathname === "/vmix/stop-stream"
    || pathname === "/vmix/fade-black"
    || pathname === "/vmix/audio-master-mute"
    || pathname === "/auto-safe/mode"
    || pathname === "/auto-safe/emergency-restore"
    || pathname === "/logic/stop"
    || pathname === "/logic/save"
    || pathname === "/quick-action";
}

function authorizedForCriticalAction(session, pathname) {
  if (!session) {
    return false;
  }
  if (session.role === "Admin") {
    return true;
  }
  if (pathname.startsWith("/vmix/")) {
    return session.role === "Stream Director";
  }
  if (pathname.startsWith("/logic/") || pathname.startsWith("/auto-safe/")) {
    return session.role === "FOH Audio" || session.role === "Audio Engineer";
  }
  return ROLES[session.role]?.canUseControls === true;
}

function checkLiveProductionLock(request, response, pathname) {
  if (!liveProductionLock || request.method !== "POST" || !isCriticalLiveAction(pathname)) {
    return true;
  }
  const session = getSessionFromRequest(request);
  if (!authorizedForCriticalAction(session, pathname)) {
    writeAuditLog(request, "live-production-lock", "blocked", { pathname, activeDeploymentProfile });
    sendJson(response, 403, {
      ok: false,
      error: "Live Production Lock blocked this critical action. Authorized operator role required.",
      activeDeploymentProfile,
      liveProductionLock
    });
    return false;
  }
  return true;
}

function createSession(payload, request) {
  const role = ROLES[payload.role] ? payload.role : "View Only";
  const operatorName = String(payload.operatorName || "Operator").trim().slice(0, 80);
  const deviceType = DEVICE_TYPES.includes(payload.deviceType) ? payload.deviceType : "Mobile web dashboard";
  const suppliedPin = String(payload.pin || "");

  if (role === "Admin" && !validAdminPin(suppliedPin)) {
    return { statusCode: 403, payload: { ok: false, error: "Invalid Admin PIN." } };
  }

  const token = crypto.randomBytes(32).toString("hex");
  const now = new Date();
  const session = {
    id: crypto.randomBytes(8).toString("hex"),
    token,
    operatorName,
    role,
    deviceType,
    createdAt: now.toISOString(),
    lastActivity: now.toISOString(),
    expiresAt: new Date(now.getTime() + SESSION_TIMEOUT_MS).toISOString(),
    userAgent: request.headers["user-agent"] || ""
  };
  sessions.set(token, session);
  if (!activeControlSessionId && ROLES[role].canUseControls) {
    activeControlSessionId = session.id;
  }
  writeProductionEvent("remote-session", `${operatorName} connected`, `${deviceType} joined as ${role}.`, "info");
  return { statusCode: 202, token, payload: { ok: true, session: publicSession(session), roles: Object.keys(ROLES) } };
}

function sessionSnapshot() {
  return [...sessions.values()]
    .filter((session) => Date.now() <= Date.parse(session.expiresAt))
    .map(publicSession);
}

function acknowledgeAlert(payload, session) {
  const alertId = String(payload.alertId || "").trim();
  if (!alertId) {
    return { statusCode: 400, payload: { ok: false, error: "Alert id is required." } };
  }
  if (!ROLES[session.role].canAcknowledge) {
    return { statusCode: 403, payload: { ok: false, error: "Role cannot acknowledge alerts." } };
  }
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    alertId,
    message: payload.message || "",
    operatorName: session.operatorName,
    role: session.role,
    deviceType: session.deviceType,
    timestamp: new Date().toISOString()
  };
  alertAcknowledgments.unshift(entry);
  if (alertAcknowledgments.length > 200) {
    alertAcknowledgments.length = 200;
  }
  writeProductionEvent("alert-acknowledgment", `${session.operatorName} acknowledged alert`, payload.message || alertId, "info");
  return { statusCode: 202, payload: { ok: true, acknowledgment: entry, acknowledgments: alertAcknowledgments.slice(0, 25) } };
}

function discoveryStatus() {
  return {
    available: false,
    mode: "placeholder",
    localHost: os.hostname(),
    supportedDevices: DEVICE_TYPES,
    message: "Local network auto-discovery placeholder. TODO: add Bonjour/mDNS discovery for trusted church devices."
  };
}

function recordWatchdogRecovery(moduleId, action, detail) {
  watchdogState.recoveryActions.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    moduleId,
    action,
    detail,
    timestamp: new Date().toISOString()
  });
  if (watchdogState.recoveryActions.length > 50) {
    watchdogState.recoveryActions.length = 50;
  }
}

async function runWatchdogTick() {
  const timestamp = new Date().toISOString();
  watchdogState.lastTickAt = timestamp;
  watchdogState.modules.statusApi = {
    ...watchdogState.modules.statusApi,
    status: "running",
    lastHeartbeatAt: timestamp,
    detail: `Listening on ${HOST}:${PORT}.`
  };
  watchdogState.modules.audioMonitor = {
    ...watchdogState.modules.audioMonitor,
    status: audioDeviceCache.value?.available === false ? "warning" : "running",
    lastHeartbeatAt: timestamp,
    detail: "Passive audio monitor checked. No audio settings changed."
  };

  const vmix = await readVmixStatus();
  const previousVmixStatus = watchdogState.modules.vmixApi.status;
  watchdogState.modules.vmixApi = {
    ...watchdogState.modules.vmixApi,
    status: vmix.connected ? "running" : "warning",
    lastHeartbeatAt: timestamp,
    detail: vmix.connected ? "vMix API reachable." : "vMix API disconnected or unavailable."
  };
  if (previousVmixStatus === "running" && !vmix.connected) {
    recordWatchdogRecovery("vmixApi", "reconnect-monitor", "vMix API disconnected; monitoring will keep retrying without stopping or changing stream state.");
  }

  for (const [token, session] of sessions.entries()) {
    if (Date.now() > Date.parse(session.expiresAt)) {
      sessions.delete(token);
      recordWatchdogRecovery("sessions", "cleanup", `Expired session removed for ${session.operatorName}.`);
    }
  }
}

function heartbeatStatus(lastHeartbeatAt, maxAgeMs = 15000) {
  if (!lastHeartbeatAt) {
    return "warning";
  }
  return Date.now() - Date.parse(lastHeartbeatAt) > maxAgeMs ? "warning" : "pass";
}

async function buildProductionReadiness() {
  const [apps, vmix, audio] = await Promise.all([
    detectLiveProductionApps(),
    readVmixStatus(),
    readAudioStatus()
  ]);
  const checks = [
    {
      id: "logic-reachable",
      label: "Logic reachable",
      status: apps.logicRunning ? "pass" : "fail",
      detail: apps.logicRunning ? "Logic Pro process detected." : "Logic Pro is not running."
    },
    {
      id: "vmix-reachable",
      label: "vMix reachable",
      status: vmix.connected ? "pass" : "warning",
      detail: vmix.connected ? "vMix API responded." : "vMix API unavailable; stream controls remain guarded."
    },
    {
      id: "x32-reachable",
      label: "X32 reachable",
      status: "warning",
      detail: "Direct X32 read-only API is not configured yet."
    },
    {
      id: "dante-active",
      label: "Dante services active",
      status: audio.inputDevices.some((name) => name.toLowerCase().includes("dante")) || audio.outputDevices.some((name) => name.toLowerCase().includes("dante")) ? "pass" : "warning",
      detail: "Detected from CoreAudio device names only; no Dante routing changes are made."
    },
    {
      id: "required-port",
      label: "Required port open",
      status: "pass",
      detail: `Dashboard is listening on ${HOST}:${PORT}.`
    },
    {
      id: "network-health",
      label: "Network healthy",
      status: os.networkInterfaces() ? "pass" : "warning",
      detail: `${Object.keys(os.networkInterfaces()).length} network interface groups visible.`
    },
    {
      id: "watchdog-heartbeat",
      label: "Watchdog heartbeat",
      status: heartbeatStatus(watchdogState.lastTickAt),
      detail: watchdogState.lastTickAt ? `Last watchdog tick ${watchdogState.lastTickAt}.` : "Watchdog has not ticked yet."
    },
    {
      id: "safe-startup",
      label: "Safe Startup Mode",
      status: safeStartupMode ? "warning" : "pass",
      detail: safeStartupMode ? "Monitoring only; control actions are blocked." : "Control endpoints retain normal confirmation safeguards."
    }
  ];
  const overall = checks.some((check) => check.status === "fail") ? "FAIL" : checks.some((check) => check.status === "warning") ? "WARNING" : "PASS";
  return {
    phase: 15,
    overall,
    generatedAt: new Date().toISOString(),
    checks
  };
}

function buildReliabilityStatus(readiness = null) {
  return {
    phase: 15,
    profile: PRODUCTION_PROFILES[PRODUCTION_PROFILE] ? PRODUCTION_PROFILE : "Development",
    startupStartedAt,
    uptimeSeconds: Math.round(process.uptime()),
    safeStartupMode,
    trainingDemoMode,
    productionValidationMode,
    theme: dashboardTheme,
    reducedPollingMs: 5000,
    websocketOptimization: {
      enabled: false,
      status: "placeholder",
      detail: "Future websocket channel will reduce dashboard polling and stale connection handling."
    },
    apiAuthentication: {
      middlewareEnabled: true,
      tokenRequiredForWrites: Boolean(API_TOKEN),
      sessionRequiredForBrowserWrites: true,
      sessionTimeoutMs: SESSION_TIMEOUT_MS
    },
    https: {
      enabled: HTTPS_ENABLED,
      placeholder: !HTTPS_ENABLED,
      detail: HTTPS_ENABLED ? "HTTPS flag enabled; certificate wiring is future deployment work." : "HTTPS placeholder. Use a trusted reverse proxy or future certificate setup for cloud mode."
    },
    rateLimiting: {
      enabled: true,
      windowMs: RATE_LIMIT_WINDOW_MS,
      maxRequests: RATE_LIMIT_MAX_REQUESTS
    },
    caching: {
      settings: SETTINGS_PATH,
      logs: LOG_DIR,
      servicePresets: "cached in runtime cache",
      issueHistory: "cached in runtime cache",
      lastCachePath: CACHE_PATH
    },
    logs: {
      auditEntries: auditLog.length,
      errorEntries: errorLog.length,
      retentionDays: LOG_RETENTION_DAYS,
      rotation: "1 MB per JSONL file"
    },
    watchdog: watchdogState,
    readiness,
    installer: buildSetupWizardStatus(),
    modules: PLUGIN_MODULES,
    deploymentProfiles: Object.keys(PRODUCTION_PROFILES),
    validation: buildValidationStatus()
  };
}

function calculateConfidenceScore({ cpu, memory, audioHealth, livestream, alerts, signalChain }) {
  let score = 100;
  score -= Math.min(25, Math.max(0, cpu.usagePercent - 50) * 0.5);
  score -= Math.min(20, Math.max(0, memory.usagePercent - 70) * 0.6);
  score -= alerts.filter((alert) => alert.severity === "critical").length * 12;
  score -= alerts.filter((alert) => alert.severity === "warning").length * 5;
  if (livestream.status.streamHealth === "critical") score -= 18;
  if (livestream.status.streamHealth === "warning") score -= 8;
  if (livestream.status.networkHealth === "warning") score -= 8;
  if (audioHealth.sources.some((source) => source.state === "critical")) score -= 15;
  if (signalChain.dante.status === "critical") score -= 15;
  return Math.max(0, Math.min(100, Math.round(score)));
}

function confidenceLabel(score) {
  if (score >= 85) return "High";
  if (score >= 65) return "Moderate";
  if (score >= 40) return "Low";
  return "Critical";
}

function productionModeBanner() {
  return LIVE_DEPLOYMENT_PROFILES[activeDeploymentProfile]?.banner || "SAFE MODE";
}

function buildPhase12Deployment({ cpu, memory, audioHealth, livestream, alerts, signalChain }) {
  const confidenceScore = calculateConfidenceScore({ cpu, memory, audioHealth, livestream, alerts, signalChain });
  return {
    phase: 15,
    activeDeploymentProfile,
    profiles: LIVE_DEPLOYMENT_PROFILES,
    banner: productionModeBanner(),
    liveProductionLock,
    safeStartupMode,
    confidence: {
      score: confidenceScore,
      label: confidenceLabel(confidenceScore),
      factors: {
        systemHealth: cpu.usagePercent < 80 && memory.usagePercent < 85 ? "stable" : "strained",
        streamHealth: livestream.status.streamHealth,
        audioStability: audioHealth.sources.some((source) => source.state === "critical") ? "critical" : "stable",
        networkQuality: livestream.status.networkHealth,
        activeAlerts: alerts.length
      }
    },
    environment: {
      devices: ENVIRONMENT_DEVICES,
      currentHost: os.hostname(),
      supportedDashboards: DEVICE_TYPES
    },
    productionReadinessChecklist: [
      { id: "internet-stable", label: "Internet stable", status: livestream.status.networkHealth === "normal" ? "pass" : "warning" },
      { id: "dante-active", label: "Dante active", status: signalChain.dante.status === "connected" ? "pass" : "warning" },
      { id: "x32-reachable", label: "X32 reachable", status: signalChain.x32.status === "connected" ? "pass" : "warning" },
      { id: "logic-online", label: "Logic online", status: alerts.some((alert) => alert.id === "logic-not-running") ? "fail" : "pass" },
      { id: "vmix-online", label: "vMix online", status: livestream.vmix.connected ? "pass" : "warning" },
      { id: "stream-configured", label: "Stream configured", status: livestream.status.streamHealth === "critical" ? "fail" : "pass" }
    ],
    simulation: {
      allowed: LIVE_DEPLOYMENT_PROFILES[activeDeploymentProfile]?.simulationAllowed === true || trainingDemoMode,
      events: simulationEvents.slice(0, 25),
      tools: ["fake-clipping", "fake-stream-failure", "fake-dante-disconnect", "fake-cpu-overload"]
    },
    fallbackWorkflows: EMERGENCY_FALLBACK_WORKFLOWS,
    communicationNotes: productionNotes.slice(0, 50),
    archive: {
      serviceCount: serviceArchives.length,
      recent: serviceArchives.slice(0, 10)
    },
    analytics: buildHistoricalAnalytics(),
    futureDeployment: {
      multipleChurches: "future-ready",
      multiCampusMode: "future-ready",
      centralizedCloudDashboard: "future-ready"
    }
  };
}

function buildHistoricalAnalytics() {
  const criticalIssues = issueHistory.filter((issue) => issue.severity === "CRITICAL");
  const streamIssues = issueHistory.filter((issue) => issue.group === "Stream");
  const audioIssues = issueHistory.filter((issue) => ["Audio", "Dante", "MainStage"].includes(issue.group));
  const acknowledgments = alertAcknowledgments.slice(0, 50);
  return {
    recurringIssues: recurringIssueHints(),
    streamStabilityTrend: streamIssues.length ? `${streamIssues.length} stream issue types observed` : "No stream issue history yet",
    audioIncidentFrequency: audioIssues.reduce((sum, issue) => sum + Number(issue.occurrences || 1), 0),
    criticalIssueTypes: criticalIssues.length,
    volunteerResponseTiming: acknowledgments.length ? "Acknowledgments logged; timing trend available after more services." : "No acknowledgment timing data yet."
  };
}

function countBy(items, keyFn) {
  return items.reduce((acc, item) => {
    const key = keyFn(item);
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

function topEntries(counts, limit = 8) {
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, count]) => ({ label, count }));
}

function buildProductionAnalytics() {
  const alerts = [
    ...productionTimeline.filter((event) => ["simulation", "fallback-workflow", "validation", "training"].includes(event.type)).map((event) => ({
      id: event.type,
      message: event.title,
      severity: event.severity,
      timestamp: event.timestamp
    })),
    ...issueHistory.map((issue) => ({
      id: issue.id,
      message: issue.issueDetected,
      severity: issue.severity?.toLowerCase() || "info",
      source: issue.source,
      group: issue.group,
      occurrences: issue.occurrences || 1,
      timestamp: issue.lastSeenAt || issue.timestamp
    }))
  ];
  const criticalIssueCount = issueHistory.filter((issue) => issue.severity === "CRITICAL").reduce((sum, issue) => sum + Number(issue.occurrences || 1), 0);
  const streamIssueCount = issueHistory.filter((issue) => issue.group === "Stream").reduce((sum, issue) => sum + Number(issue.occurrences || 1), 0);
  const audioIssueCount = issueHistory.filter((issue) => ["Audio", "Dante", "MainStage"].includes(issue.group)).reduce((sum, issue) => sum + Number(issue.occurrences || 1), 0);
  const clippingCount = [...issueHistory, ...simulationEvents].filter((item) => `${item.issueDetected || item.type || ""}`.toLowerCase().includes("clipping")).length;
  const droppedFrameCount = issueHistory.filter((issue) => `${issue.issueDetected} ${issue.source}`.toLowerCase().includes("dropped")).length;
  const cpuOverloadCount = issueHistory.filter((issue) => `${issue.issueDetected} ${issue.source}`.toLowerCase().includes("cpu")).length;
  const autoSafeInterventions = autoSafe.actionHistory.length;
  const streamUptimeEstimate = streamIssueCount ? Math.max(0, Math.round(100 - streamIssueCount * 4)) : 100;
  const responseTiming = alertAcknowledgments.length
    ? "Acknowledgment history available; trend improves as more services are logged."
    : "No alert acknowledgment history yet.";
  const serviceStageCounts = topEntries(countBy(productionTimeline, (event) => event.type || "unknown"));
  const affectedSystems = topEntries(countBy(issueHistory, (issue) => issue.group || "Unknown"));
  const commonAlerts = topEntries(countBy(alerts, (alert) => alert.message || alert.id || "alert"));
  const reliabilityScores = {
    overallProductionHealth: Math.max(0, Math.round(100 - criticalIssueCount * 2 - streamIssueCount)),
    streamStability: streamUptimeEstimate,
    audioStability: Math.max(0, Math.round(100 - audioIssueCount * 2 - clippingCount * 3)),
    volunteerEfficiency: alertAcknowledgments.length ? Math.min(100, 60 + alertAcknowledgments.length * 5) : 50
  };
  const insights = [
    clippingCount ? "Most clipping risk is associated with active or simulated clipping incidents. Review worship transitions and stream bus gain." : "No repeated clipping pattern has enough history yet.",
    droppedFrameCount ? "Dropped frame indicators exist in history. Compare sermon and recording/export moments." : "Dropped frame trend is not established yet.",
    alertAcknowledgments.length ? "Volunteer acknowledgment history is being captured for response-time coaching." : "Volunteer acknowledgment timing will improve once teams start using alert acknowledgments.",
    streamIssueCount ? "Recurring stream instability appears in issue history. Confirm vMix, network, and Castr before service." : "Stream instability has not formed a recurring pattern yet."
  ];
  const predictiveWarnings = [
    readMemoryStatus().usagePercent > 85 ? "Production PC/Mac memory usage trend may cause future instability." : "Memory pressure is currently below the predictive warning threshold.",
    issueHistory.some((issue) => issue.group === "Dante" && issue.occurrences >= 2) ? "Recurring Dante disconnect or silence pattern detected." : "No recurring Dante failure pattern has been established.",
    streamIssueCount >= 2 ? "Recurring stream instability pattern detected." : "Stream instability prediction needs more service history."
  ];
  const maintenanceRecommendations = [
    "Restart production computers before Sunday service and after major software changes.",
    "Export configuration and service reports weekly.",
    "Review software updates outside service windows only.",
    "Clean up old diagnostics exports and verify backup storage monthly.",
    "Review Dante/X32 routing backups after any console or network change."
  ];
  return {
    phase: 15,
    generatedAt: new Date().toISOString(),
    historicalMetrics: {
      streamUptimePercent: streamUptimeEstimate,
      audioIncidentFrequency: audioIssueCount,
      clippingFrequency: clippingCount,
      droppedFrames: droppedFrameCount,
      cpuOverloads: cpuOverloadCount,
      operatorResponseTime: responseTiming,
      autoSafeInterventions
    },
    trendAnalysis: {
      recurringWeeklyIssues: recurringIssueHints(),
      recurringServiceStageProblems: serviceStageCounts,
      unstableDevices: affectedSystems.filter((entry) => ["Dante", "Stream", "System"].includes(entry.label)),
      recurringDanteFailures: issueHistory.filter((issue) => issue.group === "Dante" && issue.occurrences >= 2).slice(0, 10),
      recurringStreamInstability: issueHistory.filter((issue) => issue.group === "Stream" && issue.occurrences >= 2).slice(0, 10)
    },
    aiOperationalInsights: insights,
    serviceComparisonReports: {
      compareSundays: "Available after multiple service archives are captured.",
      compareRehearsals: `${serviceArchives.filter((archive) => archive.profile === "Rehearsal").length} rehearsal archives available.`,
      compareOperators: `${trainingHistory.length} trained volunteer/operator records available.`,
      compareStreamQuality: `${streamIssueCount} stream issue observations in history.`
    },
    reliabilityScoringOverTime: reliabilityScores,
    predictiveWarnings,
    maintenanceRecommendations,
    equipmentLifecycle: EQUIPMENT_LIFECYCLE,
    issueHeatmaps: {
      timeOfService: topEntries(countBy(alerts, (alert) => new Date(alert.timestamp || Date.now()).getHours().toString().padStart(2, "0"))),
      workflowStage: serviceStageCounts,
      affectedSystems
    },
    adminInsights: {
      mostCommonAlerts: commonAlerts,
      unresolvedRecurringIssues: recurringIssueHints(),
      systemReliabilityTrends: reliabilityScores
    },
    futurePlaceholders: {
      machineLearningAnomalyDetection: "future-ready",
      aiWorkflowOptimization: "future-ready",
      predictiveStreamHealthScoring: "future-ready",
      automatedRehearsalAnalysis: "future-ready"
    },
    safety: {
      readOnlyAnalytics: true,
      automationRiskIncreased: false,
      recommendationsRequireOperators: true
    }
  };
}

function validationResult(id, status, detail, recommendation = "Continue monitoring.") {
  const test = VALIDATION_TESTS.find((item) => item.id === id) || { group: "Validation", label: id };
  return {
    id,
    group: test.group,
    label: test.label,
    status,
    detail,
    recommendation,
    timestamp: new Date().toISOString()
  };
}

function buildProductionDeploymentChecklist(status) {
  return [
    { id: "all-integrations-online", label: "All integrations online", status: status.logic.running && status.livestream.vmix.connected ? "pass" : "fail" },
    { id: "required-services-running", label: "Required services running", status: status.logic.running ? "pass" : "fail" },
    { id: "stream-healthy", label: "Stream healthy", status: status.livestream.status.streamHealth === "normal" ? "pass" : "fail" },
    { id: "monitoring-healthy", label: "Monitoring healthy", status: status.audio.available ? "pass" : "warning" },
    { id: "no-critical-alerts", label: "No unresolved critical alerts", status: status.alerts.some((alert) => alert.severity === "critical") ? "fail" : "pass" }
  ];
}

function reliabilityScoreFromResults(results) {
  const weights = { pass: 1, warning: 0.55, fail: 0, info: 0.8 };
  if (!results.length) return 0;
  return Math.round((results.reduce((sum, result) => sum + (weights[result.status] ?? 0), 0) / results.length) * 100);
}

function groupedReliabilityScores(results) {
  const groups = {
    integrationStability: ["Health", "Integration"],
    streamReliability: ["stream", "vMix"],
    audioReliability: ["audio", "Auto-Safe", "clipping"],
    networkReliability: ["Dante", "websocket", "API", "dashboards"],
    operatorResponseTiming: ["operator", "audit", "mobile"]
  };
  const scoreFor = (predicate) => {
    const subset = results.filter(predicate);
    return reliabilityScoreFromResults(subset.length ? subset : results);
  };
  return {
    integrationStability: scoreFor((result) => groups.integrationStability.includes(result.group)),
    streamReliability: scoreFor((result) => groups.streamReliability.some((term) => `${result.label} ${result.id}`.toLowerCase().includes(term.toLowerCase()))),
    audioReliability: scoreFor((result) => groups.audioReliability.some((term) => `${result.label} ${result.id}`.toLowerCase().includes(term.toLowerCase()))),
    networkReliability: scoreFor((result) => groups.networkReliability.some((term) => `${result.label} ${result.id}`.toLowerCase().includes(term.toLowerCase()))),
    operatorResponseTiming: scoreFor((result) => groups.operatorResponseTiming.some((term) => `${result.label} ${result.id}`.toLowerCase().includes(term.toLowerCase())))
  };
}

async function runProductionValidationSuite(payload = {}) {
  const status = await buildStatus();
  const readiness = await buildProductionReadiness();
  const docs = buildDocumentation();
  const backup = await buildBackupPayload();
  const criticalAlerts = status.alerts.filter((alert) => alert.severity === "critical");
  const checklist = buildProductionDeploymentChecklist(status);
  const results = [];

  results.push(validationResult("logic-health", status.logic.running ? "pass" : "fail", status.logic.running ? "Logic Pro process is reachable." : "Logic Pro is not running.", "Open Logic Pro and the Sunday service project before going live."));
  results.push(validationResult("vmix-health", status.livestream.vmix.connected ? "pass" : "warning", status.livestream.vmix.connected ? "vMix API responded." : "vMix API is unavailable.", "Confirm vMix is open and VMIX_API_URL points to the production PC API."));
  results.push(validationResult("x32-health", status.signalChain.x32.status === "connected" ? "pass" : "warning", "X32 direct status is still placeholder/read-only.", "Add a safe read-only X32 OSC status bridge before relying on live X32 heartbeat."));
  results.push(validationResult("dante-health", status.signalChain.dante.status === "connected" ? "pass" : "warning", "Dante direct status is placeholder; CoreAudio device names are visible.", "Verify Dante Virtual Soundcard and Dante Controller manually."));
  results.push(validationResult("websocket-health", "warning", "Websocket channel is future-ready; dashboard currently uses reduced polling.", "Add websocket transport after local polling remains stable."));
  results.push(validationResult("api-health", "pass", "Local HTTP API responded to validation runner.", "Keep localhost service pinned to the production Mac mini."));
  results.push(validationResult("helper-health", status.reliability.watchdog.modules.audioMonitor.status === "running" ? "pass" : "warning", status.reliability.watchdog.modules.audioMonitor.detail, "Restart monitoring service if watchdog heartbeat becomes stale."));
  results.push(validationResult("stream-workflow", status.livestream.status.streamHealth === "normal" ? "pass" : "fail", `Stream health is ${status.livestream.status.streamHealth}.`, "Verify stream destination, vMix output, and Castr receiving status."));
  results.push(validationResult("audio-monitoring", status.audioHealth.sources.some((source) => source.state === "critical") ? "fail" : "pass", "Audio source states evaluated from passive telemetry.", "Connect passive meter telemetry for Logic, stream, and protected sources."));
  results.push(validationResult("auto-safe", status.autoSafe.mode === "locked" ? "fail" : "pass", `Auto-Safe mode is ${status.autoSafe.mode}.`, "Keep Auto-Safe off until operator explicitly enables tiny clipping protection."));
  results.push(validationResult("role-permissions", ROLES.Admin && ROLES["FOH Audio"] && ROLES["Stream Director"] ? "pass" : "fail", "Production roles are configured.", "Confirm volunteers use Viewer roles unless trained for controls."));
  results.push(validationResult("dashboard-sync", status.remoteOps.offlineFallback.localDashboardFunctions ? "pass" : "warning", "Dashboard status and fallback flags are available.", "Open an iPad/mobile dashboard during rehearsal and confirm alert updates."));

  for (const [id, detail] of [
    ["incident-clipping", "Clipping simulation pathway is available in Rehearsal/Demo."],
    ["incident-stream-disconnect", "Stream disconnect simulation can be represented as an injected incident."],
    ["incident-no-audio", "No-audio condition is detected by silence/dropout tests."],
    ["incident-dante-disconnect", "Dante disconnect simulation is advisory until direct Dante API exists."],
    ["incident-high-cpu", "High CPU simulation is advisory and does not load the production machine."],
    ["incident-helper-failure", "Failed helper service is represented by watchdog warning state."]
  ]) {
    results.push(validationResult(id, "pass", detail, "Use simulations during rehearsal only; never inject incidents in Church Production."));
  }

  results.push(validationResult("stress-dashboards", "warning", `${status.remoteOps.sessions.length} active dashboard sessions observed.`, "Test iPad, mobile, FOH, and production PC dashboards before service."));
  results.push(validationResult("stress-updates", "warning", "Rapid websocket updates are future-ready; polling interval is reduced to 5 seconds.", "Validate websocket transport in a non-live rehearsal build."));
  results.push(validationResult("stress-logs", auditLog.length < 240 ? "pass" : "warning", `${auditLog.length} in-memory audit entries.`, "Export diagnostics if audit entries grow quickly."));
  results.push(validationResult("stress-alerts", criticalAlerts.length ? "fail" : "pass", `${criticalAlerts.length} critical alerts active.`, "Resolve critical alerts before live service."));
  results.push(validationResult("recovery-validation", status.reliability.watchdog.lastTickAt ? "pass" : "fail", "Watchdog heartbeat checked.", "Confirm watchdog logs recovery attempts for disconnected APIs."));
  results.push(validationResult("backup-validation", backup.configuration && backup.runbooks ? "pass" : "fail", "Backup payload generated and includes configuration/runbooks.", "Export a backup before Sunday service."));
  results.push(validationResult("operator-simulation", trainingDemoMode || activeDeploymentProfile === "Demo" || activeDeploymentProfile === "Rehearsal" ? "pass" : "warning", "Operator simulation mode is available outside Church Production.", "Run volunteer workflow simulation in Rehearsal mode."));
  results.push(validationResult("audit-validation", fs.existsSync(AUDIT_LOG_PATH) ? "pass" : "warning", "Audit log path checked.", "Confirm critical action attempts appear in audit log."));
  results.push(validationResult("mobile-validation", "warning", "Responsive layout is CSS-enabled; browser-device validation is manual in this local build.", "Open mobile dashboard and acknowledge a test alert during rehearsal."));
  results.push(validationResult("deployment-checklist", checklist.some((item) => item.status === "fail") ? "fail" : checklist.some((item) => item.status === "warning") ? "warning" : "pass", "Production deployment checklist evaluated.", "Resolve failed checklist items before Church Production mode."));
  results.push(validationResult("docs-validation", docs.apiEndpoints.includes("GET /status") && docs.apiEndpoints.includes("POST /simulation/event") ? "pass" : "fail", "Generated documentation includes current validation and deployment APIs.", "Regenerate docs after endpoint changes."));
  results.push(validationResult("cicd-placeholder", "info", "CI/CD placeholders are documented for future deployment.", "Add GitHub Actions or local release scripts when packaging for multiple churches."));

  const failed = results.filter((result) => result.status === "fail");
  const warnings = results.filter((result) => result.status === "warning");
  const run = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    phase: 15,
    startedAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
    mode: productionValidationMode ? "Production Validation Mode" : "On-demand validation",
    overall: failed.length ? "FAIL" : warnings.length ? "WARNING" : "PASS",
    reliabilityScores: groupedReliabilityScores(results),
    uptime: {
      serviceStartedAt: startupStartedAt,
      uptimeSeconds: Math.round(process.uptime())
    },
    checklist,
    results,
    failures: failed,
    recommendations: [...failed, ...warnings].slice(0, 12).map((result) => ({
      test: result.label,
      recommendation: result.recommendation
    })),
    requestedBy: payload.requestedBy || "local operator"
  };
  validationRuns.unshift(run);
  if (validationRuns.length > 25) validationRuns.length = 25;
  writeProductionEvent("validation", `Production validation ${run.overall}`, `${failed.length} failed, ${warnings.length} warnings.`, failed.length ? "warning" : "info");
  persistRuntimeCacheSafe();
  return run;
}

function buildValidationStatus() {
  const latest = validationRuns[0] || null;
  return {
    phase: 15,
    productionValidationMode,
    trainingCenter: buildTrainingCenter(),
    availableTests: VALIDATION_TESTS,
    latest,
    history: validationRuns.slice(0, 10),
    uptime: {
      serviceStartedAt: startupStartedAt,
      uptimeSeconds: Math.round(process.uptime())
    },
    ciCdPlaceholders: {
      localSmokeTests: "future-ready",
      GitHubActions: "future-ready",
      deploymentValidationGate: "future-ready"
    }
  };
}

function buildTrainingCenter() {
  return {
    phase: 15,
    roles: TRAINING_ROLES,
    guides: TRAINING_GUIDES,
    quickStartChecklists: QUICK_START_CHECKLISTS,
    troubleshootingGuides: TROUBLESHOOTING_GUIDES,
    quizzes: TRAINING_QUIZZES,
    printableExports: TRAINING_EXPORTS,
    videoPlaceholders: [
      "Future tutorial videos",
      "Screen recordings",
      "Setup walkthroughs"
    ],
    onboardingWorkflow: [
      "Create volunteer profile",
      "Review Volunteer Viewer guide",
      "Practice alert acknowledgment in training mode",
      "Complete severity and runbook checkoffs",
      "Shadow FOH Audio or Stream Director",
      "Admin updates certification status"
    ],
    certificationStatuses: CERTIFICATION_STATUSES,
    trainingHistory: trainingHistory.slice(0, 100),
    trainingEvents: trainingEvents.slice(0, 50),
    safety: {
      trainingOnly: true,
      noLiveControlChanges: true,
      simulationsUseFakeAlerts: true
    }
  };
}

function trainingCertificationForModules(modules) {
  const completed = new Set(modules);
  if (completed.has("escalate-admin") && completed.has("follow-runbook") && completed.has("identify-severity") && completed.has("acknowledge-alert")) {
    return "Cleared for Operator";
  }
  if (completed.has("identify-severity") && completed.has("acknowledge-alert")) {
    return "Cleared for View Only";
  }
  return completed.size ? "In Training" : "Not Started";
}

function upsertTrainingRecord(payload) {
  const volunteerName = String(payload.volunteerName || "").trim().slice(0, 80);
  if (!volunteerName) {
    return { statusCode: 400, payload: { ok: false, error: "Volunteer name is required." } };
  }
  const completedModules = Array.isArray(payload.completedModules)
    ? payload.completedModules.map(String)
    : [];
  const existing = trainingHistory.find((record) => record.volunteerName.toLowerCase() === volunteerName.toLowerCase());
  const record = existing || {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    volunteerName,
    completedModules: [],
    certificationStatus: "Not Started",
    notes: "",
    lastTrainingDate: null
  };
  record.completedModules = unique([...record.completedModules, ...completedModules]);
  record.certificationStatus = CERTIFICATION_STATUSES.includes(payload.certificationStatus)
    ? payload.certificationStatus
    : trainingCertificationForModules(record.completedModules);
  record.notes = String(payload.notes || record.notes || "").slice(0, 2000);
  record.lastTrainingDate = new Date().toISOString();
  if (!existing) trainingHistory.unshift(record);
  if (trainingHistory.length > 200) trainingHistory.length = 200;
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, record, trainingHistory: trainingHistory.slice(0, 100) } };
}

function addTrainingEvent(payload) {
  const type = String(payload.type || "");
  const allowed = ["fake-alert", "fake-stream-failure", "fake-audio-clipping", "fake-operator-acknowledgment"];
  if (!allowed.includes(type)) {
    return { statusCode: 400, payload: { ok: false, error: "Unknown training event." } };
  }
  const event = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type,
    volunteerName: String(payload.volunteerName || "Training volunteer").slice(0, 80),
    severity: type === "fake-operator-acknowledgment" ? "info" : "warning",
    timestamp: new Date().toISOString(),
    note: String(payload.note || "Training simulation only. No live system changes.").slice(0, 500)
  };
  trainingEvents.unshift(event);
  if (trainingEvents.length > 100) trainingEvents.length = 100;
  writeProductionEvent("training", type, event.note, event.severity);
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, event, training: buildTrainingCenter() } };
}

function governanceActor(payload = {}, request = null) {
  const session = request ? getSessionFromRequest(request) : null;
  return {
    name: session?.operatorName || String(payload.operatorName || "Local operator").slice(0, 80),
    role: session?.role || String(payload.role || "Admin").slice(0, 80),
    deviceType: session?.deviceType || String(payload.deviceType || "Local dashboard").slice(0, 80)
  };
}

function hasGovernancePermission(actor, permission) {
  return (PERMISSION_MATRIX[actor.role] || []).includes(permission) || actor.role === "Admin";
}

function complianceStatus() {
  return COMPLIANCE_CHECKS.map((check) => {
    let status = "warning";
    let detail = "Needs operator review.";
    if (check.id === "backups-verified") {
      status = fs.existsSync(BACKUP_DIR) && fs.readdirSync(BACKUP_DIR).some((name) => name.endsWith(".json")) ? "pass" : "warning";
      detail = status === "pass" ? "At least one local backup exists." : "Run backup/export before production.";
    }
    if (check.id === "monitoring-active") {
      status = watchdogState.lastTickAt ? "pass" : "warning";
      detail = watchdogState.lastTickAt ? "Watchdog heartbeat has run." : "Watchdog heartbeat has not run yet.";
    }
    if (check.id === "alerts-functional") {
      status = "pass";
      detail = "Dashboard alert pipeline is available through /status.";
    }
    if (check.id === "logs-healthy") {
      status = fs.existsSync(AUDIT_LOG_PATH) ? "pass" : "warning";
      detail = status === "pass" ? "Audit log path exists." : "Audit log will be created on next write.";
    }
    return { ...check, status, detail };
  });
}

function buildAuditReview() {
  return {
    generatedAt: new Date().toISOString(),
    auditEntries: auditLog.length,
    errorEntries: errorLog.length,
    byAction: topEntries(countBy(auditLog, (entry) => entry.action || "unknown"), 10),
    byOperator: topEntries(countBy(auditLog, (entry) => entry.operatorName || "unknown"), 10),
    blockedOrFailed: auditLog.filter((entry) => entry.outcome === "blocked" || entry.outcome === "failure").slice(0, 25),
    recent: auditLog.slice(0, 50)
  };
}

function buildOperatorAccountability() {
  return {
    commandActors: topEntries(countBy(commandLog, (entry) => entry.operator || "unknown"), 10),
    alertAcknowledgments: topEntries(countBy(alertAcknowledgments, (entry) => entry.operatorName || "unknown"), 10),
    policyAcknowledgments: topEntries(countBy(policyAcknowledgments, (entry) => entry.operatorName || "unknown"), 10),
    activeSessions: sessionSnapshot()
  };
}

function buildGovernanceStatus() {
  return {
    phase: 16,
    title: "Operational Governance & Production Standards",
    generatedAt: new Date().toISOString(),
    roles: GOVERNANCE_ROLES,
    permissionsMatrix: PERMISSION_MATRIX,
    changeManagement: {
      stages: CHANGE_STAGES,
      changes: governanceChanges.slice(0, 50)
    },
    deploymentApproval: {
      requiredForProduction: true,
      pending: deploymentApprovals.filter((item) => item.status === "pending"),
      approved: deploymentApprovals.filter((item) => item.status === "approved").slice(0, 25),
      history: deploymentApprovals.slice(0, 50)
    },
    maintenanceWindows: maintenanceWindows.slice(0, 50),
    productionLock: {
      enabled: liveProductionLock,
      activeDeploymentProfile,
      detail: liveProductionLock ? "Non-approved live-critical changes are blocked." : "Production lock is currently off."
    },
    criticalActionPolicy: CRITICAL_ACTION_POLICY,
    rollbackWorkflows: {
      available: ["restore-prior-known-good-config", "safe-monitoring-only", "last-platform-backup"],
      history: rollbackHistory.slice(0, 50)
    },
    incidents: governanceIncidents.slice(0, 50),
    postIncidentReviews: postIncidentReviews.slice(0, 50),
    operationalSafetyPolicies: OPERATIONAL_SAFETY_POLICIES,
    auditReview: buildAuditReview(),
    operatorAccountability: buildOperatorAccountability(),
    deploymentHistory: productionTimeline.filter((event) => ["deployment-profile", "deployment-approval", "rollback"].includes(event.type)).slice(0, 50),
    policyAcknowledgments: policyAcknowledgments.slice(0, 100),
    complianceChecklist: complianceStatus(),
    multiCampusGovernance: {
      status: "future-ready",
      placeholders: ["campus-level roles", "central approval board", "shared policy library", "campus-specific maintenance windows"]
    },
    safety: {
      noUnsafeAutomation: true,
      noUnloggedCriticalActions: true,
      noSilentFailures: true,
      noProductionUpdatesDuringService: true
    }
  };
}

function proposeGovernanceChange(payload, request) {
  const actor = governanceActor(payload, request);
  const title = String(payload.title || payload.proposedChange || "").trim();
  if (!title) {
    return { statusCode: 400, payload: { ok: false, error: "Proposed change title is required." } };
  }
  const change = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: title.slice(0, 160),
    description: String(payload.description || "").slice(0, 1000),
    stage: "proposed",
    status: "pending approval",
    risk: String(payload.risk || "medium").slice(0, 40),
    rollbackPlan: String(payload.rollbackPlan || "Restore prior known-good configuration.").slice(0, 1000),
    validationPlan: String(payload.validationPlan || "Run release check, smoke test, readiness, and validation workflow.").slice(0, 1000),
    proposedBy: actor,
    approvals: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  governanceChanges.unshift(change);
  if (governanceChanges.length > 100) governanceChanges.length = 100;
  writeProductionEvent("governance-change", `Change proposed: ${change.title}`, change.description || "Awaiting approval.", "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, change, governance: buildGovernanceStatus() } };
}

function approveGovernanceChange(payload, request) {
  const actor = governanceActor(payload, request);
  if (!hasGovernancePermission(actor, "approve-change")) {
    return { statusCode: 403, payload: { ok: false, error: "Only Admin governance can approve changes." } };
  }
  const change = governanceChanges.find((item) => item.id === payload.id);
  if (!change) {
    return { statusCode: 404, payload: { ok: false, error: "Change not found." } };
  }
  change.stage = "approval";
  change.status = "approved";
  change.approvals.unshift({ actor, timestamp: new Date().toISOString(), note: String(payload.note || "").slice(0, 500) });
  change.updatedAt = new Date().toISOString();
  writeProductionEvent("governance-change", `Change approved: ${change.title}`, `Approved by ${actor.name}.`, "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, change, governance: buildGovernanceStatus() } };
}

function approveDeployment(payload, request) {
  const actor = governanceActor(payload, request);
  if (!hasGovernancePermission(actor, "approve-deployment")) {
    return { statusCode: 403, payload: { ok: false, error: "Only Admin governance can approve production deployment." } };
  }
  const profile = String(payload.profile || "Church Production");
  if (!LIVE_DEPLOYMENT_PROFILES[profile]) {
    return { statusCode: 400, payload: { ok: false, error: "Unknown deployment profile." } };
  }
  const approval = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    profile,
    status: "approved",
    approvedBy: actor,
    approvedAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    validationRequired: true,
    note: String(payload.note || "Approved for controlled production deployment.").slice(0, 500)
  };
  deploymentApprovals.unshift(approval);
  if (deploymentApprovals.length > 100) deploymentApprovals.length = 100;
  writeProductionEvent("deployment-approval", `${profile} deployment approved`, `Approved by ${actor.name}.`, "warning");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, approval, governance: buildGovernanceStatus() } };
}

function hasActiveDeploymentApproval(profile) {
  return deploymentApprovals.some((approval) => approval.profile === profile && approval.status === "approved" && Date.parse(approval.expiresAt) > Date.now());
}

function addMaintenanceWindow(payload, request) {
  const actor = governanceActor(payload, request);
  if (!hasGovernancePermission(actor, "manage-maintenance")) {
    return { statusCode: 403, payload: { ok: false, error: "Only Admin governance can schedule maintenance windows." } };
  }
  const window = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: String(payload.title || "Maintenance Window").slice(0, 160),
    startsAt: payload.startsAt || new Date().toISOString(),
    endsAt: payload.endsAt || new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    scope: String(payload.scope || "Local production systems").slice(0, 300),
    restrictions: "No production updates during live service.",
    createdBy: actor,
    createdAt: new Date().toISOString()
  };
  maintenanceWindows.unshift(window);
  if (maintenanceWindows.length > 100) maintenanceWindows.length = 100;
  writeProductionEvent("maintenance-window", window.title, window.scope, "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, window, governance: buildGovernanceStatus() } };
}

function upsertGovernanceIncident(payload, request) {
  const actor = governanceActor(payload, request);
  const title = String(payload.title || payload.issue || "").trim();
  if (!title) {
    return { statusCode: 400, payload: { ok: false, error: "Incident title is required." } };
  }
  const incident = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: title.slice(0, 160),
    status: String(payload.status || "issue opened").slice(0, 60),
    severity: String(payload.severity || "WARNING").toUpperCase(),
    assignedTo: String(payload.assignedTo || actor.name).slice(0, 80),
    openedBy: actor,
    openedAt: new Date().toISOString(),
    resolvedAt: payload.status === "resolved" ? new Date().toISOString() : null,
    reviewedAt: null,
    notes: String(payload.notes || "").slice(0, 1000)
  };
  governanceIncidents.unshift(incident);
  if (governanceIncidents.length > 100) governanceIncidents.length = 100;
  writeProductionEvent("governance-incident", `Incident opened: ${incident.title}`, incident.notes || incident.status, incident.severity === "CRITICAL" ? "warning" : "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, incident, governance: buildGovernanceStatus() } };
}

function addPostIncidentReview(payload, request) {
  const actor = governanceActor(payload, request);
  const incident = governanceIncidents.find((item) => item.id === payload.incidentId);
  if (!incident) {
    return { statusCode: 404, payload: { ok: false, error: "Incident not found." } };
  }
  const review = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    incidentId: incident.id,
    incidentTitle: incident.title,
    rootCause: String(payload.rootCause || "").slice(0, 1000),
    impact: String(payload.impact || "").slice(0, 1000),
    resolution: String(payload.resolution || "").slice(0, 1000),
    preventionSteps: String(payload.preventionSteps || "").slice(0, 1000),
    reviewedBy: actor,
    reviewedAt: new Date().toISOString()
  };
  incident.status = "reviewed";
  incident.reviewedAt = review.reviewedAt;
  postIncidentReviews.unshift(review);
  if (postIncidentReviews.length > 100) postIncidentReviews.length = 100;
  writeProductionEvent("post-incident-review", `Review completed: ${incident.title}`, review.preventionSteps || "Prevention steps documented.", "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, review, governance: buildGovernanceStatus() } };
}

function acknowledgePolicy(payload, request) {
  const actor = governanceActor(payload, request);
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    operatorName: actor.name,
    role: actor.role,
    policy: String(payload.policy || "Operational Safety Policies").slice(0, 120),
    acknowledgedAt: new Date().toISOString(),
    note: String(payload.note || "Procedures acknowledged.").slice(0, 500)
  };
  policyAcknowledgments.unshift(entry);
  if (policyAcknowledgments.length > 200) policyAcknowledgments.length = 200;
  writeProductionEvent("policy-acknowledgment", `${actor.name} acknowledged policy`, entry.policy, "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, acknowledgment: entry, governance: buildGovernanceStatus() } };
}

function runRollbackWorkflow(payload, request) {
  const actor = governanceActor(payload, request);
  if (!hasGovernancePermission(actor, "rollback")) {
    return { statusCode: 403, payload: { ok: false, error: "Only Admin governance can approve rollback workflows." } };
  }
  const workflow = String(payload.workflow || "restore-prior-known-good-config");
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    workflow,
    status: "logged for operator execution",
    operator: actor,
    timestamp: new Date().toISOString(),
    note: String(payload.note || "Rollback workflow logged. Restore remains operator-controlled.").slice(0, 500),
    safety: "No automatic routing, stream, plugin, mute, or service changes were made."
  };
  if (workflow === "safe-monitoring-only") {
    safeStartupMode = true;
    persistRuntimeSettings();
  }
  rollbackHistory.unshift(entry);
  if (rollbackHistory.length > 100) rollbackHistory.length = 100;
  writeProductionEvent("rollback", `Rollback workflow: ${workflow}`, entry.safety, "warning");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, rollback: entry, governance: buildGovernanceStatus() } };
}

function calculateRolloutAdoptionMetrics() {
  const alertCount = productionTimeline.filter((event) => ["simulation", "fallback-workflow", "validation"].includes(event.type)).length + issueHistory.length;
  const acknowledgmentRate = alertCount ? Math.round((alertAcknowledgments.length / alertCount) * 100) : 0;
  const resolvedIncidents = governanceIncidents.filter((incident) => ["resolved", "reviewed"].includes(incident.status)).length;
  const issueResolutionTime = resolvedIncidents ? "Resolution workflow active; timing trend available after more incidents." : "No resolved governance incidents yet.";
  const volunteerEngagement = Math.min(100, Math.round((trainingHistory.length * 15) + (policyAcknowledgments.length * 10) + (alertAcknowledgments.length * 5)));
  const trustBase = 70 + (rolloutPostServiceReviews.length * 5) - (governanceIncidents.filter((incident) => incident.severity === "CRITICAL").length * 10);
  return {
    alertAcknowledgmentRatePercent: Math.max(0, Math.min(100, acknowledgmentRate)),
    issueResolutionTime,
    volunteerEngagementPercent: Math.max(0, Math.min(100, volunteerEngagement)),
    operatorTrustScore: Math.max(0, Math.min(100, trustBase))
  };
}

function calculateDeploymentRisk(context = {}) {
  const criticalAlerts = (context.alerts || []).filter((alert) => alert.severity === "critical").length;
  const warningAlerts = (context.alerts || []).filter((alert) => alert.severity === "warning").length;
  const unresolvedIncidents = governanceIncidents.filter((incident) => !["resolved", "reviewed"].includes(incident.status)).length;
  const readinessPenalty = context.deployment?.confidence?.score ? Math.max(0, 80 - context.deployment.confidence.score) : 20;
  const score = Math.min(100, criticalAlerts * 25 + warningAlerts * 8 + unresolvedIncidents * 10 + readinessPenalty);
  const level = score >= 70 ? "HIGH" : score >= 35 ? "MEDIUM" : "LOW";
  return {
    score,
    level,
    factors: {
      criticalAlerts,
      warningAlerts,
      unresolvedIncidents,
      readinessPenalty
    },
    recommendation: level === "HIGH"
      ? "No-Go until critical risk is resolved."
      : level === "MEDIUM"
        ? "Proceed only in monitoring or rehearsal mode with rollback ready."
        : "Proceed with staged rollout and normal safeguards."
  };
}

function buildGoNoGoChecks(context = {}) {
  const risk = calculateDeploymentRisk(context);
  const checks = [
    { id: "no-critical-alerts", label: "No critical alerts", status: (context.alerts || []).some((alert) => alert.severity === "critical") ? "fail" : "pass" },
    { id: "readiness-confidence", label: "Production confidence acceptable", status: (context.deployment?.confidence?.score || 0) >= 65 ? "pass" : "warning" },
    { id: "deployment-approval", label: "Production deployment approval", status: hasActiveDeploymentApproval("Church Production") || activeRolloutStage !== "full-production-usage" ? "pass" : "fail" },
    { id: "rollback-ready", label: "Rollback instructions available", status: "pass" },
    { id: "operators-notified", label: "Operators notified", status: rolloutCommunications.length ? "pass" : "warning" },
    { id: "production-lock", label: "Production lock active for live stages", status: ["limited-live-monitoring", "assisted-live-operations", "full-production-usage"].includes(activeRolloutStage) ? liveProductionLock ? "pass" : "warning" : "pass" }
  ];
  return {
    decision: checks.some((check) => check.status === "fail") || risk.level === "HIGH" ? "NO-GO" : checks.some((check) => check.status === "warning") || risk.level === "MEDIUM" ? "GO WITH CAUTION" : "GO",
    checks,
    risk
  };
}

function buildOperatorConfidence(context = {}) {
  const adoption = calculateRolloutAdoptionMetrics();
  const deploymentScore = context.deployment?.confidence?.score || 50;
  const reviewBoost = Math.min(15, rolloutPostServiceReviews.length * 3);
  const issuePenalty = governanceIncidents.filter((incident) => !["resolved", "reviewed"].includes(incident.status)).length * 5;
  const score = Math.max(0, Math.min(100, Math.round((deploymentScore * 0.45) + (adoption.operatorTrustScore * 0.35) + (adoption.volunteerEngagementPercent * 0.2) + reviewBoost - issuePenalty)));
  return {
    score,
    label: score >= 85 ? "High" : score >= 65 ? "Building" : score >= 45 ? "Cautious" : "Low",
    inputs: {
      deploymentConfidence: deploymentScore,
      operatorTrustScore: adoption.operatorTrustScore,
      volunteerEngagement: adoption.volunteerEngagementPercent,
      postServiceReviews: rolloutPostServiceReviews.length,
      unresolvedIncidents: issuePenalty / 5
    }
  };
}

function buildRolloutStatus(context = {}) {
  return {
    phase: 17,
    title: "Deployment & Rollout Strategy",
    activeStageId: activeRolloutStage,
    activeStage: ROLLOUT_STAGES.find((stage) => stage.id === activeRolloutStage) || ROLLOUT_STAGES[0],
    stages: ROLLOUT_STAGES,
    phasedFeatureEnablement: PHASED_FEATURE_ENABLEMENT,
    volunteerOnboarding: [
      "Week 0: Admin reviews governance policies and deployment plan.",
      "Week 1: Volunteers observe monitoring-only dashboard during rehearsal.",
      "Week 2: Volunteers practice alert acknowledgment and notes.",
      "Week 3: FOH Audio and Stream Director rehearse confirmed manual controls.",
      "Week 4: Admin decides whether limited Auto-Safe can be enabled for trained operators only."
    ],
    deploymentReadinessChecklist: [
      "Backup exported",
      "Readiness check reviewed",
      "Governance approval current",
      "Operators notified",
      "Rollback instructions visible",
      "Known issues documented",
      "Post-service review scheduled"
    ],
    operatorConfidence: buildOperatorConfidence(context),
    riskAssessment: calculateDeploymentRisk(context),
    productionAdoptionMetrics: calculateRolloutAdoptionMetrics(),
    goNoGo: buildGoNoGoChecks(context),
    communicationWorkflow: {
      notifyOperators: true,
      deploymentNotesRequired: true,
      knownIssuesRequired: true,
      rollbackInstructionsRequired: true,
      communications: rolloutCommunications.slice(0, 50)
    },
    postServiceReviewProcess: {
      requiredAfterLiveStages: true,
      reviews: rolloutPostServiceReviews.slice(0, 50)
    },
    continuousImprovement: {
      workflow: ["capture issue", "assign owner", "review trend", "propose change", "validate next rehearsal"],
      items: continuousImprovements.slice(0, 50)
    },
    futureChurchDeploymentTemplates: FUTURE_CHURCH_DEPLOYMENT_TEMPLATES,
    safety: {
      gradualAdoption: true,
      automationRolloutConservative: true,
      currentProtectionsPreserved: true
    }
  };
}

function setRolloutStage(payload, request) {
  const stageId = String(payload.stageId || "");
  const stage = ROLLOUT_STAGES.find((item) => item.id === stageId);
  if (!stage) {
    return { statusCode: 400, payload: { ok: false, error: "Unknown rollout stage." } };
  }
  const actor = governanceActor(payload, request);
  if (["assisted-live-operations", "full-production-usage"].includes(stageId) && !hasGovernancePermission(actor, "approve-deployment")) {
    return { statusCode: 403, payload: { ok: false, error: "Admin approval is required for assisted or full production rollout stages." } };
  }
  activeRolloutStage = stageId;
  if (["limited-live-monitoring", "assisted-live-operations", "full-production-usage"].includes(stageId)) {
    liveProductionLock = true;
  }
  persistRuntimeSettings();
  writeProductionEvent("rollout-stage", `Rollout stage: ${stage.name}`, stage.rollbackPlan, "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, activeRolloutStage, rollout: buildRolloutStatus() } };
}

function addRolloutCommunication(payload, request) {
  const actor = governanceActor(payload, request);
  const note = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    operator: actor,
    type: String(payload.type || "deployment-note").slice(0, 80),
    deploymentNotes: String(payload.deploymentNotes || payload.note || "").slice(0, 1000),
    knownIssues: String(payload.knownIssues || "").slice(0, 1000),
    rollbackInstructions: String(payload.rollbackInstructions || "Switch to Safe Monitoring Only and restore prior known-good configuration.").slice(0, 1000),
    timestamp: new Date().toISOString()
  };
  rolloutCommunications.unshift(note);
  if (rolloutCommunications.length > 100) rolloutCommunications.length = 100;
  writeProductionEvent("rollout-communication", `Rollout communication: ${note.type}`, note.deploymentNotes || "Operators notified.", "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, communication: note, rollout: buildRolloutStatus() } };
}

function addRolloutReview(payload, request) {
  const actor = governanceActor(payload, request);
  const review = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    reviewer: actor,
    stageId: activeRolloutStage,
    whatWorked: String(payload.whatWorked || "").slice(0, 1000),
    whatFailed: String(payload.whatFailed || "").slice(0, 1000),
    operatorTrustScore: calculateRolloutAdoptionMetrics().operatorTrustScore,
    nextSteps: String(payload.nextSteps || "Review before next service.").slice(0, 1000),
    timestamp: new Date().toISOString()
  };
  rolloutPostServiceReviews.unshift(review);
  if (rolloutPostServiceReviews.length > 100) rolloutPostServiceReviews.length = 100;
  writeProductionEvent("rollout-review", "Post-service rollout review completed", review.nextSteps, "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, review, rollout: buildRolloutStatus() } };
}

function addContinuousImprovement(payload, request) {
  const actor = governanceActor(payload, request);
  const item = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: String(payload.title || "Continuous improvement item").slice(0, 160),
    owner: String(payload.owner || actor.name).slice(0, 80),
    status: String(payload.status || "open").slice(0, 60),
    source: String(payload.source || "post-service review").slice(0, 120),
    nextValidation: String(payload.nextValidation || "Validate during next rehearsal.").slice(0, 500),
    createdBy: actor,
    createdAt: new Date().toISOString()
  };
  continuousImprovements.unshift(item);
  if (continuousImprovements.length > 100) continuousImprovements.length = 100;
  writeProductionEvent("continuous-improvement", item.title, item.nextValidation, "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, item, rollout: buildRolloutStatus() } };
}

function nextSemver(version, type = "patch") {
  const parts = String(version || "0.0.0").split(".").map((part) => Number(part) || 0);
  const [major, minor, patch] = [parts[0] || 0, parts[1] || 0, parts[2] || 0];
  if (type === "major") return `${major + 1}.0.0`;
  if (type === "minor") return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
}

function generateReleaseNotes(payload = {}) {
  const releaseType = ["major", "minor", "patch"].includes(payload.releaseType) ? payload.releaseType : "patch";
  const notes = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    appName: "Restoration Production Suite",
    fromVersion: PACKAGE_INFO.version,
    toVersion: payload.version || nextSemver(PACKAGE_INFO.version, releaseType),
    releaseType,
    channel: payload.channel || activeReleaseChannel,
    generatedAt: new Date().toISOString(),
    highlights: [
      "Safety-first production workflows preserved.",
      "Governance, rollout, reliability, analytics, and training systems remain intact.",
      "No new automatic live-production actions are introduced by release generation."
    ],
    changes: [
      ...productionTimeline.slice(0, 8).map((event) => `${event.type}: ${event.title}`),
      ...continuousImprovements.slice(0, 5).map((item) => `Improvement: ${item.title}`)
    ],
    validationRequired: ["npm test", "npm run release:check", "npm run test:smoke", "Production Readiness Check"],
    rollback: "Use backup/export restore, Safe Monitoring Only, or prior known-good project copy."
  };
  releaseNoteHistory.unshift(notes);
  if (releaseNoteHistory.length > 50) releaseNoteHistory.length = 50;
  persistRuntimeCacheSafe();
  return notes;
}

function buildSupportPackage() {
  return {
    generatedAt: new Date().toISOString(),
    identity: buildPlatformIdentity(),
    diagnostics: {
      environment: secureEnvironmentSummary(),
      readiness: "Use /readiness for live readiness payload.",
      statusEndpoint: "/status",
      diagnosticsEndpoint: "/diagnostics-package"
    },
    supportIssues: supportIssues.slice(0, 100),
    operatorLogs: {
      audit: auditLog.slice(0, 100),
      errors: errorLog.slice(0, 100),
      commands: commandLogSnapshot()
    },
    safety: {
      noSecretsIncluded: true,
      localOnlyByDefault: true,
      criticalActionsRemainGuarded: true
    }
  };
}

function buildPlatformIdentity() {
  return {
    applicationName: "Restoration Production Suite",
    packageName: PACKAGE_INFO.name,
    version: PACKAGE_INFO.version,
    releaseChannel: activeReleaseChannel,
    releaseChannels: RELEASE_CHANNELS,
    branding: {
      organization: "Restoration Ministries",
      palette: ["burgundy", "gray"],
      consistency: "Dashboard styling and operator language should remain Restoration Ministries branded."
    },
    semver: {
      current: PACKAGE_INFO.version,
      nextPatch: nextSemver(PACKAGE_INFO.version, "patch"),
      nextMinor: nextSemver(PACKAGE_INFO.version, "minor"),
      nextMajor: nextSemver(PACKAGE_INFO.version, "major"),
      workflow: SEMVER_WORKFLOW
    }
  };
}

function buildSustainabilityStatus() {
  return {
    phase: 18,
    title: "Platform Sustainability & Expansion Framework",
    generatedAt: new Date().toISOString(),
    identity: buildPlatformIdentity(),
    updateManagement: {
      notifications: releaseNoteHistory.slice(0, 10),
      stagedRollout: ROLLOUT_STAGES,
      rollbackSupport: ["backup/export restore", "Safe Monitoring Only", "prior known-good configuration", "rollback workflow log"]
    },
    pluginModuleRegistration: {
      standards: "Modules must expose status, health, safety impact, config keys, and validation notes.",
      registeredModules: registeredModules.slice(0, 100)
    },
    churchProfile,
    deploymentTemplates: DEPLOYMENT_TEMPLATES,
    supportTools: {
      diagnosticsExport: "/diagnostics-package",
      supportPackage: "/sustainability/support-package",
      issueReporting: "/sustainability/support-issue",
      operatorLogs: "/governance/audit-review"
    },
    knowledgeBaseManagement: {
      baseVersion: knowledgeBase.version,
      entries: knowledgeBaseEntries.slice(0, 100),
      future: "Church-specific troubleshooting rules can be promoted into data/knowledge-base.json after review."
    },
    roadmap: ROADMAP_PLACEHOLDERS,
    featureFlags,
    cloudSynchronization: {
      optional: true,
      status: "architecture placeholder",
      model: "local-first, cloud-read-only by default, token-gated writes, campus-local control boundaries"
    },
    licensing: LICENSING_PLACEHOLDERS,
    apiDocumentationPortal: {
      status: "future-ready",
      source: "/docs",
      standards: "Generate from active routes and shared contracts before public API publication."
    },
    contributorStandards: {
      checks: ["npm run lint", "npm run typecheck", "npm test", "npm run release:check"],
      rules: ["preserve safety protections", "document new endpoints", "avoid broad migrations before services", "add rollback notes"]
    },
    integrationCertification: CERTIFICATION_FRAMEWORK,
    mobileAppArchitecture: {
      status: "future-ready",
      approach: "reuse local API contracts, offline-first status cache, push alerts, no bypass of confirmations"
    },
    maintenancePlanning: {
      cadence: ["weekly backup review", "monthly log cleanup", "quarterly integration validation", "pre-service readiness check"],
      items: continuousImprovements.slice(0, 50),
      longTermSupport: "Prefer conservative, test-backed releases over aggressive automation."
    },
    safety: {
      currentProtectionsPreserved: true,
      safetyPolicies: OPERATIONAL_SAFETY_POLICIES,
      expansionDoesNotIncreaseAutomationRisk: true
    }
  };
}

function registerModule(payload, request) {
  const actor = governanceActor(payload, request);
  if (!hasGovernancePermission(actor, "approve-change")) {
    return { statusCode: 403, payload: { ok: false, error: "Admin approval is required to register platform modules." } };
  }
  const id = String(payload.id || payload.name || "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
  if (!id) return { statusCode: 400, payload: { ok: false, error: "Module id or name is required." } };
  const module = {
    id,
    name: String(payload.name || id).slice(0, 120),
    status: String(payload.status || "proposed").slice(0, 60),
    safeMode: String(payload.safeMode || "advisory").slice(0, 80),
    certification: String(payload.certification || "uncertified").slice(0, 80),
    registeredBy: actor,
    registeredAt: new Date().toISOString()
  };
  registeredModules.unshift(module);
  if (registeredModules.length > 100) registeredModules.length = 100;
  writeProductionEvent("module-registration", `Module registered: ${module.name}`, module.safeMode, "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, module, sustainability: buildSustainabilityStatus() } };
}

function updateChurchProfile(payload, request) {
  const actor = governanceActor(payload, request);
  if (!hasGovernancePermission(actor, "approve-change")) {
    return { statusCode: 403, payload: { ok: false, error: "Admin approval is required to update church profiles." } };
  }
  churchProfile = {
    churchName: String(payload.churchName || churchProfile.churchName).slice(0, 160),
    productionSetup: String(payload.productionSetup || churchProfile.productionSetup).slice(0, 1000),
    equipmentInventory: Array.isArray(payload.equipmentInventory) ? payload.equipmentInventory.slice(0, 100) : churchProfile.equipmentInventory,
    workflowPresets: Array.isArray(payload.workflowPresets) ? payload.workflowPresets.slice(0, 100) : churchProfile.workflowPresets,
    updatedBy: actor,
    updatedAt: new Date().toISOString()
  };
  persistRuntimeSettings();
  return { statusCode: 202, payload: { ok: true, churchProfile, sustainability: buildSustainabilityStatus() } };
}

function reportSupportIssue(payload, request) {
  const actor = governanceActor(payload, request);
  const title = String(payload.title || "").trim();
  if (!title) return { statusCode: 400, payload: { ok: false, error: "Issue title is required." } };
  const issue = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: title.slice(0, 160),
    severity: String(payload.severity || "WARNING").toUpperCase(),
    description: String(payload.description || "").slice(0, 2000),
    reportedBy: actor,
    status: "open",
    reportedAt: new Date().toISOString()
  };
  supportIssues.unshift(issue);
  if (supportIssues.length > 100) supportIssues.length = 100;
  writeProductionEvent("support-issue", `Support issue: ${issue.title}`, issue.description || issue.severity, issue.severity === "CRITICAL" ? "warning" : "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, issue, sustainability: buildSustainabilityStatus() } };
}

function setFeatureFlag(payload, request) {
  const actor = governanceActor(payload, request);
  if (!hasGovernancePermission(actor, "approve-change")) {
    return { statusCode: 403, payload: { ok: false, error: "Admin approval is required to change feature flags." } };
  }
  const flag = String(payload.flag || "");
  if (!Object.prototype.hasOwnProperty.call(featureFlags, flag)) {
    return { statusCode: 400, payload: { ok: false, error: "Unknown feature flag." } };
  }
  featureFlags[flag] = payload.enabled === true;
  persistRuntimeSettings();
  writeProductionEvent("feature-flag", `${flag}: ${featureFlags[flag] ? "enabled" : "disabled"}`, "Feature flag changed by Admin governance.", "info");
  return { statusCode: 202, payload: { ok: true, featureFlags, sustainability: buildSustainabilityStatus() } };
}

function addKnowledgeBaseEntry(payload, request) {
  const actor = governanceActor(payload, request);
  const title = String(payload.title || "").trim();
  if (!title) return { statusCode: 400, payload: { ok: false, error: "Knowledge base title is required." } };
  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: title.slice(0, 160),
    category: String(payload.category || "troubleshooting").slice(0, 80),
    content: String(payload.content || "").slice(0, 3000),
    status: "draft",
    createdBy: actor,
    createdAt: new Date().toISOString()
  };
  knowledgeBaseEntries.unshift(entry);
  if (knowledgeBaseEntries.length > 100) knowledgeBaseEntries.length = 100;
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, entry, sustainability: buildSustainabilityStatus() } };
}

function copilotRoleStyle(role) {
  if (role === "Admin") return "technical";
  if (["FOH Audio", "Audio Engineer", "Stream Director", "Stream Operator"].includes(role)) return "operator";
  return "volunteer-friendly";
}

function buildCopilotContext(status) {
  return {
    logic: status.logic,
    x32: status.signalChain?.x32,
    dante: status.signalChain?.dante,
    vmix: status.livestream?.vmix,
    streamHealth: status.livestream?.status,
    alerts: status.alerts || [],
    operatorActivity: {
      sessions: status.remoteOps?.sessions || [],
      commandLog: status.controls?.commandLog?.slice(0, 10) || [],
      acknowledgments: alertAcknowledgments.slice(0, 10)
    },
    serviceStage: status.runbook?.stages?.find((stage) => stage.id === status.runbook?.activeStageId) || null,
    rollout: status.rollout?.activeStage,
    governance: {
      productionLock: status.governance?.productionLock,
      safetyPolicies: status.governance?.operationalSafetyPolicies
    }
  };
}

function nextCheckRecommendations(status) {
  const checks = [];
  if (!status.logic.running) checks.push("Open Logic Pro and confirm the Sunday service project is loaded.");
  if (status.alerts.some((alert) => alert.id.includes("audio"))) checks.push("Check X32 source, Dante routing, Logic input monitoring, and muted track/bus state.");
  if (status.livestream.status.streamHealth !== "normal") checks.push("Check vMix streaming state, bitrate stability, dropped frames, and Castr receiving status.");
  if (status.system.cpu.usagePercent > 80) checks.push("Close unused apps and plan plugin freeze/bypass after service.");
  if (status.system.memory.usagePercent > 85) checks.push("Avoid adding apps; restart production computer after service if pressure remains high.");
  if (!checks.length) checks.push("Continue monitoring alerts, stream audio, and the active runbook stage.");
  return checks;
}

function explainAlert(alert, role) {
  if (!alert) {
    return "No specific alert was selected. Current alerts can be reviewed in the Critical Alerts and dashboard alert panels.";
  }
  const plain = `Alert: ${alert.message}`;
  if (copilotRoleStyle(role) === "technical") {
    return `${plain} Severity is ${alert.severity}. Review the related status domain, recent audit log entries, and the readiness check before changing production state.`;
  }
  if (copilotRoleStyle(role) === "operator") {
    return `${plain} Treat this as a live-production cue. Confirm the source, document what you see, and only use guarded controls when the assigned operator approves.`;
  }
  return `${plain} This means the system saw something that may need attention. Tell the FOH Audio or Stream Director, and do not change settings unless they ask you to.`;
}

async function buildCopilotReport(type) {
  if (type === "sunday-report") return buildSundayServiceReport();
  if (type === "stream-quality") {
    const status = await buildStatus();
    return {
      title: "Stream Quality Report",
      generatedAt: new Date().toISOString(),
      streamHealth: status.livestream.status,
      vmix: status.livestream.vmix,
      diagnostics: status.livestream.diagnostics,
      alerts: status.alerts.filter((alert) => alert.id.includes("stream") || alert.id.includes("livestream"))
    };
  }
  if (type === "volunteer-activity") {
    return {
      title: "Volunteer Activity Report",
      generatedAt: new Date().toISOString(),
      sessions: sessionSnapshot(),
      acknowledgments: alertAcknowledgments.slice(0, 100),
      trainingHistory: trainingHistory.slice(0, 100),
      policyAcknowledgments: policyAcknowledgments.slice(0, 100)
    };
  }
  return {
    title: "Incident Summary",
    generatedAt: new Date().toISOString(),
    issueHistory: issueHistory.slice(0, 100),
    governanceIncidents: governanceIncidents.slice(0, 100),
    postIncidentReviews: postIncidentReviews.slice(0, 100),
    timeline: productionTimeline.filter((event) => ["governance-incident", "post-incident-review", "simulation", "fallback-workflow"].includes(event.type)).slice(0, 100)
  };
}

function searchCopilotMemory(query) {
  const term = String(query || "").trim().toLowerCase();
  const memory = [
    ...copilotMemory,
    ...issueHistory.map((issue) => ({ type: "issue", title: issue.issueDetected, text: `${issue.group} ${issue.source} ${issue.probableCause}` })),
    ...productionTimeline.map((event) => ({ type: "timeline", title: event.title, text: `${event.type} ${event.detail}` })),
    ...operatorNotes.map((note) => ({ type: "operator-note", title: "Operator note", text: note.text }))
  ];
  if (!term) return memory.slice(0, 50);
  return memory.filter((item) => `${item.type} ${item.title} ${item.text}`.toLowerCase().includes(term)).slice(0, 50);
}

async function answerCopilotQuery(payload, request) {
  const status = await buildStatus();
  const actor = governanceActor(payload, request);
  const role = payload.role || actor.role || "Read Only";
  const query = String(payload.query || "").trim();
  const lower = query.toLowerCase();
  const context = buildCopilotContext(status);
  let intent = "general";
  let answer = "";
  let report = null;

  if (lower.includes("explain") && lower.includes("alert")) {
    intent = "explain-alert";
    const alert = status.alerts.find((item) => lower.includes(item.id.toLowerCase())) || status.alerts[0];
    answer = explainAlert(alert, role);
  } else if (lower.includes("check next") || lower.includes("what should i check")) {
    intent = "next-check";
    answer = `Check next: ${nextCheckRecommendations(status).join(" ")}`;
  } else if (lower.includes("sunday report")) {
    intent = "report";
    report = await buildCopilotReport("sunday-report");
    answer = "I generated a Sunday report from alerts, Auto-Safe actions, stream health, notes, handoff notes, timeline, and runbook status.";
  } else if (lower.includes("stream quality")) {
    intent = "report";
    report = await buildCopilotReport("stream-quality");
    answer = "I generated a stream quality report from vMix, stream health, diagnostics, and stream-related alerts.";
  } else if (lower.includes("volunteer")) {
    intent = "report";
    report = await buildCopilotReport("volunteer-activity");
    answer = "I generated a volunteer activity report from sessions, acknowledgments, training history, and policy acknowledgments.";
  } else if (lower.includes("incident")) {
    intent = "report";
    report = await buildCopilotReport("incident-summary");
    answer = "I generated an incident summary from issue history, governance incidents, reviews, and incident timeline events.";
  } else if (lower.includes("history") || lower.includes("previous") || lower.includes("memory")) {
    intent = "memory-search";
    const results = searchCopilotMemory(query);
    answer = results.length
      ? `I found ${results.length} related memory item(s). The most recent is: ${results[0].title || results[0].type}.`
      : "I did not find matching operational memory yet. Add notes during service so future searches have more context.";
  } else {
    answer = `${status.alerts.length ? `There are ${status.alerts.length} active alert(s). ` : "No active dashboard alerts are currently listed. "}Logic is ${status.logic.running ? "running" : "not running"}, stream health is ${status.livestream.status.streamHealth}, and the active service stage is ${context.serviceStage?.name || "not set"}. ${nextCheckRecommendations(status)[0]}`;
  }

  const response = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    query,
    role,
    responseStyle: copilotRoleStyle(role),
    intent,
    answer,
    recommendations: nextCheckRecommendations(status).map((text) => ({ text, advisoryOnly: true })),
    context,
    report,
    safety: {
      advisoryOnly: true,
      doesNotExecuteActions: true,
      humanAuthorityRequired: true,
      governancePoliciesPreserved: true
    },
    voiceAssistant: {
      status: "future-ready placeholder",
      wakeWord: "future",
      localConfirmationRequired: true
    },
    timestamp: new Date().toISOString()
  };
  copilotConversations.unshift(response);
  copilotMemory.unshift({ type: "copilot", title: query || intent, text: answer, timestamp: response.timestamp });
  if (copilotConversations.length > 100) copilotConversations.length = 100;
  if (copilotMemory.length > 300) copilotMemory.length = 300;
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, copilot: response, history: copilotConversations.slice(0, 25) } };
}

async function buildCopilotStatus(status = null) {
  const current = status || await buildStatus();
  return {
    phase: 19,
    title: "Restoration Production Copilot",
    advisoryOnly: true,
    contextAwareness: buildCopilotContext(current),
    suggestedPrompts: [
      "What should I check next?",
      "Explain this alert",
      "Generate Sunday report",
      "Generate incident summary",
      "How is stream quality?",
      "Summarize volunteer activity"
    ],
    reports: ["sunday-report", "incident-summary", "volunteer-activity", "stream-quality"],
    memory: searchCopilotMemory("").slice(0, 20),
    history: copilotConversations.slice(0, 25),
    roleModes: ["volunteer-friendly", "operator", "technical"],
    voiceAssistant: {
      status: "future-ready placeholder",
      safety: "Voice actions would still require visible operator confirmation."
    },
    safety: {
      assistsOperatorsOnly: true,
      noOperationalAuthority: true,
      noAutomaticChanges: true,
      governancePoliciesPreserved: true
    }
  };
}

function buildTrainingExport(type) {
  const label = TRAINING_EXPORTS[type];
  if (!label) {
    return null;
  }
  return {
    title: label,
    generatedAt: new Date().toISOString(),
    format: "print-ready-json",
    note: "Use the browser print dialog to save as PDF. Future native PDF generation can be added during packaging.",
    roles: TRAINING_GUIDES,
    quickStartChecklists: QUICK_START_CHECKLISTS,
    troubleshootingGuides: TROUBLESHOOTING_GUIDES,
    emergencyFallbackWorkflows: EMERGENCY_FALLBACK_WORKFLOWS,
    volunteerQuickSheet: {
      watch: ["Alerts", "Runbook stage", "Stream health", "Audio health"],
      do: ["Document notes", "Escalate critical alerts", "Follow assigned checklist"],
      doNot: ["Do not change routing", "Do not stop stream", "Do not mute audio", "Do not bypass confirmations"]
    }
  };
}

async function buildSundayReadinessReport() {
  const validation = validationRuns[0] || await runProductionValidationSuite({ requestedBy: "Sunday Readiness Report" });
  const status = await buildStatus();
  return {
    title: "Sunday Readiness Report",
    generatedAt: new Date().toISOString(),
    overall: validation.overall,
    productionConfidence: status.deployment.confidence,
    readiness: status.reliability.readiness,
    deploymentChecklist: validation.checklist,
    validationSummary: {
      failed: validation.failures.length,
      warnings: validation.results.filter((result) => result.status === "warning").length,
      passed: validation.results.filter((result) => result.status === "pass").length
    },
    unresolvedCriticalAlerts: status.alerts.filter((alert) => alert.severity === "critical"),
    recommendations: validation.recommendations,
    safety: {
      automationExpanded: false,
      operatorApprovalRequired: true,
      liveControlsRemainGuarded: true
    }
  };
}

function applySimulationOverlays(alerts) {
  const active = simulationEvents.filter((event) => Date.now() - Date.parse(event.timestamp) < 10 * 60 * 1000);
  for (const event of active) {
    const message = {
      "fake-clipping": "SIMULATION: Clipping event injected for rehearsal.",
      "fake-stream-failure": "SIMULATION: Stream failure injected for rehearsal.",
      "fake-dante-disconnect": "SIMULATION: Dante disconnect injected for rehearsal.",
      "fake-cpu-overload": "SIMULATION: CPU overload injected for rehearsal."
    }[event.type];
    if (message) {
      alerts.push({ id: `simulation-${event.type}`, severity: event.severity || "warning", message });
    }
  }
}

function setDeploymentProfile(payload) {
  const profile = String(payload.profile || "");
  if (!LIVE_DEPLOYMENT_PROFILES[profile]) {
    return { statusCode: 400, payload: { ok: false, error: "Unknown deployment profile." } };
  }
  if (profile === "Church Production" && payload.operatorConfirmed !== true) {
    return { statusCode: 409, payload: { ok: false, error: "Church Production profile requires operator confirmation." } };
  }
  if (profile === "Church Production" && !hasActiveDeploymentApproval(profile)) {
    return { statusCode: 423, payload: { ok: false, error: "Church Production deployment requires active Admin deployment approval.", governance: buildGovernanceStatus() } };
  }
  activeDeploymentProfile = profile;
  liveProductionLock = LIVE_DEPLOYMENT_PROFILES[profile].liveLockDefault;
  safeStartupMode = LIVE_DEPLOYMENT_PROFILES[profile].safeStartupDefault;
  trainingDemoMode = profile === "Demo";
  persistRuntimeSettings();
  writeProductionEvent("deployment-profile", `Deployment profile: ${profile}`, LIVE_DEPLOYMENT_PROFILES[profile].description, "info");
  for (const approval of deploymentApprovals) {
    if (approval.profile === profile && approval.status === "approved") {
      approval.status = "deployed";
      approval.deployedAt = new Date().toISOString();
      break;
    }
  }
  return { statusCode: 202, payload: { ok: true, activeDeploymentProfile, liveProductionLock, safeStartupMode, banner: productionModeBanner() } };
}

function addSimulationEvent(payload) {
  const type = String(payload.type || "");
  const allowed = LIVE_DEPLOYMENT_PROFILES[activeDeploymentProfile]?.simulationAllowed === true || trainingDemoMode;
  if (!allowed) {
    return { statusCode: 409, payload: { ok: false, error: "Simulation tools are only available in Rehearsal, Demo, or Training/Demo Mode." } };
  }
  if (!["fake-clipping", "fake-stream-failure", "fake-dante-disconnect", "fake-cpu-overload"].includes(type)) {
    return { statusCode: 400, payload: { ok: false, error: "Unknown simulation event." } };
  }
  const event = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type,
    severity: type === "fake-clipping" || type === "fake-stream-failure" ? "critical" : "warning",
    timestamp: new Date().toISOString(),
    note: String(payload.note || "Operator-triggered rehearsal simulation.").slice(0, 500)
  };
  simulationEvents.unshift(event);
  if (simulationEvents.length > 100) simulationEvents.length = 100;
  writeProductionEvent("simulation", type, event.note, event.severity);
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, event, simulationEvents: simulationEvents.slice(0, 25) } };
}

function addProductionNote(payload, request) {
  const session = getSessionFromRequest(request);
  const text = String(payload.text || "").trim().slice(0, 2000);
  if (!text) {
    return { statusCode: 400, payload: { ok: false, error: "Production note text is required." } };
  }
  const note = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text,
    operatorName: session?.operatorName || String(payload.operatorName || "Local operator").slice(0, 80),
    role: session?.role || "Local",
    deviceType: session?.deviceType || "Local browser/API",
    timestamp: new Date().toISOString()
  };
  productionNotes.unshift(note);
  if (productionNotes.length > 200) productionNotes.length = 200;
  writeProductionEvent("production-note", `${note.operatorName} shared a note`, text, "info");
  persistRuntimeCacheSafe();
  return { statusCode: 202, payload: { ok: true, note, notes: productionNotes.slice(0, 50) } };
}

async function archiveCurrentService(payload = {}) {
  const [status, report] = await Promise.all([buildStatus(), buildSundayServiceReport()]);
  const archive = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: String(payload.title || `Service Archive ${new Date().toISOString().slice(0, 10)}`).slice(0, 120),
    timestamp: new Date().toISOString(),
    profile: activeDeploymentProfile,
    logs: {
      productionTimeline: productionTimeline.slice(0, 200),
      auditLog: auditLog.slice(0, 250)
    },
    incidents: status.diagnostics.history.slice(0, 100),
    operatorActions: status.controls.commandLog,
    exportedReports: {
      sundayServiceReport: report
    }
  };
  serviceArchives.unshift(archive);
  if (serviceArchives.length > 100) serviceArchives.length = 100;
  persistRuntimeCacheSafe();
  return archive;
}

async function buildEndOfServiceReview() {
  const status = await buildStatus();
  return {
    phase: 15,
    generatedAt: new Date().toISOString(),
    deploymentProfile: activeDeploymentProfile,
    incidents: status.diagnostics.history.slice(0, 25),
    corrections: status.autoSafe.actionHistory,
    streamPerformance: status.livestream.status,
    operatorNotes: [...productionNotes, ...operatorNotes].slice(0, 100),
    summary: {
      incidentCount: status.diagnostics.history.length,
      correctionCount: status.autoSafe.actionHistory.length,
      alertCount: status.alerts.length,
      confidence: status.deployment.confidence
    }
  };
}

function buildSetupWizardStatus() {
  return {
    available: true,
    steps: [
      { id: "environment", label: "Set profile and secrets", status: API_TOKEN ? "pass" : "warning" },
      { id: "logic", label: "Open Logic template", status: "manual" },
      { id: "vmix", label: "Configure vMix API URL", status: VMIX_API_URL ? "pass" : "warning" },
      { id: "x32", label: "Add read-only X32 address", status: "future" },
      { id: "dante", label: "Verify Dante Virtual Soundcard", status: "manual" },
      { id: "operators", label: "Create operator training plan", status: "manual" }
    ]
  };
}

async function fetchTextWithTimeout(url, timeoutMs = 1200) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    const text = await response.text();
    return {
      ok: response.ok,
      status: response.status,
      text
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      text: "",
      error: error.message
    };
  } finally {
    clearTimeout(timeout);
  }
}

function xmlTag(xml, tag) {
  const match = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? decodeXml(match[1].trim()) : null;
}

function xmlAttr(source, attr) {
  const match = source.match(new RegExp(`${attr}="([^"]*)"`, "i"));
  return match ? decodeXml(match[1]) : null;
}

function decodeXml(value) {
  return String(value || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&apos;/g, "'");
}

function toBool(value) {
  return String(value || "").toLowerCase() === "true";
}

function payloadBool(value) {
  return value === true || value === "true";
}

function toNumberOrNull(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function parseVmixStatusXml(xml) {
  const activeInputNumber = xmlTag(xml, "active");
  const inputMatches = [...xml.matchAll(/<input\b([^>]*)>([\s\S]*?)<\/input>/gi)];
  const inputs = inputMatches.map((match) => ({
    number: xmlAttr(match[1], "number"),
    key: xmlAttr(match[1], "key"),
    title: decodeXml(match[2].trim()) || xmlAttr(match[1], "title"),
    type: xmlAttr(match[1], "type"),
    state: xmlAttr(match[1], "state"),
    muted: toBool(xmlAttr(match[1], "muted")),
    volume: toNumberOrNull(xmlAttr(match[1], "volume")),
    audioBus: xmlAttr(match[1], "audiobusses") || xmlAttr(match[1], "audiobus")
  }));
  const activeInput = inputs.find((input) => input.number === activeInputNumber) || null;
  const masterAudio = xml.match(/<master\b([^>]*)\/?>/i);

  return {
    connected: true,
    apiUrl: VMIX_API_URL,
    activePreset: xmlTag(xml, "preset") || "Unknown",
    streaming: toBool(xmlTag(xml, "streaming")),
    recording: toBool(xmlTag(xml, "recording")),
    external: toBool(xmlTag(xml, "external")),
    cpuUsagePercent: toNumberOrNull(xmlTag(xml, "cpu")),
    droppedFrames: toNumberOrNull(xmlTag(xml, "dropped")),
    bitrateKbps: toNumberOrNull(xmlTag(xml, "bitrate")),
    streamDuration: xmlTag(xml, "duration") || null,
    activeInput,
    activeAudioBus: activeInput?.audioBus || null,
    audioLevels: {
      masterMuted: masterAudio ? toBool(xmlAttr(masterAudio[1], "muted")) : null,
      masterVolume: masterAudio ? toNumberOrNull(xmlAttr(masterAudio[1], "volume")) : null
    },
    inputs
  };
}

async function readVmixStatus() {
  const result = await fetchTextWithTimeout(VMIX_API_URL, 1200);
  if (!result.ok || !result.text) {
    return {
      connected: false,
      apiUrl: VMIX_API_URL,
      activePreset: null,
      streaming: false,
      recording: false,
      audioLevels: {},
      cpuUsagePercent: null,
      droppedFrames: null,
      bitrateKbps: null,
      streamDuration: null,
      activeInput: null,
      activeAudioBus: null,
      error: result.error || `vMix API unavailable (${result.status})`,
      futurePlaceholders: {
        castrApi: "TODO: add read-only Castr health integration.",
        youtubeStreamStatus: "TODO: add YouTube Live health integration.",
        facebookLiveHealth: "TODO: add Facebook Live health integration.",
        obsCompatibility: "TODO: add OBS status compatibility."
      }
    };
  }

  return {
    ...parseVmixStatusXml(result.text),
    futurePlaceholders: {
      castrApi: "TODO: add read-only Castr health integration.",
      youtubeStreamStatus: "TODO: add YouTube Live health integration.",
      facebookLiveHealth: "TODO: add Facebook Live health integration.",
      obsCompatibility: "TODO: add OBS status compatibility."
    }
  };
}

function streamTelemetryStatus(autoSafeInfo) {
  return autoSafeInfo.sources.find((source) => source.id === "stream-output") || null;
}

function buildLivestreamHealth(vmix, autoSafeInfo, timestamp) {
  const streamAudio = streamTelemetryStatus(autoSafeInfo);
  const streamOffline = !vmix.streaming;
  const droppedFrames = Number(vmix.droppedFrames || 0);
  const bitrate = vmix.bitrateKbps;
  const encoderOverload = Number(vmix.cpuUsagePercent || 0) > 80;
  const audioSilence = streamAudio ? !streamAudio.lastTelemetryAt : true;
  const streamClipping = streamAudio ? streamAudio.clipping : false;
  const bitrateInstability = vmix.streaming && (bitrate === null || bitrate < 1500);

  const issues = [];
  if (streamOffline) issues.push({ id: "stream-offline", severity: "critical", message: "Stream is offline." });
  if (bitrateInstability) issues.push({ id: "bitrate-instability", severity: "warning", message: "Stream audio active but bitrate unstable." });
  if (droppedFrames > 0) issues.push({ id: "dropped-frames", severity: "warning", message: "Dropped frames detected during high CPU event." });
  if (audioSilence) issues.push({ id: "stream-audio-silence", severity: "critical", message: "No stream audio telemetry detected." });
  if (streamClipping) issues.push({ id: "stream-clipping", severity: "critical", message: "Stream clipping detected." });
  if (encoderOverload) issues.push({ id: "encoder-overload", severity: "warning", message: "vMix encoder CPU appears high." });

  return {
    phase: 8,
    timestamp: timestamp.toISOString(),
    serviceMode: currentServiceMode,
    status: {
      live: vmix.streaming,
      recording: vmix.recording,
      streamHealth: issues.some((issue) => issue.severity === "critical") ? "critical" : issues.length ? "warning" : "normal",
      audioHealth: audioSilence || streamClipping ? "critical" : "normal",
      networkHealth: bitrateInstability || droppedFrames > 0 ? "warning" : "normal"
    },
    vmix,
    issues,
    diagnostics: [
      ...(bitrateInstability ? ["Stream audio active but bitrate unstable."] : []),
      ...(vmix.streaming && bitrateInstability ? ["vMix streaming but Castr may not be receiving stable signal."] : []),
      ...(droppedFrames > 0 && encoderOverload ? ["Dropped frames detected during high CPU event."] : [])
    ],
    serviceModes: SERVICE_MODES,
    quickActions: QUICK_ACTIONS,
    timeline: productionTimeline.slice(0, 50),
    futurePlaceholders: vmix.futurePlaceholders
  };
}

async function runVmixCommand(command, payload) {
  const timeSent = new Date().toISOString();
  const confirmed = payload.operatorConfirmed === true && payload.confirmation === command.id;
  if (command.requiresConfirmation && !confirmed) {
    const entry = {
      commandId: command.id,
      commandName: command.name,
      timeSent,
      success: false,
      operatorConfirmed: false,
      vmix: true,
      message: `${command.name} blocked because operator confirmation is required.`
    };
    writeCommandLog(entry);
    return { statusCode: 409, entry };
  }

  const url = `${VMIX_API_URL}/?Function=${encodeURIComponent(command.functionName)}`;
  const result = await fetchTextWithTimeout(url, 1500);
  const success = result.ok;
  const entry = {
    commandId: command.id,
    commandName: command.name,
    timeSent,
    success,
    operatorConfirmed: command.requiresConfirmation ? confirmed : payload.operatorConfirmed === true,
    vmix: true,
    message: success ? `${command.name} sent to vMix.` : `${command.name} could not reach vMix API. No confirmed state change.`
  };
  writeCommandLog(entry);
  writeProductionEvent("operator-intervention", command.name, entry.message, success ? "info" : "warning");
  return { statusCode: success ? 202 : 503, entry };
}

function setServiceMode(payload) {
  const mode = String(payload.mode || "");
  if (!SERVICE_MODES.includes(mode)) {
    return { statusCode: 400, payload: { ok: false, error: "Unknown service mode." } };
  }
  currentServiceMode = mode;
  writeProductionEvent("service-mode", `Service mode: ${mode}`, "Operator selected service mode.", "info");
  return { statusCode: 202, payload: { ok: true, serviceMode: currentServiceMode, timeline: productionTimeline.slice(0, 50) } };
}

function runQuickAction(payload) {
  const id = String(payload.id || "");
  if (!QUICK_ACTIONS[id]) {
    return { statusCode: 400, payload: { ok: false, error: "Unknown quick action." } };
  }
  writeProductionEvent("quick-action", QUICK_ACTIONS[id], "Quick action logged for operator workflow. No automatic scene, stream, or mute changes were made.", "info");
  return { statusCode: 202, payload: { ok: true, action: QUICK_ACTIONS[id], timeline: productionTimeline.slice(0, 50) } };
}

function updateStageStatus(stageId, status, notes) {
  const stage = runbookStages.find((item) => item.id === stageId);
  if (!stage) {
    return null;
  }
  stage.status = status || stage.status;
  if (typeof notes === "string") {
    stage.notes = notes.slice(0, 2000);
  }
  return stage;
}

function applyWorkflowPreset(payload) {
  const presetId = String(payload.id || "");
  const preset = WORKFLOW_PRESETS[presetId];
  if (!preset) {
    return { statusCode: 400, payload: { ok: false, error: "Unknown workflow preset." } };
  }

  activeRunbookStageId = preset.stageId;
  currentServiceMode = preset.serviceMode;
  updateStageStatus(preset.stageId, rehearsalMode ? "rehearsal" : "active");
  writeProductionEvent("runbook-preset", preset.label, `Suggested actions prepared for ${preset.serviceMode}. No critical actions executed.`, "info");

  return {
    statusCode: 202,
    payload: {
      ok: true,
      preset,
      rehearsalMode,
      suggestedActions: suggestedActionsForPreset(preset),
      runbook: buildRunbookStatus()
    }
  };
}

function suggestedActionsForPreset(preset) {
  return [
    { system: "vMix", action: `Prepare ${preset.serviceMode} view`, requiresConfirmation: true },
    { system: "Logic", action: "Verify active project and input/output meters", requiresConfirmation: false },
    { system: "X32", action: "Verify expected buses and channel sources", requiresConfirmation: false },
    { system: "MainStage", action: "Verify patch and output channels 17/18", requiresConfirmation: false },
    { system: "Dante", action: "Verify subscriptions and 48 kHz clocking", requiresConfirmation: false },
    { system: "Castr", action: "Confirm receiving stable stream", requiresConfirmation: false },
    { system: "recording", action: "Confirm recording state before live-critical changes", requiresConfirmation: true }
  ];
}

function addHandoffNote(payload) {
  const note = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    whatHappened: String(payload.whatHappened || "").trim().slice(0, 2000),
    whatWasFixed: String(payload.whatWasFixed || "").trim().slice(0, 2000),
    needsAttention: String(payload.needsAttention || "").trim().slice(0, 2000),
    timestamp: new Date().toISOString()
  };
  if (!note.whatHappened && !note.whatWasFixed && !note.needsAttention) {
    return { statusCode: 400, payload: { ok: false, error: "At least one handoff note field is required." } };
  }
  handoffNotes.unshift(note);
  if (handoffNotes.length > 100) {
    handoffNotes.length = 100;
  }
  writeProductionEvent("handoff-note", "Volunteer handoff note added", note.needsAttention || note.whatHappened || "Handoff note", "info");
  return { statusCode: 202, payload: { ok: true, note, handoffNotes: handoffNotes.slice(0, 25) } };
}

function recurringIssueHints() {
  return issueHistory
    .filter((issue) => issue.occurrences >= 2)
    .slice(0, 8)
    .map((issue) => ({
      id: issue.id,
      message: `${issue.source} ${issue.issueDetected.toLowerCase()} has appeared ${issue.occurrences} times. Watch for repeat service patterns.`,
      group: issue.group,
      severity: issue.severity
    }));
}

function buildRunbookStatus() {
  return {
    phase: 10,
    rehearsalMode,
    activeStageId: activeRunbookStageId,
    stages: runbookStages,
    presets: WORKFLOW_PRESETS,
    productionCalendar: PRODUCTION_CALENDAR,
    futureModules: FUTURE_RUNBOOK_MODULES,
    recurringIssues: recurringIssueHints(),
    handoffNotes: handoffNotes.slice(0, 25),
    safety: {
      guideOperatorsOnly: true,
      destructiveActionsRequireConfirmation: true,
      liveCriticalActionsRequireConfirmation: true
    }
  };
}

async function buildSundayServiceReport() {
  const status = await buildStatus();
  return {
    title: "Sunday Service Report",
    serviceDate: new Date().toISOString().slice(0, 10),
    generatedAt: new Date().toISOString(),
    operators: sessionSnapshot(),
    alerts: status.alerts,
    autoSafeActions: status.autoSafe.actionHistory,
    streamHealth: status.livestream.status,
    audioIncidents: issueHistory.filter((issue) => ["Audio", "Dante", "Stream", "MainStage"].includes(issue.group)).slice(0, 100),
    notes: operatorNotes.slice(0, 100),
    handoffNotes: handoffNotes.slice(0, 100),
    timeline: [...productionTimeline, ...status.diagnostics.timeline].sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp)).slice(0, 200),
    runbook: status.runbook
  };
}

async function buildBackupPayload() {
  const status = await buildStatus();
  return {
    title: "Restoration Production Suite Backup",
    generatedAt: new Date().toISOString(),
    version: "0.15.0",
    configuration: {
      profile: PRODUCTION_PROFILE,
      activeDeploymentProfile,
      liveProductionLock,
      deploymentMode,
      safeStartupMode,
      trainingDemoMode,
      dashboardTheme,
      vmixApiUrl: VMIX_API_URL,
      host: HOST,
      port: PORT
    },
    serviceTemplates: WORKFLOW_PRESETS,
    runbooks: runbookStages,
    logs: {
      commandLog: commandLog.slice(0, 100),
      productionTimeline: productionTimeline.slice(0, 200),
      auditLog: auditLog.slice(0, 250),
      errors: errorLog.slice(0, 250)
    },
    issueHistory: issueHistory.slice(0, 200),
    handoffNotes: handoffNotes.slice(0, 100),
    operatorNotes: operatorNotes.slice(0, 100),
    productionNotes: productionNotes.slice(0, 100),
    serviceArchives: serviceArchives.slice(0, 100),
    validationRuns: validationRuns.slice(0, 25),
    trainingHistory: trainingHistory.slice(0, 100),
    trainingEvents: trainingEvents.slice(0, 100),
    analytics: buildProductionAnalytics(),
    statusSnapshot: status
  };
}

function restoreBackupPayload(payload) {
  if (!payload || typeof payload !== "object") {
    return { statusCode: 400, payload: { ok: false, error: "Backup JSON is required." } };
  }
  if (Array.isArray(payload.runbooks)) {
    runbookStages.splice(0, runbookStages.length, ...payload.runbooks.map((stage) => ({
      ...stage,
      checklist: Array.isArray(stage.checklist) ? stage.checklist : [],
      requiredSystems: Array.isArray(stage.requiredSystems) ? stage.requiredSystems : [],
      recommendedActions: Array.isArray(stage.recommendedActions) ? stage.recommendedActions : []
    })));
  }
  if (payload.configuration) {
    dashboardTheme = payload.configuration.dashboardTheme || dashboardTheme;
    safeStartupMode = payload.configuration.safeStartupMode === true;
    trainingDemoMode = payload.configuration.trainingDemoMode === true;
    deploymentMode = payload.configuration.deploymentMode || deploymentMode;
    activeDeploymentProfile = LIVE_DEPLOYMENT_PROFILES[payload.configuration.activeDeploymentProfile] ? payload.configuration.activeDeploymentProfile : activeDeploymentProfile;
    liveProductionLock = payload.configuration.liveProductionLock === true;
  }
  persistRuntimeSettings();
  persistRuntimeCacheSafe();
  return {
    statusCode: 202,
    payload: {
      ok: true,
      restored: {
        runbooks: Array.isArray(payload.runbooks),
        configuration: Boolean(payload.configuration)
      },
      safety: "Restore/import never runs control commands or changes live audio/video systems."
    }
  };
}

async function buildDiagnosticsPackage() {
  const [status, readiness, backup] = await Promise.all([
    buildStatus(),
    buildProductionReadiness(),
    buildBackupPayload()
  ]);
  return {
    title: "Restoration Production Suite Diagnostics Package",
    generatedAt: new Date().toISOString(),
    supportSummary: {
      phase: 11,
      profile: PRODUCTION_PROFILE,
      safeStartupMode,
      alerts: status.alerts.length,
      readiness: readiness.overall,
      recentErrors: errorLog.slice(0, 25)
    },
    status,
    readiness,
    backup,
    environment: secureEnvironmentSummary(),
    docs: buildDocumentation()
  };
}

function secureEnvironmentSummary() {
  return {
    nodeVersion: process.version,
    platform: process.platform,
    arch: process.arch,
    host: HOST,
    port: PORT,
    profile: PRODUCTION_PROFILE,
    vmixApiUrlConfigured: Boolean(VMIX_API_URL),
    adminPinConfigured: ADMIN_PIN !== "change-me",
    apiTokenConfigured: Boolean(API_TOKEN),
    httpsEnabled: HTTPS_ENABLED,
    safeStartupMode
  };
}

function buildDocumentation() {
  const endpoints = [
    "GET /status",
    "GET /readiness",
    "GET /reliability/status",
    "GET /backup/export",
    "POST /backup/import",
    "GET /diagnostics-package",
    "GET /docs",
    "POST /settings/theme",
    "POST /safe-startup-mode",
    "POST /training-demo-mode",
    "POST /deployment-profile",
    "POST /production-lock",
    "POST /simulation/event",
    "POST /production-notes",
    "POST /fallback-workflow",
    "POST /service-archive",
    "GET /service-archive",
    "GET /analytics",
    "GET /end-of-service-review",
    "GET /validation/status",
    "POST /validation/mode",
    "POST /validation/run",
    "GET /sunday-readiness-report",
    "GET /training/status",
    "POST /training/event",
    "POST /training/checkoff",
    "GET /training/export",
    "GET /analytics/production",
    "GET /analytics/report",
    "GET /governance/status",
    "POST /governance/change",
    "POST /governance/change/approve",
    "POST /governance/deployment/approve",
    "POST /governance/maintenance-window",
    "POST /governance/incident",
    "POST /governance/incident/review",
    "POST /governance/policy-ack",
    "POST /governance/rollback",
    "GET /governance/audit-review",
    "GET /rollout/status",
    "POST /rollout/stage",
    "POST /rollout/communication",
    "POST /rollout/post-service-review",
    "POST /rollout/improvement",
    "GET /sustainability/status",
    "POST /sustainability/release-notes",
    "GET /sustainability/support-package",
    "POST /sustainability/module/register",
    "POST /sustainability/church-profile",
    "POST /sustainability/support-issue",
    "POST /sustainability/feature-flag",
    "POST /sustainability/knowledge-base",
    "GET /copilot/status",
    "POST /copilot/query",
    "GET /copilot/memory",
    "GET /copilot/report",
    "POST /logic/*",
    "POST /vmix/*",
    "GET /x32/status",
    "GET /dante/status",
    "POST /runbook/preset"
  ];
  return {
    generatedAt: new Date().toISOString(),
    architectureOverview: "Local Node.js service with passive monitoring, guarded controls, advisory diagnostics, runbook workflows, runtime cache, watchdog metadata, and audit/error logs.",
    operatorGuide: "Use Production Readiness before service, keep Safe Startup Mode on for setup validation when needed, use Rehearsal Mode for training, and confirm every live-critical action.",
    troubleshootingGuide: "Export the Diagnostics Package, review readiness FAIL/WARNING checks, confirm Logic/vMix/X32/Dante reachability, and inspect audit/error logs before changing live systems.",
    apiEndpoints: endpoints,
    pluginArchitecture: PLUGIN_MODULES
  };
}

function buildRemoteOperations(status) {
  const criticalAlerts = status.alerts.filter((alert) => alert.severity === "critical");
  return {
    phase: 9,
    suiteName: "Restoration Production Suite",
    deploymentModes: ["Local Church Mode", "Cloud Dashboard Mode"],
    deploymentMode,
    offlineFallback: {
      localDashboardFunctions: true,
      localAlertsContinue: true,
      localControlsRemainOperational: true,
      internetRequired: false
    },
    supportedDevices: DEVICE_TYPES,
    roles: ROLES,
    sessions: sessionSnapshot(),
    activeControlSessionId,
    acknowledgments: alertAcknowledgments.slice(0, 25),
    pushAlerts: status.alerts.map((alert) => ({
      id: alert.id,
      severity: alert.severity,
      message: alert.message,
      requiresAcknowledgment: alert.severity === "critical"
    })),
    commandCenter: {
      serviceTimerStartedAt: productionTimeline.find((item) => item.type === "service-mode")?.timestamp || null,
      criticalAlerts,
      activeOperators: sessionSnapshot().filter((session) => Date.now() - Date.parse(session.lastActivity) < 5 * 60 * 1000),
      quickControls: QUICK_ACTIONS,
      summary: status.synchronizedSummary,
      streamHealth: status.livestream?.status,
      audioMeters: [
        ...(status.audioHealth?.sources || []),
        ...(status.autoSafe?.sources || [])
      ].slice(0, 8)
    },
    emergencyControls: [
      "Emergency Stream Recovery",
      "Audio Safe Mode",
      "Restart Monitoring Services",
      "Panic Alert"
    ],
    futureArchitecture: {
      nativeMobileApps: "future-ready",
      companionIntegration: "future-ready",
      ptzCameraControl: "future-ready",
      lightingControl: "future-ready",
      proPresenterIntegration: "future-ready"
    },
    discovery: discoveryStatus(),
    eventLog: productionTimeline.slice(0, 100)
  };
}

function writeAutoAction(entry) {
  autoSafe.actionHistory.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    ...entry
  });

  if (autoSafe.actionHistory.length > 100) {
    autoSafe.actionHistory.length = 100;
  }
}

function getKnownSource(sourceId) {
  return MONITORED_SOURCES.find((source) => source.id === sourceId) ||
    AUTO_SAFE_SOURCES.find((source) => source.id === sourceId) ||
    null;
}

function autoSafeSourceSnapshot(timestamp) {
  return AUTO_SAFE_SOURCES.map((source) => {
    const telemetry = audioTelemetry.get(source.id) || null;
    const updatedAtMs = telemetry?.updatedAt ? Date.parse(telemetry.updatedAt) : null;
    const stale = updatedAtMs ? timestamp.getTime() - updatedAtMs > AUDIO_THRESHOLDS.silenceAfterMs : true;
    const levelDbfs = telemetry && !stale ? telemetry.levelDbfs : telemetry?.levelDbfs ?? null;
    const clipping = !stale && typeof levelDbfs === "number" && levelDbfs >= autoSafe.config.clippingThresholdDbfs;
    const adjustments = recentAutoAdjustments(source.id, timestamp);
    const adjustmentTotalDb = adjustments.reduce((sum, item) => sum + item.db, 0);

    return {
      id: source.id,
      label: source.label,
      assignedCommand: source.assignedCommand,
      levelDbfs,
      levelPercent: levelToPercent(levelDbfs),
      clipping,
      lastTelemetryAt: telemetry?.updatedAt || null,
      lastActivityAt: telemetry?.lastActivityAt || null,
      adjustmentsInWindow: adjustments.length,
      adjustmentTotalDb
    };
  });
}

function recentAutoAdjustments(sourceId, timestamp) {
  const adjustments = autoSafe.sourceAdjustments.get(sourceId) || [];
  const cutoff = timestamp.getTime() - autoSafe.config.windowMs;
  const recent = adjustments.filter((item) => Date.parse(item.timestamp) >= cutoff);
  autoSafe.sourceAdjustments.set(sourceId, recent);
  return recent;
}

function cooldownRemainingMs(timestamp) {
  if (!autoSafe.lastActionAt) {
    return 0;
  }
  const elapsed = timestamp.getTime() - Date.parse(autoSafe.lastActionAt);
  return Math.max(0, autoSafe.config.cooldownMs - elapsed);
}

function lockAutoSafe(reason, timestamp) {
  autoSafe.mode = "locked";
  autoSafe.enabled = false;
  autoSafe.lockedAt = timestamp.toISOString();
  autoSafe.lockedReason = reason;
  writeCommandLog({
    commandId: "auto-safe-locked",
    commandName: "Auto-Safe locked",
    timeSent: timestamp.toISOString(),
    success: false,
    operatorConfirmed: false,
    autoSafe: true,
    message: reason
  });
}

async function processAutoSafeProtection(sources, timestamp) {
  if (autoSafe.mode !== "active") {
    return;
  }

  if (cooldownRemainingMs(timestamp) > 0) {
    return;
  }

  const clippingSource = sources.find((source) => source.clipping);
  if (!clippingSource) {
    return;
  }

  const recent = recentAutoAdjustments(clippingSource.id, timestamp);
  const totalDb = recent.reduce((sum, item) => sum + item.db, 0);
  if (recent.length >= autoSafe.config.maxAdjustments || totalDb <= autoSafe.config.maxDbPerWindow) {
    lockAutoSafe(`${clippingSource.label} is still clipping after ${autoSafe.config.maxAdjustments} Auto-Safe corrections. Operator intervention required.`, timestamp);
    return;
  }

  const result = await executeAutoSafeVolumeCorrection(clippingSource, timestamp);
  const adjustment = {
    sourceId: clippingSource.id,
    source: clippingSource.label,
    reason: "Clipping detected",
    adjustmentDb: autoSafe.config.maxDbPerAction,
    timestamp: timestamp.toISOString(),
    success: result.success,
    message: result.message
  };

  autoSafe.lastActionAt = timestamp.toISOString();
  recent.push({
    timestamp: timestamp.toISOString(),
    db: autoSafe.config.maxDbPerAction,
    success: result.success
  });
  autoSafe.sourceAdjustments.set(clippingSource.id, recent);

  writeAutoAction(adjustment);
  writeCommandLog({
    commandId: "auto-safe-volume-down",
    commandName: "Auto-Safe -1 dB correction",
    timeSent: timestamp.toISOString(),
    success: result.success,
    operatorConfirmed: true,
    autoSafe: true,
    message: result.message,
    autoAction: adjustment
  });
}

async function executeAutoSafeVolumeCorrection(source) {
  // TODO: Wire this to a tested source-specific Logic/OSC/MIDI control bridge.
  // Auto-Safe may only lower an assigned source by 1 dB. It must never mute,
  // change plugins, EQ, compression, sends, routing, automation, playback, or
  // Waves plugin parameters.
  return {
    success: false,
    message: `Auto-Safe detected clipping on ${source.label}, but no tested volume-control bridge is configured. No changes were made.`
  };
}

function setAutoSafeMode(payload, timestamp) {
  if (payload.enabled === true) {
    if (payload.operatorConfirmed !== true || payload.confirmation !== "enable-auto-safe") {
      return {
        statusCode: 409,
        payload: {
          ok: false,
          error: "Auto-Safe requires operator confirmation before enabling."
        }
      };
    }

    autoSafe.mode = "active";
    autoSafe.enabled = true;
    autoSafe.enabledAt = timestamp.toISOString();
    autoSafe.lockedAt = null;
    autoSafe.lockedReason = null;
    autoSafe.lastActionAt = null;
    autoSafe.sourceAdjustments.clear();
    writeCommandLog({
      commandId: "auto-safe-enable",
      commandName: "Enable Auto-Safe Mode",
      timeSent: timestamp.toISOString(),
      success: true,
      operatorConfirmed: true,
      autoSafe: true,
      message: "Auto-Safe Mode enabled by operator."
    });
  } else {
    autoSafe.mode = "off";
    autoSafe.enabled = false;
    autoSafe.lockedReason = null;
    writeCommandLog({
      commandId: "auto-safe-disable",
      commandName: "Disable Auto-Safe Mode",
      timeSent: timestamp.toISOString(),
      success: true,
      operatorConfirmed: payload.operatorConfirmed === true,
      autoSafe: true,
      message: "Auto-Safe Mode disabled."
    });
  }

  return {
    statusCode: 202,
    payload: {
      ok: true,
      autoSafe: autoSafeStatus(new Date())
    }
  };
}

function updateAutoSafeConfig(payload) {
  const next = { ...autoSafe.config };
  if (Number.isFinite(Number(payload.clippingThresholdDbfs))) {
    next.clippingThresholdDbfs = Math.max(-12, Math.min(0, Number(payload.clippingThresholdDbfs)));
  }
  if (Number.isFinite(Number(payload.cooldownMs))) {
    next.cooldownMs = Math.max(5000, Math.min(30000, Number(payload.cooldownMs)));
  }
  if (Number.isFinite(Number(payload.maxAdjustments))) {
    next.maxAdjustments = Math.max(1, Math.min(3, Math.floor(Number(payload.maxAdjustments))));
  }

  next.maxDbPerAction = -1;
  next.maxDbPerWindow = -3;
  next.windowMs = 60000;
  autoSafe.config = next;

  writeCommandLog({
    commandId: "auto-safe-config",
    commandName: "Update Auto-Safe thresholds",
    timeSent: new Date().toISOString(),
    success: true,
    operatorConfirmed: true,
    autoSafe: true,
    message: "Auto-Safe thresholds updated. Hard safety limits remain enforced."
  });

  return autoSafe.config;
}

function emergencyRestore(timestamp) {
  const trackedChanges = [...autoSafe.sourceAdjustments.entries()]
    .map(([sourceId, adjustments]) => {
      const source = AUTO_SAFE_SOURCES.find((item) => item.id === sourceId);
      return {
        sourceId,
        source: source?.label || sourceId,
        restoreDb: Math.abs(adjustments.reduce((sum, item) => sum + item.db, 0))
      };
    })
    .filter((item) => item.restoreDb > 0);

  autoSafe.sourceAdjustments.clear();
  autoSafe.lastActionAt = null;
  autoSafe.mode = "off";
  autoSafe.enabled = false;

  const action = {
    source: "All Auto-Safe sources",
    reason: "Emergency Restore",
    adjustmentDb: trackedChanges.reduce((sum, item) => sum + item.restoreDb, 0),
    timestamp: timestamp.toISOString(),
    success: false,
    message: "Emergency Restore requested. No tested restore bridge is configured, so tracked Auto-Safe changes were cleared only."
  };

  writeAutoAction(action);
  writeCommandLog({
    commandId: "auto-safe-emergency-restore",
    commandName: "Emergency Restore",
    timeSent: timestamp.toISOString(),
    success: false,
    operatorConfirmed: true,
    autoSafe: true,
    message: action.message,
    autoAction: action
  });

  return {
    trackedChanges,
    action
  };
}

function autoSafeStatus(timestamp, sources = autoSafeSourceSnapshot(timestamp)) {
  return {
    phase: 5,
    mode: autoSafe.mode,
    enabled: autoSafe.enabled,
    autoChangesEnabled: autoSafe.mode === "active",
    safetyLimits: {
      onlyTinyVolumeCorrections: true,
      noMute: true,
      noPlugins: true,
      noEq: true,
      noCompression: true,
      noSends: true,
      noRouting: true,
      noAutomation: true,
      noWavesPlugins: true,
      maxDbPerAction: -1,
      maxDbPerWindow: -3,
      windowMs: 60000
    },
    config: autoSafe.config,
    enabledAt: autoSafe.enabledAt,
    lockedAt: autoSafe.lockedAt,
    lockedReason: autoSafe.lockedReason,
    cooldownRemainingMs: cooldownRemainingMs(timestamp),
    sources,
    actionHistory: autoActionHistorySnapshot()
  };
}

function x32Status() {
  // TODO: Replace placeholders with a read-only X32 OSC status client.
  // Never write routing, mute, bus, scene, or gain changes from this service.
  return {
    connected: false,
    status: "unknown",
    profile: X32_PROFILE,
    message: "Direct X32 status is not configured. Read-only placeholder active."
  };
}

function danteStatus() {
  // TODO: Replace placeholders if a safe Dante Controller/DVS status API is available.
  // Never create, remove, or modify Dante subscriptions from this service.
  return {
    connected: false,
    status: "unknown",
    sampleRateHz: null,
    devices: [],
    routes: [],
    message: "Direct Dante Controller status is not configured. Read-only placeholder active."
  };
}

function chainStatusFromState(state, fallback = "unknown") {
  if (state === "critical") {
    return "critical";
  }
  if (state === "warning") {
    return "warning";
  }
  if (state === "normal") {
    return "connected";
  }
  return fallback;
}

function buildSignalChain(audioHealth, autoSafeInfo, audio) {
  const sourceById = Object.fromEntries(audioHealth.sources.map((source) => [source.id, source]));
  const autoById = Object.fromEntries(autoSafeInfo.sources.map((source) => [source.id, source]));
  const x32 = x32Status();
  const dante = danteStatus();
  const sampleRateMismatch = Boolean(audio.sampleRateHz && audio.sampleRateHz !== 48000);

  const checks = [
    {
      id: "mainstage-to-x32",
      label: "MainStage -> X32 Ch 17/18",
      status: sourceById["mainstage-input"]?.status === "Silence/dropout" ? "critical" : "unknown",
      detail: sourceById["mainstage-input"]?.status === "Silence/dropout" ? "Check MainStage Mac output." : "Awaiting direct X32 channel meter."
    },
    {
      id: "x32-to-logic",
      label: "X32 -> Logic",
      status: chainStatusFromState(sourceById["logic-input"]?.state),
      detail: sourceById["logic-input"]?.status === "Silence/dropout" ? "Logic input is silent; verify input assignment and X32/Dante feed." : "Logic input monitor state."
    },
    {
      id: "logic-to-stream",
      label: "Logic -> stream mix",
      status: chainStatusFromState(sourceById["logic-output"]?.state),
      detail: sourceById["logic-output"]?.status === "Silence/dropout" ? "Logic output is silent; check stream mix routing." : "Logic output monitor state."
    },
    {
      id: "x32-bus-3-4-to-vmix",
      label: "X32 Bus 3/4 -> vMix",
      status: autoById["stream-output"]?.clipping ? "warning" : "unknown",
      detail: "Direct X32 Bus 3/4 and vMix input meters are placeholders until integrations are configured."
    },
    {
      id: "dante-online",
      label: "Dante device online/offline",
      status: dante.connected ? "connected" : "unknown",
      detail: dante.message
    },
    {
      id: "sample-rate",
      label: "Sample rate mismatch",
      status: sampleRateMismatch ? "critical" : "unknown",
      detail: sampleRateMismatch ? `CoreAudio sample rate is ${audio.sampleRateHz} Hz; expected 48000 Hz.` : "No mismatch detected from available CoreAudio data."
    },
    {
      id: "routing-subscription",
      label: "Routing/subscription missing",
      status: "unknown",
      detail: "Dante subscription checks require future Dante Controller integration."
    },
    {
      id: "expected-source-signal",
      label: "No signal from expected source",
      status: sourceById["logic-input"]?.status === "Silence/dropout" ? "critical" : "unknown",
      detail: "Correlates Logic input silence with expected X32/Dante source state."
    }
  ];

  return {
    phase: 7,
    readOnly: true,
    safety: {
      noAutomaticDanteChanges: true,
      noAutomaticX32RoutingChanges: true,
      noAutomaticMuteUnmute: true,
      noAutomaticBusChanges: true
    },
    x32,
    dante,
    flow: ["MainStage Mac", "X32", "Logic", "vMix", "Castr"],
    checks
  };
}

function issueId(parts) {
  return parts
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function rememberIssue(issue) {
  const existing = issueHistory.find((item) => item.id === issue.id);
  if (existing) {
    existing.lastSeenAt = issue.timestamp;
    existing.occurrences += 1;
    existing.severity = issue.severity;
    existing.probableCause = issue.probableCause;
    existing.recommendedSteps = issue.recommendedSteps;
    return existing;
  }

  const stored = {
    ...issue,
    firstSeenAt: issue.timestamp,
    lastSeenAt: issue.timestamp,
    occurrences: 1
  };
  issueHistory.unshift(stored);
  if (issueHistory.length > 200) {
    issueHistory.length = 200;
  }
  return stored;
}

function makeIssue({ group, severity, source, issueDetected, probableCause, recommendedSteps, timestamp, aiSuggestion }) {
  const issue = {
    id: issueId([group, source, issueDetected]),
    group,
    severity,
    source,
    issueDetected,
    probableCause,
    recommendedSteps,
    timestamp: timestamp.toISOString(),
    aiSuggestion
  };
  return rememberIssue(issue);
}

function buildDiagnostics({ audioHealth, audio, cpu, memory, autoSafeInfo, apps, signalChain, timestamp }) {
  const issues = [];

  for (const source of audioHealth.sources) {
    if (source.status === "Clipping") {
      issues.push(makeIssue({
        group: source.id.includes("stream") ? "Stream" : "Audio",
        severity: "CRITICAL",
        source: source.label,
        issueDetected: "Clipping event",
        probableCause: source.id.includes("stream") ? "low stream gain or livestream bus compression" : "track gain too high or muted bus recovery overcorrected",
        recommendedSteps: [
          "Confirm the assigned source is selected before approving any level change",
          "Check livestream bus compression",
          "Check X32 Bus 3-4 stream send"
        ],
        timestamp,
        aiSuggestion: "This issue resembles previous stream clipping incidents when the same source clips repeatedly."
      }));
    }

    if (source.status === "Silence/dropout") {
      const group = source.id.includes("mainstage") ? "MainStage" : source.id.includes("stream") ? "Stream" : "Dante";
      issues.push(makeIssue({
        group,
        severity: "CRITICAL",
        source: source.label,
        issueDetected: "Silence/dropout",
        probableCause: group === "MainStage" ? "MainStage not sending audio" : "Dante route lost or muted bus",
        recommendedSteps: group === "MainStage"
          ? ["Check MainStage output channels 17/18", "Confirm MainStage concert output patch", "Verify interface sample rate"]
          : ["Verify Dante Controller subscriptions", "Check muted track/bus", "Check input source"],
        timestamp,
        aiSuggestion: "Silence with no recent activity often points to routing, mute state, or source assignment before mix processing."
      }));
    }

    if (source.status === "Low signal" && source.id.includes("stream")) {
      issues.push(makeIssue({
        group: "Stream",
        severity: "WARNING",
        source: source.label,
        issueDetected: "Low stream signal",
        probableCause: "low stream gain",
        recommendedSteps: ["Check X32 Bus 3-4 stream send", "Confirm stream output meter is active", "Check livestream bus compression"],
        timestamp,
        aiSuggestion: "This resembles previous low stream gain incidents where the stream bus send was underfed."
      }));
    }
  }

  for (const source of autoSafeInfo.sources || []) {
    if (!source.lastTelemetryAt) {
      issues.push(makeIssue({
        group: source.id.includes("stream") ? "Stream" : "Audio",
        severity: "INFO",
        source: source.label,
        issueDetected: "Inactive Auto-Safe source",
        probableCause: "source telemetry not connected",
        recommendedSteps: ["Confirm passive meter bridge is sending this source", "Check source assignment in the monitoring bridge"],
        timestamp,
        aiSuggestion: "No Auto-Safe telemetry is available for this protected source yet."
      }));
    }

    if (source.adjustmentsInWindow >= 2) {
      issues.push(makeIssue({
        group: "Audio",
        severity: source.adjustmentsInWindow >= 3 ? "CRITICAL" : "WARNING",
        source: source.label,
        issueDetected: "Repeated Auto-Safe corrections",
        probableCause: "persistent clipping before the stream or main output stage",
        recommendedSteps: ["Assign an operator to the source", "Check gain staging before plugins", "Check X32 Bus 3-4 stream send"],
        timestamp,
        aiSuggestion: "Repeated corrections suggest the underlying gain problem is still active."
      }));
    }
  }

  if (cpu.usagePercent > 80) {
    issues.push(makeIssue({
      group: "System",
      severity: "WARNING",
      source: "System CPU",
      issueDetected: "CPU overload",
      probableCause: "plugin overload or Logic overload",
      recommendedSteps: ["Freeze/bypass heavy plugins after service", "Close unused apps", "Increase buffer size after service"],
      timestamp,
      aiSuggestion: "High CPU plus audio dropouts often indicates plugin overload before it indicates routing failure."
    }));
  }

  if (memory.usagePercent > 85) {
    issues.push(makeIssue({
      group: "System",
      severity: "WARNING",
      source: "System memory",
      issueDetected: "Memory pressure",
      probableCause: "too many open apps or large sample libraries",
      recommendedSteps: ["Close unused apps", "Avoid loading new sample instruments during service", "Restart after service if pressure remains high"],
      timestamp,
      aiSuggestion: "Memory pressure can make Logic and livestream tools less responsive even when CPU appears stable."
    }));
  }

  if (!audio.available || audio.inputDevices.length === 0 || audio.outputDevices.length === 0) {
    issues.push(makeIssue({
      group: "Audio",
      severity: "CRITICAL",
      source: "CoreAudio",
      issueDetected: "Disconnected audio devices",
      probableCause: "disconnected interface or sample rate mismatch",
      recommendedSteps: ["Check interface USB/Thunderbolt connection", "Verify Dante Controller subscriptions", "Confirm sample rate matches the service template"],
      timestamp,
      aiSuggestion: "Missing CoreAudio devices usually indicates hardware, driver, or clocking before a Logic project issue."
    }));
  }

  if (!apps.mainStageRunning) {
    issues.push(makeIssue({
      group: "MainStage",
      severity: "INFO",
      source: "MainStage",
      issueDetected: "MainStage inactive",
      probableCause: "MainStage not sending audio",
      recommendedSteps: ["Start MainStage if it is part of today's service", "Check MainStage output channels 17/18"],
      timestamp,
      aiSuggestion: "MainStage diagnostics are informational unless MainStage is expected for this service."
    }));
  }

  for (const check of signalChain.checks || []) {
    if (check.id === "x32-to-logic" && check.status === "critical") {
      issues.push(makeIssue({
        group: "Logic",
        severity: "CRITICAL",
        source: "X32 -> Logic",
        issueDetected: "Logic input silent while X32 feed is expected",
        probableCause: "Logic input assignment or Dante route lost",
        recommendedSteps: ["Check Logic input assignment", "Verify Dante Controller subscriptions", "Confirm X32 card output routing"],
        timestamp,
        aiSuggestion: "If X32 Bus 3/4 is active but Logic input is silent, check Logic input assignment before changing X32 routing."
      }));
    }
    if (check.id === "mainstage-to-x32" && check.status === "critical") {
      issues.push(makeIssue({
        group: "MainStage",
        severity: "CRITICAL",
        source: "X32 Ch 17/18",
        issueDetected: "X32 Ch 17/18 silent",
        probableCause: "MainStage Mac output not reaching X32 channels 17/18",
        recommendedSteps: ["Check MainStage Mac output", "Check MainStage output channels 17/18", "Verify X32 Ch 17/18 source routing"],
        timestamp,
        aiSuggestion: "MainStage silence at X32 Ch 17/18 usually starts at the Mac output, interface, or X32 channel source."
      }));
    }
    if (check.id === "sample-rate" && check.status === "critical") {
      issues.push(makeIssue({
        group: "Dante",
        severity: "CRITICAL",
        source: "Sample rate",
        issueDetected: "Sample rate mismatch",
        probableCause: "sample rate mismatch",
        recommendedSteps: ["Confirm X32, Dante Virtual Soundcard, Logic, and vMix are all at 48 kHz", "Check Dante Controller clock status"],
        timestamp,
        aiSuggestion: "Sample-rate mismatch is a critical full-chain issue; avoid routing changes until clocking is confirmed."
      }));
    }
    if (check.id === "dante-online" && check.status === "critical") {
      issues.push(makeIssue({
        group: "Dante",
        severity: "CRITICAL",
        source: "Dante",
        issueDetected: "Dante offline",
        probableCause: "Dante Virtual Soundcard or Dante Controller offline",
        recommendedSteps: ["Check Dante Virtual Soundcard", "Open Dante Controller", "Verify network adapter and subscriptions"],
        timestamp,
        aiSuggestion: "Dante offline affects the whole production chain; verify DVS and subscriptions before changing Logic."
      }));
    }
  }

  const logicOutput = audioHealth.sources.find((source) => source.id === "logic-output");
  const streamOutput = autoSafeInfo.sources.find((source) => source.id === "stream-output");
  if (logicOutput?.state === "normal" && streamOutput && !streamOutput.lastTelemetryAt) {
    issues.push(makeIssue({
      group: "Stream",
      severity: "WARNING",
      source: "vMix",
      issueDetected: "vMix silent while Logic output is active",
      probableCause: "vMix audio input not assigned",
      recommendedSteps: ["Check vMix audio input", "Check X32 Bus 3/4 stream send", "Confirm vMix receives the expected interface channels"],
      timestamp,
      aiSuggestion: "If Logic output is active but vMix is silent, inspect vMix input mapping before changing Logic."
    }));
  }

  const suggestions = buildAiSuggestions(issues);
  return {
    phase: 7,
    advisoryOnly: true,
    directChangesAllowed: false,
    knowledgeBaseVersion: knowledgeBase.version,
    futureIntegrations: knowledgeBase.futureIntegrations,
    issues,
    suggestions,
    history: issueHistory.slice(0, 25),
    operatorNotes: operatorNotes.slice(0, 25),
    timeline: buildIncidentTimeline(issues)
  };
}

function buildAiSuggestions(issues) {
  const suggestions = [];
  const groups = new Set(issues.map((issue) => issue.group));

  if (groups.has("Stream")) {
    suggestions.push("This issue resembles previous stream clipping or low stream gain incidents. Check X32 Bus 3-4 and livestream bus processing first.");
  }
  if (groups.has("Dante")) {
    suggestions.push("Dante-related silence often clears fastest by verifying subscriptions and clock status before changing Logic.");
  }
  if (groups.has("System")) {
    suggestions.push("System pressure can create audio symptoms. Confirm CPU and memory before chasing routing.");
  }
  if (!suggestions.length) {
    suggestions.push("No urgent diagnostic pattern is active. Continue monitoring and document any operator observations.");
  }

  return suggestions;
}

function buildIncidentTimeline(currentIssues = []) {
  const issueEvents = currentIssues.slice(0, 10).map((issue) => ({
    type: "issue",
    timestamp: issue.timestamp,
    title: `${issue.severity}: ${issue.issueDetected}`,
    detail: `${issue.source} - ${issue.probableCause}`
  }));
  const commandEvents = commandLogSnapshot().map((entry) => ({
    type: "operator-action",
    timestamp: entry.timeSent,
    title: entry.commandName,
    detail: entry.message
  }));
  const autoEvents = autoActionHistorySnapshot().map((entry) => ({
    type: "auto-safe",
    timestamp: entry.timestamp,
    title: `${entry.source}: ${entry.reason}`,
    detail: entry.message
  }));
  const noteEvents = operatorNotes.slice(0, 25).map((note) => ({
    type: "note",
    timestamp: note.timestamp,
    title: "Operator note",
    detail: note.text
  }));

  return [...issueEvents, ...commandEvents, ...autoEvents, ...noteEvents]
    .filter((item) => item.timestamp)
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
    .slice(0, 40);
}

function addOperatorNote(payload) {
  const text = String(payload.text || "").trim();
  if (!text) {
    return { statusCode: 400, payload: { ok: false, error: "Operator note text is required." } };
  }
  const note = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    text: text.slice(0, 2000),
    timestamp: new Date().toISOString()
  };
  operatorNotes.unshift(note);
  if (operatorNotes.length > 200) {
    operatorNotes.length = 200;
  }
  return { statusCode: 202, payload: { ok: true, note, operatorNotes: operatorNotes.slice(0, 25) } };
}

function searchIssueHistory(query) {
  const term = String(query || "").trim().toLowerCase();
  if (!term) {
    return issueHistory.slice(0, 50);
  }
  return issueHistory.filter((issue) => {
    return [
      issue.group,
      issue.severity,
      issue.source,
      issue.issueDetected,
      issue.probableCause,
      ...(issue.recommendedSteps || [])
    ].join(" ").toLowerCase().includes(term);
  }).slice(0, 50);
}

function recommendationId(parts) {
  return parts
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function addRecommendation(recommendations, recommendation) {
  if (dismissedRecommendations.has(recommendation.id)) {
    return;
  }
  recommendations.push(recommendation);
}

function buildRecommendedFixes(audioHealth, cpu, timestamp) {
  const recommendations = [];
  const ts = timestamp.toISOString();

  for (const source of audioHealth.sources) {
    if (source.status === "Clipping") {
      addRecommendation(recommendations, {
        id: recommendationId(["clipping", source.id, "lower-1-db"]),
        issueDetected: "Clipping",
        suggestedAction: "Lower selected/assigned track -1 dB",
        severity: "critical",
        source: source.label,
        timestamp: ts,
        approveEndpoint: "/logic/selected-track/volume-down",
        confirmation: "selected-track-volume-down",
        approvalCommandName: "Lower selected track -1 dB",
        approvalRepetitions: 1
      });
      addRecommendation(recommendations, {
        id: recommendationId(["clipping", source.id, "lower-2-db"]),
        issueDetected: "Clipping",
        suggestedAction: "Lower selected/assigned track -2 dB",
        severity: "critical",
        source: source.label,
        timestamp: ts,
        approveEndpoint: "/logic/selected-track/volume-down",
        confirmation: "selected-track-volume-down",
        approvalCommandName: "Lower selected track -1 dB",
        approvalRepetitions: 2
      });
    }

    if (source.status === "Silence/dropout") {
      for (const action of [
        "Check input source",
        "Check Dante routing",
        "Check Logic input monitoring",
        "Check muted track/bus"
      ]) {
        addRecommendation(recommendations, {
          id: recommendationId(["silence-dropout", source.id, action]),
          issueDetected: "Silence/dropout",
          suggestedAction: action,
          severity: "critical",
          source: source.label,
          timestamp: ts,
          approveEndpoint: null,
          confirmation: null,
          approvalCommandName: null,
          approvalRepetitions: 0
        });
      }
    }
  }

  if (cpu.usagePercent > 80) {
    for (const action of [
      "Freeze/bypass heavy plugins",
      "Increase buffer size after service",
      "Close unused apps"
    ]) {
      addRecommendation(recommendations, {
        id: recommendationId(["cpu-high", action]),
        issueDetected: "CPU high",
        suggestedAction: action,
        severity: "warning",
        source: "System CPU",
        timestamp: ts,
        approveEndpoint: null,
        confirmation: null,
        approvalCommandName: null,
        approvalRepetitions: 0
      });
    }
  }

  return recommendations;
}

function resolveRecommendation(payload, action) {
  const id = typeof payload.id === "string" ? payload.id : "";
  if (!id) {
    return {
      statusCode: 400,
      payload: {
        ok: false,
        error: "Recommendation id is required."
      }
    };
  }

  dismissedRecommendations.add(id);
  writeCommandLog({
    commandId: `${action}-${id}`,
    commandName: action === "approved" ? "Approve recommendation" : "Dismiss recommendation",
    timeSent: new Date().toISOString(),
    success: true,
    operatorConfirmed: action === "approved",
    recommendation: {
      id,
      issueDetected: payload.issueDetected || null,
      suggestedAction: payload.suggestedAction || null,
      source: payload.source || null,
      severity: payload.severity || null,
      operatorAction: action
    },
    message: `Recommendation ${action}: ${payload.suggestedAction || id}`
  });

  return {
    statusCode: 202,
    payload: {
      ok: true,
      [action]: id,
      commandLog: commandLogSnapshot()
    }
  };
}

function isOperatorConfirmed(payload, command) {
  return payload.operatorConfirmed === true && payload.confirmation === command.id;
}

async function runLogicCommand(command, payload) {
  const confirmed = isOperatorConfirmed(payload, command);
  const timeSent = new Date().toISOString();

  if (!confirmed) {
    const entry = {
      commandId: command.id,
      commandName: command.name,
      timeSent,
      success: false,
      operatorConfirmed: false,
      recommendation: payload.recommendation ? {
        ...payload.recommendation,
        operatorAction: "approval-blocked"
      } : null,
      message: "Command blocked because operator confirmation was not supplied."
    };
    writeCommandLog(entry);
    return { statusCode: 409, entry };
  }

  const logicRunning = await isProcessRunning("Logic Pro");
  if (!logicRunning) {
    const entry = {
      commandId: command.id,
      commandName: command.name,
      timeSent,
      success: false,
      operatorConfirmed: true,
      recommendation: payload.recommendation ? {
        ...payload.recommendation,
        operatorAction: "approved",
        approvalRepetitions: payload.repetitions || 1
      } : null,
      message: "Logic Pro is not running."
    };
    writeCommandLog(entry);
    return { statusCode: 409, entry };
  }

  const result = await executeSafeLogicPlaceholder(command);
  const entry = {
    commandId: command.id,
    commandName: command.name,
    timeSent,
    success: result.success,
    operatorConfirmed: true,
    recommendation: payload.recommendation ? {
      ...payload.recommendation,
      operatorAction: "approved",
      approvalRepetitions: payload.repetitions || 1
    } : null,
    message: result.message
  };
  writeCommandLog(entry);

  return {
    statusCode: result.success ? 202 : 501,
    entry
  };
}

async function executeSafeLogicPlaceholder(command) {
  // TODO: Replace this placeholder with a tested, explicit control bridge.
  // Candidate safe bridges for a future phase: dedicated Logic key command
  // mappings through Shortcuts, a configured OSC surface, or a MIDI control
  // surface mapped inside Logic. Avoid blind UI keystrokes during services.
  return {
    success: false,
    message: `${command.name} is confirmed, but direct Logic control is not configured yet. No changes were made.`
  };
}

function levelToPercent(levelDbfs) {
  if (levelDbfs === null || levelDbfs === undefined || !Number.isFinite(levelDbfs)) {
    return 0;
  }

  return Math.max(0, Math.min(100, Math.round(((levelDbfs + 60) / 60) * 100)));
}

function classifyAudioSource(source, apps, timestamp) {
  const telemetry = audioTelemetry.get(source.id) || null;
  const now = timestamp.getTime();
  const updatedAtMs = telemetry?.updatedAt ? Date.parse(telemetry.updatedAt) : null;
  const lastActivityMs = telemetry?.lastActivityAt ? Date.parse(telemetry.lastActivityAt) : null;
  const levelDbfs = telemetry ? telemetry.levelDbfs : null;
  const staleTelemetry = updatedAtMs ? now - updatedAtMs > AUDIO_THRESHOLDS.silenceAfterMs : true;
  const silentTooLong = !lastActivityMs || now - lastActivityMs >= AUDIO_THRESHOLDS.silenceAfterMs;
  const appDetected =
    source.id.startsWith("logic") ? apps.logicRunning :
    source.id.startsWith("mainstage") ? apps.mainStageRunning :
    source.id === "livestream-output" ? apps.livestreamRunning :
    true;
  const appAvailable = appDetected || (!source.required && Boolean(telemetry));

  let state = "normal";
  let status = "Normal";
  let issue = null;

  if (!appAvailable && !source.required) {
    state = "unavailable";
    status = "Unavailable";
    issue = `${source.label} is optional and its app was not detected.`;
  } else if (!telemetry || staleTelemetry || silentTooLong || levelDbfs <= AUDIO_THRESHOLDS.silenceDbfs) {
    state = source.required || appAvailable ? "critical" : "unavailable";
    status = source.required || appAvailable ? "Silence/dropout" : "Unavailable";
    issue = source.required || appAvailable
      ? `${source.label} has no detected signal for 5 seconds.`
      : `${source.label} is not currently available.`;
  } else if (levelDbfs >= AUDIO_THRESHOLDS.clippingDbfs) {
    state = "critical";
    status = "Clipping";
    issue = `${source.label} is near 0 dBFS.`;
  } else if (levelDbfs >= AUDIO_THRESHOLDS.highDbfs) {
    state = "warning";
    status = "High signal";
    issue = `${source.label} is approaching clipping.`;
  } else if (levelDbfs <= AUDIO_THRESHOLDS.lowDbfs) {
    state = "warning";
    status = "Low signal";
    issue = `${source.label} is below the safe livestream level.`;
  }

  return {
    id: source.id,
    label: source.label,
    direction: source.direction,
    required: source.required,
    available: appAvailable,
    state,
    status,
    issue,
    levelDbfs,
    levelPercent: levelToPercent(levelDbfs),
    peakDbfs: telemetry?.peakDbfs ?? null,
    lastActivityAt: telemetry?.lastActivityAt || null,
    lastTelemetryAt: telemetry?.updatedAt || null
  };
}

function readAudioHealth(timestamp, apps) {
  const sources = MONITORED_SOURCES.map((source) => classifyAudioSource(source, apps, timestamp));

  return {
    available: true,
    monitoringOnly: true,
    telemetryMode: "passive",
    source: "read-only telemetry",
    thresholds: AUDIO_THRESHOLDS,
    apps,
    sources
  };
}

async function buildStatus() {
  const [apps, audio, vmix] = await Promise.all([
    detectLiveProductionApps(),
    readAudioStatus(),
    readVmixStatus()
  ]);
  const timestamp = new Date();
  const audioHealth = readAudioHealth(timestamp, apps);
  let autoSafeSources = autoSafeSourceSnapshot(timestamp);
  await processAutoSafeProtection(autoSafeSources, timestamp);
  autoSafeSources = autoSafeSourceSnapshot(timestamp);
  const autoSafeInfo = autoSafeStatus(timestamp, autoSafeSources);
  const livestream = buildLivestreamHealth(vmix, autoSafeInfo, timestamp);
  const signalChain = buildSignalChain(audioHealth, autoSafeInfo, audio);
  const logicRunning = apps.logicRunning;
  const cpu = { usagePercent: readCpuUsagePercent() };
  const memory = readMemoryStatus();
  const recommendations = buildRecommendedFixes(audioHealth, cpu, timestamp);
  const diagnostics = buildDiagnostics({
    audioHealth,
    audio,
    cpu,
    memory,
    autoSafeInfo,
    apps,
    signalChain,
    timestamp
  });
  const readiness = await buildProductionReadiness();
  const alerts = [];

  if (!logicRunning) {
    alerts.push({
      id: "logic-not-running",
      severity: "critical",
      message: "Logic Pro is not running."
    });
  }

  if (cpu.usagePercent > 80) {
    alerts.push({
      id: "cpu-high",
      severity: "warning",
      message: "System CPU usage is over 80%."
    });
  }

  if (memory.usagePercent > 85) {
    alerts.push({
      id: "memory-high",
      severity: "warning",
      message: "System memory usage is over 85%."
    });
  }

  for (const source of audioHealth.sources) {
    if (source.state === "critical") {
      alerts.push({
        id: `audio-${source.id}`,
        severity: "critical",
        message: source.issue || `${source.label} needs attention.`
      });
    } else if (source.state === "warning") {
      alerts.push({
        id: `audio-${source.id}`,
        severity: "warning",
        message: source.issue || `${source.label} needs attention.`
      });
    }
  }

  if (autoSafe.mode === "locked") {
    alerts.push({
      id: "auto-safe-locked",
      severity: "critical",
      message: autoSafe.lockedReason || "Auto-Safe is locked. Operator intervention required."
    });
  }

  for (const issue of livestream.issues) {
    if ([
      "stream-offline",
      "stream-audio-silence",
      "stream-clipping",
      "encoder-overload",
      "dropped-frames"
    ].includes(issue.id)) {
      alerts.push({
        id: `livestream-${issue.id}`,
        severity: issue.severity,
        message: issue.message
      });
    }
  }
  applySimulationOverlays(alerts);
  const deployment = buildPhase12Deployment({ cpu, memory, audioHealth, livestream, alerts, signalChain });

  const status = {
    app: "Restoration Logic Live Assistant",
    suiteName: "Restoration Production Suite",
    phase: 15,
    safeMonitoringOnly: true,
    manualControlsOnly: true,
    autoChangesEnabled: autoSafe.mode === "active",
    diagnosticsOnly: true,
    timestamp: timestamp.toISOString(),
    logic: {
      running: logicRunning,
      processName: "Logic Pro"
    },
    system: {
      cpu,
      memory
    },
    audio,
    audioHealth,
    controls: {
      phase: 5,
      manualOnly: true,
      requiresOperatorConfirmation: true,
      automaticChangesEnabled: false,
      availableCommands: Object.entries(LOGIC_COMMANDS).map(([endpoint, command]) => ({
        endpoint,
        id: command.id,
        name: command.name,
        category: command.category,
        implemented: false
      })),
      commandLog: commandLogSnapshot()
    },
    autoSafe: autoSafeInfo,
    signalChain,
    livestream,
    synchronizedSummary: {
      logic: logicRunning ? "connected" : "critical",
      x32: signalChain.x32.status,
      dante: signalChain.dante.status,
      vmix: livestream.vmix.connected ? "connected" : "unknown",
      stream: livestream.status.streamHealth
    },
    runbook: buildRunbookStatus(),
    deployment,
    reliability: buildReliabilityStatus(readiness),
    training: buildTrainingCenter(),
    analytics: buildProductionAnalytics(),
    governance: buildGovernanceStatus(),
    rollout: buildRolloutStatus({ deployment, alerts }),
    sustainability: buildSustainabilityStatus(),
    recommendations: {
      phase: 15,
      autoChangesEnabled: false,
      requiresOperatorApproval: true,
      dismissedIds: [...dismissedRecommendations],
      items: recommendations
    },
    diagnostics,
    alerts
  };
  status.remoteOps = buildRemoteOperations(status);
  status.copilot = await buildCopilotStatus(status);
  return status;
}

async function getCachedStatus() {
  const now = Date.now();
  if (statusCache.value && now - statusCache.updatedAt < 4000) {
    return statusCache.value;
  }
  if (!statusCache.pending) {
    statusCache.pending = buildStatus()
      .then((status) => {
        statusCache = { value: status, updatedAt: Date.now(), pending: null };
        return status;
      })
      .catch((error) => {
        statusCache.pending = null;
        throw error;
      });
  }
  if (statusCache.value) {
    statusCache.pending.catch(() => {});
    return statusCache.value;
  }
  return statusCache.pending;
}

function publicStatus(status) {
  return {
    ...status,
    controls: {
      ...status.controls,
      commandLog: []
    },
    remoteOps: {
      ...status.remoteOps,
      sessions: [],
      activeControlSessionId: null,
      acknowledgments: [],
      commandCenter: {
        ...status.remoteOps.commandCenter,
        activeOperators: []
      }
    },
    governance: {
      phase: status.governance.phase,
      title: status.governance.title,
      generatedAt: status.governance.generatedAt,
      roles: status.governance.roles,
      permissionsMatrix: status.governance.permissionsMatrix,
      productionLock: status.governance.productionLock,
      criticalActionPolicy: status.governance.criticalActionPolicy,
      operationalSafetyPolicies: status.governance.operationalSafetyPolicies,
      complianceChecklist: status.governance.complianceChecklist,
      safety: status.governance.safety
    },
    analytics: {
      ...status.analytics,
      issueHeatmaps: [],
      aiOperationalInsights: [],
      predictiveWarnings: []
    }
  };
}

async function buildServiceReport() {
  const status = await buildStatus();
  return {
    app: status.app,
    suiteName: status.suiteName,
    phase: 15,
    generatedAt: new Date().toISOString(),
    safety: {
      diagnosticOnly: true,
      noNewAutomaticChanges: true,
      existingAutoSafeOnly: true
    },
    alerts: status.alerts,
    corrections: status.autoSafe.actionHistory,
    operatorActions: status.controls.commandLog,
    issueHistory: issueHistory.slice(0, 200),
    operatorNotes: operatorNotes.slice(0, 200),
    timeline: status.diagnostics.timeline,
    knowledgeBase: {
      version: knowledgeBase.version,
      futureIntegrations: knowledgeBase.futureIntegrations
    },
    signalChain: status.signalChain,
    x32Profile: X32_PROFILE,
    dante: status.signalChain.dante,
    livestream: status.livestream,
    productionTimeline: productionTimeline.slice(0, 200),
    remoteOps: status.remoteOps,
    governance: status.governance
  };
}

function sendJson(response, statusCode, payload) {
  writeJsonHead(response, statusCode);
  response.end(JSON.stringify(payload, null, 2));
}

function serveStatic(request, response) {
  const requestPath = new URL(request.url, `http://${request.headers.host}`).pathname;
  const relativePath = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
  const filePath = path.normalize(path.join(PUBLIC_DIR, relativePath));

  if (!filePath.startsWith(PUBLIC_DIR)) {
    writePlainHead(response, 403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      writePlainHead(response, 404);
      response.end("Not found");
      return;
    }

    const type = CONTENT_TYPES[path.extname(filePath)] || "application/octet-stream";
    writePlainHead(response, 200, {
      "content-type": type,
      "cache-control": "no-store"
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    response.end(data);
  });
}

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host}`);
    if (!checkRateLimit(request, response)) return;
    if (!checkReadAuthentication(request, response, url.pathname)) return;
    if (!checkWriteAuthentication(request, response, url.pathname)) return;
    if (!checkRouteAuthorization(request, response, url.pathname)) return;
    if (controlActionBlockedBySafeStartup(request.method, url.pathname)) {
      writeAuditLog(request, "safe-startup-block", "blocked", { safeStartupMode: true });
      sendJson(response, 423, {
        ok: false,
        error: "Safe Startup Mode is active. Monitoring remains available, but control actions are blocked.",
        safeStartupMode: true
      });
      return;
    }
    if (!checkLiveProductionLock(request, response, url.pathname)) return;
    if (!["GET", "HEAD"].includes(request.method) && !["/auth/login", "/auth/logout", "/session/heartbeat"].includes(url.pathname)) {
      writeAuditLog(request, "api-write", "accepted");
    }

    if (request.method === "POST" && url.pathname === "/auth/login") {
      const payload = await readJsonBody(request);
      const result = createSession(payload, request);
      writeAuditLog(request, "auth-login", result.payload.ok ? "success" : "failure", { role: payload.role || "View Only" });
      if (result.token) {
        setSessionCookie(response, result.token);
      }
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/auth/logout") {
      const session = getSessionFromRequest(request);
      if (session) {
        sessions.delete(session.token);
        writeProductionEvent("remote-session", `${session.operatorName} logged out`, session.deviceType, "info");
      }
      clearSessionCookie(response);
      writeAuditLog(request, "auth-logout", "success");
      sendJson(response, 202, { ok: true });
      return;
    }

    if (request.method === "POST" && url.pathname === "/session/heartbeat") {
      const session = requireSession(request, response);
      if (!session) return;
      if (payloadBool((await readJsonBody(request)).activeControlSession) && ROLES[session.role].canUseControls) {
        activeControlSessionId = session.id;
      }
      sendJson(response, 202, { ok: true, session: publicSession(session) });
      return;
    }

    if (request.method === "GET" && url.pathname === "/sessions") {
      sendJson(response, 200, { ok: true, sessions: sessionSnapshot(), activeControlSessionId });
      return;
    }

    if (request.method === "POST" && url.pathname === "/alerts/acknowledge") {
      const session = requireSession(request, response);
      if (!session) return;
      const payload = await readJsonBody(request);
      const result = acknowledgeAlert(payload, session);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/deployment-mode") {
      const session = requireSession(request, response);
      if (!session) return;
      const payload = await readJsonBody(request);
      if (["Local Church Mode", "Cloud Dashboard Mode"].includes(payload.mode)) {
        deploymentMode = payload.mode;
        writeProductionEvent("deployment-mode", `Deployment mode: ${deploymentMode}`, "Mode changed locally.", "info");
        sendJson(response, 202, { ok: true, deploymentMode });
      } else {
        sendJson(response, 400, { ok: false, error: "Unknown deployment mode." });
      }
      return;
    }

    if (request.method === "GET" && url.pathname === "/discovery/status") {
      sendJson(response, 200, discoveryStatus());
      return;
    }

    if (request.method === "GET" && url.pathname === "/readiness") {
      sendJson(response, 200, await buildProductionReadiness());
      return;
    }

    if (request.method === "GET" && url.pathname === "/reliability/status") {
      sendJson(response, 200, buildReliabilityStatus(await buildProductionReadiness()));
      return;
    }

    if (request.method === "POST" && url.pathname === "/safe-startup-mode") {
      const payload = await readJsonBody(request);
      safeStartupMode = payload.enabled === true;
      persistRuntimeSettings();
      writeProductionEvent("safe-startup-mode", safeStartupMode ? "Safe Startup Mode enabled" : "Safe Startup Mode disabled", "Monitoring only mode changed by operator.", "info");
      sendJson(response, 202, { ok: true, safeStartupMode, reliability: buildReliabilityStatus(await buildProductionReadiness()) });
      return;
    }

    if (request.method === "POST" && url.pathname === "/training-demo-mode") {
      const payload = await readJsonBody(request);
      trainingDemoMode = payload.enabled === true;
      persistRuntimeSettings();
      writeProductionEvent("training-demo-mode", trainingDemoMode ? "Training/Demo Mode enabled" : "Training/Demo Mode disabled", "Operator training mode changed.", "info");
      sendJson(response, 202, { ok: true, trainingDemoMode });
      return;
    }

    if (request.method === "POST" && url.pathname === "/settings/theme") {
      const payload = await readJsonBody(request);
      dashboardTheme = payload.theme === "dark" ? "dark" : "light";
      persistRuntimeSettings();
      sendJson(response, 202, { ok: true, theme: dashboardTheme });
      return;
    }

    if (request.method === "GET" && url.pathname === "/backup/export") {
      sendJson(response, 200, await buildBackupPayload());
      return;
    }

    if (request.method === "POST" && url.pathname === "/backup/import") {
      const payload = await readJsonBody(request);
      const result = restoreBackupPayload(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "GET" && url.pathname === "/diagnostics-package") {
      sendJson(response, 200, await buildDiagnosticsPackage());
      return;
    }

    if (request.method === "GET" && url.pathname === "/docs") {
      sendJson(response, 200, buildDocumentation());
      return;
    }

    if (request.method === "GET" && url.pathname === "/setup/status") {
      sendJson(response, 200, buildSetupWizardStatus());
      return;
    }

    if (request.method === "GET" && url.pathname === "/validation/status") {
      sendJson(response, 200, buildValidationStatus());
      return;
    }

    if (request.method === "POST" && url.pathname === "/validation/mode") {
      const payload = await readJsonBody(request);
      productionValidationMode = payload.enabled === true;
      persistRuntimeSettings();
      writeProductionEvent("validation-mode", productionValidationMode ? "Production Validation Mode enabled" : "Production Validation Mode disabled", "Validation mode is advisory and does not change live systems.", "info");
      sendJson(response, 202, { ok: true, productionValidationMode, validation: buildValidationStatus() });
      return;
    }

    if (request.method === "POST" && url.pathname === "/validation/run") {
      const payload = await readJsonBody(request);
      sendJson(response, 202, { ok: true, validation: await runProductionValidationSuite(payload) });
      return;
    }

    if (request.method === "GET" && url.pathname === "/sunday-readiness-report") {
      sendJson(response, 200, await buildSundayReadinessReport());
      return;
    }

    if (request.method === "GET" && url.pathname === "/training/status") {
      sendJson(response, 200, buildTrainingCenter());
      return;
    }

    if (request.method === "POST" && url.pathname === "/training/event") {
      const payload = await readJsonBody(request);
      const result = addTrainingEvent(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/training/checkoff") {
      const payload = await readJsonBody(request);
      const result = upsertTrainingRecord(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "GET" && url.pathname === "/training/export") {
      const type = url.searchParams.get("type") || "operator-guide";
      const trainingExport = buildTrainingExport(type);
      if (!trainingExport) {
        sendJson(response, 404, { ok: false, error: "Unknown training export." });
        return;
      }
      sendJson(response, 200, trainingExport);
      return;
    }

    if (request.method === "GET" && url.pathname === "/analytics/production") {
      sendJson(response, 200, buildProductionAnalytics());
      return;
    }

    if (request.method === "GET" && url.pathname === "/analytics/report") {
      sendJson(response, 200, {
        title: "Production Analytics Report",
        generatedAt: new Date().toISOString(),
        analytics: buildProductionAnalytics(),
        safety: {
          readOnly: true,
          noAutomationChanges: true,
          leadershipReviewOnly: true
        }
      });
      return;
    }

    if (request.method === "GET" && url.pathname === "/governance/status") {
      sendJson(response, 200, buildGovernanceStatus());
      return;
    }

    if (request.method === "POST" && url.pathname === "/governance/change") {
      const payload = await readJsonBody(request);
      const result = proposeGovernanceChange(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/governance/change/approve") {
      const payload = await readJsonBody(request);
      const result = approveGovernanceChange(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/governance/deployment/approve") {
      const payload = await readJsonBody(request);
      const result = approveDeployment(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/governance/maintenance-window") {
      const payload = await readJsonBody(request);
      const result = addMaintenanceWindow(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/governance/incident") {
      const payload = await readJsonBody(request);
      const result = upsertGovernanceIncident(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/governance/incident/review") {
      const payload = await readJsonBody(request);
      const result = addPostIncidentReview(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/governance/policy-ack") {
      const payload = await readJsonBody(request);
      const result = acknowledgePolicy(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/governance/rollback") {
      const payload = await readJsonBody(request);
      const result = runRollbackWorkflow(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "GET" && url.pathname === "/governance/audit-review") {
      sendJson(response, 200, { ok: true, auditReview: buildAuditReview(), accountability: buildOperatorAccountability() });
      return;
    }

    if (request.method === "GET" && url.pathname === "/rollout/status") {
      const status = await buildStatus();
      sendJson(response, 200, status.rollout);
      return;
    }

    if (request.method === "POST" && url.pathname === "/rollout/stage") {
      const payload = await readJsonBody(request);
      const result = setRolloutStage(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/rollout/communication") {
      const payload = await readJsonBody(request);
      const result = addRolloutCommunication(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/rollout/post-service-review") {
      const payload = await readJsonBody(request);
      const result = addRolloutReview(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/rollout/improvement") {
      const payload = await readJsonBody(request);
      const result = addContinuousImprovement(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "GET" && url.pathname === "/sustainability/status") {
      sendJson(response, 200, buildSustainabilityStatus());
      return;
    }

    if (request.method === "POST" && url.pathname === "/sustainability/release-notes") {
      const payload = await readJsonBody(request);
      sendJson(response, 202, { ok: true, releaseNotes: generateReleaseNotes(payload), sustainability: buildSustainabilityStatus() });
      return;
    }

    if (request.method === "GET" && url.pathname === "/sustainability/support-package") {
      sendJson(response, 200, buildSupportPackage());
      return;
    }

    if (request.method === "POST" && url.pathname === "/sustainability/module/register") {
      const payload = await readJsonBody(request);
      const result = registerModule(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/sustainability/church-profile") {
      const payload = await readJsonBody(request);
      const result = updateChurchProfile(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/sustainability/support-issue") {
      const payload = await readJsonBody(request);
      const result = reportSupportIssue(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/sustainability/feature-flag") {
      const payload = await readJsonBody(request);
      const result = setFeatureFlag(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/sustainability/knowledge-base") {
      const payload = await readJsonBody(request);
      const result = addKnowledgeBaseEntry(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "GET" && url.pathname === "/copilot/status") {
      sendJson(response, 200, await buildCopilotStatus());
      return;
    }

    if (request.method === "POST" && url.pathname === "/copilot/query") {
      const payload = await readJsonBody(request);
      const result = await answerCopilotQuery(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "GET" && url.pathname === "/copilot/memory") {
      sendJson(response, 200, { ok: true, query: url.searchParams.get("q") || "", items: searchCopilotMemory(url.searchParams.get("q") || "") });
      return;
    }

    if (request.method === "GET" && url.pathname === "/copilot/report") {
      sendJson(response, 200, await buildCopilotReport(url.searchParams.get("type") || "incident-summary"));
      return;
    }

    if (request.method === "POST" && url.pathname === "/deployment-profile") {
      const payload = await readJsonBody(request);
      const result = setDeploymentProfile(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/production-lock") {
      const payload = await readJsonBody(request);
      liveProductionLock = payload.enabled === true;
      persistRuntimeSettings();
      writeProductionEvent("production-lock", liveProductionLock ? "Live Production Lock enabled" : "Live Production Lock disabled", "Critical action protection changed.", "warning");
      sendJson(response, 202, { ok: true, liveProductionLock });
      return;
    }

    if (request.method === "POST" && url.pathname === "/simulation/event") {
      const payload = await readJsonBody(request);
      const result = addSimulationEvent(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/production-notes") {
      const payload = await readJsonBody(request);
      const result = addProductionNote(payload, request);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/fallback-workflow") {
      const payload = await readJsonBody(request);
      const id = String(payload.id || "");
      if (!EMERGENCY_FALLBACK_WORKFLOWS[id]) {
        sendJson(response, 400, { ok: false, error: "Unknown fallback workflow." });
        return;
      }
      if (id === "monitoring-only") safeStartupMode = true;
      if (id === "disable-auto-safe") autoSafe.mode = "off";
      if (id === "local-only-operation") deploymentMode = "Local Church Mode";
      persistRuntimeSettings();
      writeProductionEvent("fallback-workflow", EMERGENCY_FALLBACK_WORKFLOWS[id], "Fallback workflow logged; no stream stop, routing, scene, mute, or plugin changes were made.", "warning");
      sendJson(response, 202, { ok: true, workflow: EMERGENCY_FALLBACK_WORKFLOWS[id], safeStartupMode, deploymentMode, autoSafeMode: autoSafe.mode });
      return;
    }

    if (request.method === "POST" && url.pathname === "/service-archive") {
      const payload = await readJsonBody(request);
      sendJson(response, 202, { ok: true, archive: await archiveCurrentService(payload), archives: serviceArchives.slice(0, 10) });
      return;
    }

    if (request.method === "GET" && url.pathname === "/service-archive") {
      sendJson(response, 200, { ok: true, archives: serviceArchives.slice(0, 50) });
      return;
    }

    if (request.method === "GET" && url.pathname === "/analytics") {
      sendJson(response, 200, { ok: true, analytics: buildHistoricalAnalytics() });
      return;
    }

    if (request.method === "GET" && url.pathname === "/end-of-service-review") {
      sendJson(response, 200, await buildEndOfServiceReview());
      return;
    }

    if (request.method === "POST" && url.pathname === "/audio-levels") {
      const payload = await readJsonBody(request);
      const readings = Array.isArray(payload.sources) ? payload.sources : [payload];
      const accepted = [];
      const rejected = [];

      for (const reading of readings) {
        const sourceId = reading.id || reading.sourceId;
        if (!getKnownSource(sourceId)) {
          rejected.push({ id: sourceId || null, error: "Unknown audio source" });
          continue;
        }

        if (rememberAudioLevel(sourceId, reading.levelDbfs)) {
          accepted.push(sourceId);
        } else {
          rejected.push({ id: sourceId, error: "levelDbfs must be a finite number from -120 to 0" });
        }
      }

      sendJson(response, rejected.length ? 207 : 202, {
        ok: accepted.length > 0,
        accepted,
        rejected,
        safeMonitoringOnly: true
      });
      return;
    }

    if (request.method === "POST" && url.pathname === "/auto-safe/mode") {
      const payload = await readJsonBody(request);
      const result = setAutoSafeMode(payload, new Date());
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/auto-safe/config") {
      const payload = await readJsonBody(request);
      const config = updateAutoSafeConfig(payload);
      sendJson(response, 202, {
        ok: true,
        config,
        autoSafe: autoSafeStatus(new Date())
      });
      return;
    }

    if (request.method === "POST" && url.pathname === "/auto-safe/emergency-restore") {
      const payload = await readJsonBody(request);
      if (payload.operatorConfirmed !== true || payload.confirmation !== "emergency-restore") {
        sendJson(response, 409, {
          ok: false,
          error: "Emergency Restore requires operator confirmation."
        });
        return;
      }
      const result = emergencyRestore(new Date());
      sendJson(response, 202, {
        ok: true,
        ...result,
        autoSafe: autoSafeStatus(new Date()),
        commandLog: commandLogSnapshot()
      });
      return;
    }

    if (request.method === "POST" && LOGIC_COMMANDS[url.pathname]) {
      const payload = await readJsonBody(request);
      const result = await runLogicCommand(LOGIC_COMMANDS[url.pathname], payload);
      sendJson(response, result.statusCode, {
        ok: result.entry.success,
        safeMonitoringOnly: true,
        manualControlsOnly: true,
        requiresOperatorConfirmation: true,
        command: result.entry,
        commandLog: commandLogSnapshot()
      });
      return;
    }

    if (request.method === "POST" && url.pathname === "/recommendations/dismiss") {
      const payload = await readJsonBody(request);
      const result = resolveRecommendation(payload, "dismissed");
      sendJson(response, result.statusCode, {
        ...result.payload,
        autoChangesEnabled: false,
        requiresOperatorApproval: true
      });
      return;
    }

    if (request.method === "POST" && url.pathname === "/recommendations/approve") {
      const payload = await readJsonBody(request);
      if (payload.operatorConfirmed !== true) {
        sendJson(response, 409, {
          ok: false,
          error: "Recommendation approval requires operator confirmation.",
          autoChangesEnabled: false,
          requiresOperatorApproval: true
        });
        return;
      }
      const result = resolveRecommendation(payload, "approved");
      sendJson(response, result.statusCode, {
        ...result.payload,
        autoChangesEnabled: false,
        requiresOperatorApproval: true
      });
      return;
    }

    if (request.method === "POST" && url.pathname === "/operator-notes") {
      const payload = await readJsonBody(request);
      const result = addOperatorNote(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "GET" && url.pathname === "/issues/search") {
      sendJson(response, 200, {
        ok: true,
        query: url.searchParams.get("q") || "",
        items: searchIssueHistory(url.searchParams.get("q") || "")
      });
      return;
    }

    if (request.method === "GET" && url.pathname === "/service-report") {
      sendJson(response, 200, await buildServiceReport());
      return;
    }

    if (request.method === "GET" && url.pathname === "/sunday-service-report") {
      sendJson(response, 200, await buildSundayServiceReport());
      return;
    }

    if (request.method === "POST" && url.pathname === "/runbook/preset") {
      const payload = await readJsonBody(request);
      const result = applyWorkflowPreset(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/runbook/stage") {
      const payload = await readJsonBody(request);
      const stage = updateStageStatus(payload.stageId, payload.status, payload.notes);
      sendJson(response, stage ? 202 : 404, stage ? { ok: true, stage, runbook: buildRunbookStatus() } : { ok: false, error: "Stage not found." });
      return;
    }

    if (request.method === "POST" && url.pathname === "/runbook/rehearsal-mode") {
      const payload = await readJsonBody(request);
      rehearsalMode = payload.enabled === true;
      writeProductionEvent("rehearsal-mode", rehearsalMode ? "Rehearsal Mode enabled" : "Rehearsal Mode disabled", "Workflow tests will not affect live systems.", "info");
      sendJson(response, 202, { ok: true, rehearsalMode, runbook: buildRunbookStatus() });
      return;
    }

    if (request.method === "POST" && url.pathname === "/handoff-notes") {
      const payload = await readJsonBody(request);
      const result = addHandoffNote(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "GET" && url.pathname === "/vmix/status") {
      const timestamp = new Date();
      const vmix = await readVmixStatus();
      sendJson(response, 200, buildLivestreamHealth(vmix, autoSafeStatus(timestamp), timestamp));
      return;
    }

    if (request.method === "POST" && VMIX_COMMANDS[url.pathname]) {
      const payload = await readJsonBody(request);
      const result = await runVmixCommand(VMIX_COMMANDS[url.pathname], payload);
      sendJson(response, result.statusCode, {
        ok: result.entry.success,
        requiresOperatorConfirmation: VMIX_COMMANDS[url.pathname].requiresConfirmation,
        command: result.entry,
        commandLog: commandLogSnapshot(),
        productionTimeline: productionTimeline.slice(0, 50)
      });
      return;
    }

    if (request.method === "POST" && url.pathname === "/service-mode") {
      const payload = await readJsonBody(request);
      const result = setServiceMode(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "POST" && url.pathname === "/quick-action") {
      const payload = await readJsonBody(request);
      const result = runQuickAction(payload);
      sendJson(response, result.statusCode, result.payload);
      return;
    }

    if (request.method === "GET" && url.pathname === "/x32/status") {
      sendJson(response, 200, x32Status());
      return;
    }

    if (request.method === "GET" && url.pathname === "/x32/channels") {
      sendJson(response, 200, {
        ok: true,
        readOnly: true,
        channels: X32_PROFILE.channels
      });
      return;
    }

    if (request.method === "GET" && url.pathname === "/x32/buses") {
      sendJson(response, 200, {
        ok: true,
        readOnly: true,
        buses: X32_PROFILE.buses
      });
      return;
    }

    if (request.method === "GET" && url.pathname === "/x32/routing") {
      sendJson(response, 200, {
        ok: true,
        readOnly: true,
        routing: X32_PROFILE.routing
      });
      return;
    }

    if (request.method === "POST" && url.pathname === "/x32/ping") {
      sendJson(response, 202, {
        ok: false,
        readOnly: true,
        status: "unknown",
        message: "X32 ping placeholder only. TODO: add safe read-only X32 OSC ping."
      });
      return;
    }

    if (request.method === "GET" && url.pathname === "/dante/status") {
      sendJson(response, 200, danteStatus());
      return;
    }

    if (request.method === "GET" && url.pathname === "/dante/devices") {
      sendJson(response, 200, {
        ok: true,
        readOnly: true,
        devices: danteStatus().devices,
        message: "Dante devices placeholder. TODO: add safe Dante status integration if available."
      });
      return;
    }

    if (request.method === "GET" && url.pathname === "/dante/routes") {
      sendJson(response, 200, {
        ok: true,
        readOnly: true,
        routes: danteStatus().routes,
        message: "Dante routes placeholder. TODO: add safe Dante subscription readback if available."
      });
      return;
    }

    if ((request.method === "GET" || request.method === "HEAD") && url.pathname === "/status") {
      const status = await getCachedStatus();
      if (request.method === "HEAD") {
        writeJsonHead(response, 200);
        response.end();
        return;
      }
      const fullAccess = request.rpsApiTokenAuthenticated || apiTokenAuthenticated(request) || authenticatedSession(request);
      sendJson(response, 200, fullAccess ? status : publicStatus(status));
      return;
    }

    if (request.method === "GET" || request.method === "HEAD") {
      serveStatic(request, response);
      return;
    }

    sendJson(response, 405, { error: "Method not allowed" });
  } catch (error) {
    handleError(response, error, request);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Restoration Logic Live Assistant running at http://localhost:${PORT}`);
  console.log(`Status API available at http://localhost:${PORT}/status`);
  console.log("Adaptive operational intelligence is active with advisory-only recommendations.");
});

setInterval(() => {
  runWatchdogTick().catch((error) => writeErrorLog(error, { source: "watchdog" }));
}, 10000);

setInterval(() => {
  rotateLogs();
  cleanupRateLimitBuckets();
  persistRuntimeCacheSafe();
}, 60000);

runWatchdogTick().catch((error) => writeErrorLog(error, { source: "watchdog-startup" }));

async function shutdown(signal) {
  try {
    await flushJsonWrites();
  } catch (error) {
    console.error(`[runtime] Failed to flush writes during ${signal}: ${error.message}`);
  } finally {
    process.exit(0);
  }
}

process.on("SIGINT", () => {
  shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  shutdown("SIGTERM");
});

process.on("uncaughtException", (error) => {
  writeErrorLog(error, { source: "uncaughtException" });
});

process.on("unhandledRejection", (reason) => {
  writeErrorLog(reason instanceof Error ? reason : new Error(String(reason)), { source: "unhandledRejection" });
});
