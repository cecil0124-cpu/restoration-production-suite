const els = {
  serviceState: document.getElementById("serviceState"),
  workspaceNav: document.getElementById("workspaceNav"),
  workspaceTitle: document.getElementById("workspaceTitle"),
  mobileWorkspaceSelect: document.getElementById("mobileWorkspaceSelect"),
  liveOpsSummary: document.getElementById("liveOpsSummary"),
  opsClock: document.getElementById("opsClock"),
  serviceTimer: document.getElementById("serviceTimer"),
  opsLogic: document.getElementById("opsLogic"),
  opsStream: document.getElementById("opsStream"),
  opsAlerts: document.getElementById("opsAlerts"),
  liveModeToggle: document.getElementById("liveModeToggle"),
  liveAlertGroups: document.getElementById("liveAlertGroups"),
  liveCriticalAlerts: document.getElementById("liveCriticalAlerts"),
  liveAudioStream: document.getElementById("liveAudioStream"),
  liveOperatorsStage: document.getElementById("liveOperatorsStage"),
  attentionNow: document.getElementById("attentionNow"),
  criticalPathMonitoring: document.getElementById("criticalPathMonitoring"),
  adaptiveContext: document.getElementById("adaptiveContext"),
  topologyMap: document.getElementById("topologyMap"),
  topologyRoutes: document.getElementById("topologyRoutes"),
  topologyDiagnostics: document.getElementById("topologyDiagnostics"),
  topologyFuture: document.getElementById("topologyFuture"),
  historicalMetrics: document.getElementById("historicalMetrics"),
  analyticsReliability: document.getElementById("analyticsReliability"),
  aiOperationalInsights: document.getElementById("aiOperationalInsights"),
  predictiveWarnings: document.getElementById("predictiveWarnings"),
  maintenanceRecommendations: document.getElementById("maintenanceRecommendations"),
  equipmentLifecycle: document.getElementById("equipmentLifecycle"),
  adminInsights: document.getElementById("adminInsights"),
  issueHeatmaps: document.getElementById("issueHeatmaps"),
  exportAnalyticsReport: document.getElementById("exportAnalyticsReport"),
  governanceRoles: document.getElementById("governanceRoles"),
  permissionsMatrix: document.getElementById("permissionsMatrix"),
  changeTitle: document.getElementById("changeTitle"),
  changeDescription: document.getElementById("changeDescription"),
  proposeChange: document.getElementById("proposeChange"),
  changeWorkflow: document.getElementById("changeWorkflow"),
  approveLatestChange: document.getElementById("approveLatestChange"),
  approveProductionDeployment: document.getElementById("approveProductionDeployment"),
  deploymentApprovalHistory: document.getElementById("deploymentApprovalHistory"),
  maintenanceTitle: document.getElementById("maintenanceTitle"),
  scheduleMaintenance: document.getElementById("scheduleMaintenance"),
  maintenanceWindows: document.getElementById("maintenanceWindows"),
  governanceProductionLock: document.getElementById("governanceProductionLock"),
  criticalActionPolicy: document.getElementById("criticalActionPolicy"),
  rollbackWorkflow: document.getElementById("rollbackWorkflow"),
  runRollback: document.getElementById("runRollback"),
  rollbackHistory: document.getElementById("rollbackHistory"),
  incidentTitle: document.getElementById("incidentTitle"),
  incidentAssignee: document.getElementById("incidentAssignee"),
  openIncident: document.getElementById("openIncident"),
  incidentList: document.getElementById("incidentList"),
  reviewLatestIncident: document.getElementById("reviewLatestIncident"),
  postIncidentReviews: document.getElementById("postIncidentReviews"),
  operationalPolicies: document.getElementById("operationalPolicies"),
  policyOperatorName: document.getElementById("policyOperatorName"),
  acknowledgePolicy: document.getElementById("acknowledgePolicy"),
  policyAcknowledgments: document.getElementById("policyAcknowledgments"),
  auditReview: document.getElementById("auditReview"),
  operatorAccountability: document.getElementById("operatorAccountability"),
  complianceChecklist: document.getElementById("complianceChecklist"),
  multiCampusGovernance: document.getElementById("multiCampusGovernance"),
  rolloutStage: document.getElementById("rolloutStage"),
  applyRolloutStage: document.getElementById("applyRolloutStage"),
  rolloutStageDetail: document.getElementById("rolloutStageDetail"),
  rolloutCriteria: document.getElementById("rolloutCriteria"),
  rolloutRollback: document.getElementById("rolloutRollback"),
  rolloutReadiness: document.getElementById("rolloutReadiness"),
  rolloutFeatureEnablement: document.getElementById("rolloutFeatureEnablement"),
  volunteerRollout: document.getElementById("volunteerRollout"),
  operatorConfidence: document.getElementById("operatorConfidence"),
  rolloutRisk: document.getElementById("rolloutRisk"),
  adoptionMetrics: document.getElementById("adoptionMetrics"),
  goNoGoDecision: document.getElementById("goNoGoDecision"),
  goNoGoChecks: document.getElementById("goNoGoChecks"),
  rolloutDeploymentNotes: document.getElementById("rolloutDeploymentNotes"),
  rolloutKnownIssues: document.getElementById("rolloutKnownIssues"),
  rolloutRollbackInstructions: document.getElementById("rolloutRollbackInstructions"),
  sendRolloutCommunication: document.getElementById("sendRolloutCommunication"),
  rolloutCommunications: document.getElementById("rolloutCommunications"),
  rolloutReviewWorked: document.getElementById("rolloutReviewWorked"),
  rolloutReviewFailed: document.getElementById("rolloutReviewFailed"),
  saveRolloutReview: document.getElementById("saveRolloutReview"),
  rolloutReviews: document.getElementById("rolloutReviews"),
  improvementTitle: document.getElementById("improvementTitle"),
  improvementOwner: document.getElementById("improvementOwner"),
  addImprovement: document.getElementById("addImprovement"),
  improvementItems: document.getElementById("improvementItems"),
  futureChurchTemplates: document.getElementById("futureChurchTemplates"),
  platformIdentity: document.getElementById("platformIdentity"),
  semverWorkflow: document.getElementById("semverWorkflow"),
  releaseNotesHistory: document.getElementById("releaseNotesHistory"),
  generateReleaseNotes: document.getElementById("generateReleaseNotes"),
  updateManagement: document.getElementById("updateManagement"),
  moduleRegistry: document.getElementById("moduleRegistry"),
  registerModuleName: document.getElementById("registerModuleName"),
  registerModule: document.getElementById("registerModule"),
  churchProfile: document.getElementById("churchProfile"),
  churchProfileName: document.getElementById("churchProfileName"),
  saveChurchProfile: document.getElementById("saveChurchProfile"),
  deploymentTemplates: document.getElementById("deploymentTemplates"),
  supportTools: document.getElementById("supportTools"),
  supportIssueTitle: document.getElementById("supportIssueTitle"),
  reportSupportIssue: document.getElementById("reportSupportIssue"),
  knowledgeBaseManagement: document.getElementById("knowledgeBaseManagement"),
  kbEntryTitle: document.getElementById("kbEntryTitle"),
  addKbEntry: document.getElementById("addKbEntry"),
  roadmapManagement: document.getElementById("roadmapManagement"),
  featureFlags: document.getElementById("featureFlags"),
  cloudSyncArchitecture: document.getElementById("cloudSyncArchitecture"),
  licensingPlaceholders: document.getElementById("licensingPlaceholders"),
  apiPortal: document.getElementById("apiPortal"),
  contributorStandards: document.getElementById("contributorStandards"),
  certificationFramework: document.getElementById("certificationFramework"),
  mobileArchitecture: document.getElementById("mobileArchitecture"),
  maintenancePlanning: document.getElementById("maintenancePlanning"),
  copilotRole: document.getElementById("copilotRole"),
  copilotQuery: document.getElementById("copilotQuery"),
  askCopilot: document.getElementById("askCopilot"),
  copilotPrompts: document.getElementById("copilotPrompts"),
  copilotAnswer: document.getElementById("copilotAnswer"),
  copilotRecommendations: document.getElementById("copilotRecommendations"),
  copilotContext: document.getElementById("copilotContext"),
  copilotReports: document.getElementById("copilotReports"),
  copilotMemorySearch: document.getElementById("copilotMemorySearch"),
  copilotMemory: document.getElementById("copilotMemory"),
  copilotHistory: document.getElementById("copilotHistory"),
  copilotVoice: document.getElementById("copilotVoice"),
  trainingRole: document.getElementById("trainingRole"),
  roleGuide: document.getElementById("roleGuide"),
  quickStartGuide: document.getElementById("quickStartGuide"),
  quickStartChecklist: document.getElementById("quickStartChecklist"),
  troubleshootingGuide: document.getElementById("troubleshootingGuide"),
  troubleshootingSteps: document.getElementById("troubleshootingSteps"),
  trainingEvents: document.getElementById("trainingEvents"),
  trainingEventHistory: document.getElementById("trainingEventHistory"),
  volunteerName: document.getElementById("volunteerName"),
  trainingQuizList: document.getElementById("trainingQuizList"),
  trainingNotes: document.getElementById("trainingNotes"),
  saveTrainingCheckoff: document.getElementById("saveTrainingCheckoff"),
  certificationStatus: document.getElementById("certificationStatus"),
  trainingHistory: document.getElementById("trainingHistory"),
  trainingExports: document.getElementById("trainingExports"),
  trainingVideos: document.getElementById("trainingVideos"),
  onboardingWorkflow: document.getElementById("onboardingWorkflow"),
  validationOverall: document.getElementById("validationOverall"),
  validationDetail: document.getElementById("validationDetail"),
  toggleValidationMode: document.getElementById("toggleValidationMode"),
  runValidation: document.getElementById("runValidation"),
  exportSundayReadiness: document.getElementById("exportSundayReadiness"),
  reliabilityScores: document.getElementById("reliabilityScores"),
  validationFailures: document.getElementById("validationFailures"),
  validationResults: document.getElementById("validationResults"),
  productionModeBanner: document.getElementById("productionModeBanner"),
  deploymentProfile: document.getElementById("deploymentProfile"),
  applyDeploymentProfile: document.getElementById("applyDeploymentProfile"),
  toggleProductionLock: document.getElementById("toggleProductionLock"),
  deploymentMeta: document.getElementById("deploymentMeta"),
  confidenceScore: document.getElementById("confidenceScore"),
  confidenceDetail: document.getElementById("confidenceDetail"),
  productionChecklist: document.getElementById("productionChecklist"),
  simulationTools: document.getElementById("simulationTools"),
  simulationEvents: document.getElementById("simulationEvents"),
  fallbackWorkflows: document.getElementById("fallbackWorkflows"),
  productionNote: document.getElementById("productionNote"),
  saveProductionNote: document.getElementById("saveProductionNote"),
  productionNotes: document.getElementById("productionNotes"),
  archiveService: document.getElementById("archiveService"),
  exportReview: document.getElementById("exportReview"),
  serviceArchive: document.getElementById("serviceArchive"),
  historicalAnalytics: document.getElementById("historicalAnalytics"),
  readinessState: document.getElementById("readinessState"),
  readinessDetail: document.getElementById("readinessDetail"),
  readinessChecks: document.getElementById("readinessChecks"),
  watchdogStatus: document.getElementById("watchdogStatus"),
  reliabilityMeta: document.getElementById("reliabilityMeta"),
  stateDiagnostics: document.getElementById("stateDiagnostics"),
  stateEventLog: document.getElementById("stateEventLog"),
  toggleSafeStartup: document.getElementById("toggleSafeStartup"),
  toggleTrainingDemo: document.getElementById("toggleTrainingDemo"),
  toggleTheme: document.getElementById("toggleTheme"),
  exportBackup: document.getElementById("exportBackup"),
  exportDiagnostics: document.getElementById("exportDiagnostics"),
  exportDocs: document.getElementById("exportDocs"),
  operatorName: document.getElementById("operatorName"),
  operatorRole: document.getElementById("operatorRole"),
  deviceType: document.getElementById("deviceType"),
  operatorPin: document.getElementById("operatorPin"),
  loginButton: document.getElementById("loginButton"),
  sessionStatus: document.getElementById("sessionStatus"),
  centralStatus: document.getElementById("centralStatus"),
  connectedDevices: document.getElementById("connectedDevices"),
  pushAlerts: document.getElementById("pushAlerts"),
  emergencyControls: document.getElementById("emergencyControls"),
  deploymentMode: document.getElementById("deploymentMode"),
  discoveryStatus: document.getElementById("discoveryStatus"),
  toggleRehearsal: document.getElementById("toggleRehearsal"),
  exportSundayReport: document.getElementById("exportSundayReport"),
  workflowPresets: document.getElementById("workflowPresets"),
  runbookStages: document.getElementById("runbookStages"),
  recurringIssues: document.getElementById("recurringIssues"),
  handoffHappened: document.getElementById("handoffHappened"),
  handoffFixed: document.getElementById("handoffFixed"),
  handoffAttention: document.getElementById("handoffAttention"),
  saveHandoffNote: document.getElementById("saveHandoffNote"),
  handoffNotes: document.getElementById("handoffNotes"),
  productionCalendar: document.getElementById("productionCalendar"),
  futureModules: document.getElementById("futureModules"),
  alerts: document.getElementById("alerts"),
  logicPanel: document.querySelector(".logic-panel"),
  logicStatus: document.getElementById("logicStatus"),
  logicDetail: document.getElementById("logicDetail"),
  cpuValue: document.getElementById("cpuValue"),
  cpuBar: document.getElementById("cpuBar"),
  memoryValue: document.getElementById("memoryValue"),
  memoryBar: document.getElementById("memoryBar"),
  memoryDetail: document.getElementById("memoryDetail"),
  inputDevices: document.getElementById("inputDevices"),
  outputDevices: document.getElementById("outputDevices"),
  audioSources: document.getElementById("audioSources"),
  autoSafeMode: document.getElementById("autoSafeMode"),
  autoSafeBadge: document.getElementById("autoSafeBadge"),
  autoSafeDetail: document.getElementById("autoSafeDetail"),
  autoSafeToggle: document.getElementById("autoSafeToggle"),
  emergencyRestore: document.getElementById("emergencyRestore"),
  clippingThreshold: document.getElementById("clippingThreshold"),
  autoSafeCooldown: document.getElementById("autoSafeCooldown"),
  cooldownSeconds: document.getElementById("cooldownSeconds"),
  maxAdjustments: document.getElementById("maxAdjustments"),
  saveAutoSafeConfig: document.getElementById("saveAutoSafeConfig"),
  autoSafeSources: document.getElementById("autoSafeSources"),
  autoActionHistory: document.getElementById("autoActionHistory"),
  x32Profile: document.getElementById("x32Profile"),
  signalChainChecks: document.getElementById("signalChainChecks"),
  syncSummary: document.getElementById("syncSummary"),
  liveIndicator: document.getElementById("liveIndicator"),
  recordingIndicator: document.getElementById("recordingIndicator"),
  streamHealthIndicator: document.getElementById("streamHealthIndicator"),
  streamAudioIndicator: document.getElementById("streamAudioIndicator"),
  networkHealthIndicator: document.getElementById("networkHealthIndicator"),
  vmixStatus: document.getElementById("vmixStatus"),
  streamDiagnostics: document.getElementById("streamDiagnostics"),
  serviceMode: document.getElementById("serviceMode"),
  quickActions: document.getElementById("quickActions"),
  criticalAlerts: document.getElementById("criticalAlerts"),
  productionTimeline: document.getElementById("productionTimeline"),
  commandLog: document.getElementById("commandLog"),
  controlFeedback: document.getElementById("controlFeedback"),
  recommendations: document.getElementById("recommendations"),
  diagnosticIssues: document.getElementById("diagnosticIssues"),
  aiSuggestions: document.getElementById("aiSuggestions"),
  operatorNote: document.getElementById("operatorNote"),
  saveOperatorNote: document.getElementById("saveOperatorNote"),
  issueSearch: document.getElementById("issueSearch"),
  issueHistory: document.getElementById("issueHistory"),
  incidentTimeline: document.getElementById("incidentTimeline"),
  exportServiceReport: document.getElementById("exportServiceReport"),
  sampleRate: document.getElementById("sampleRate"),
  bufferSize: document.getElementById("bufferSize"),
  updatedAt: document.getElementById("updatedAt")
};

let currentSession = null;
let latestTraining = null;
let latestStatus = null;
let activeWorkspace = "command-center";
let liveModeEnabled = localStorage.getItem("rpsLiveMode") === "true";
let serviceTimerStartedAt = Number(localStorage.getItem("rpsServiceTimerStartedAt") || Date.now());
localStorage.setItem("rpsServiceTimerStartedAt", String(serviceTimerStartedAt));

const WORKSPACES = [
  { id: "command-center", label: "Command Center", roles: ["Admin", "FOH Audio", "Stream Director", "Media Team", "Volunteer", "Read Only", "View Only"] },
  { id: "topology", label: "Topology View", roles: ["Admin", "FOH Audio", "Stream Director", "Media Team", "Volunteer", "Read Only", "View Only"] },
  { id: "audio", label: "Audio", roles: ["Admin", "FOH Audio", "Audio Engineer"] },
  { id: "stream", label: "Stream", roles: ["Admin", "Stream Director", "Stream Operator", "Media Team"] },
  { id: "logic", label: "Logic/MainStage", roles: ["Admin", "FOH Audio", "Audio Engineer"] },
  { id: "signal-chain", label: "X32/Dante", roles: ["Admin", "FOH Audio", "Audio Engineer", "Stream Director"] },
  { id: "alerts", label: "Alerts", roles: ["Admin", "FOH Audio", "Stream Director", "Media Team", "Volunteer", "Read Only", "View Only"] },
  { id: "analytics", label: "Analytics", roles: ["Admin", "Stream Director", "FOH Audio"] },
  { id: "training", label: "Training", roles: ["Admin", "Media Team", "Volunteer", "Volunteer Viewer"] },
  { id: "runbooks", label: "Runbooks", roles: ["Admin", "FOH Audio", "Stream Director", "Media Team", "Volunteer"] },
  { id: "reports", label: "Reports", roles: ["Admin", "FOH Audio", "Stream Director", "Media Team"] },
  { id: "administration", label: "Administration", roles: ["Admin"] },
  { id: "settings", label: "Settings", roles: ["Admin"] }
];

const SECTION_WORKSPACES = {
  "command-center-section": "command-center",
  "topology-section": "topology",
  "analytics-section": "analytics",
  "copilot-section": "reports",
  "training-section": "training",
  "validation-section": "administration",
  "governance-section": "administration",
  "rollout-section": "administration",
  "sustainability-section": "administration",
  "deployment-section": "settings",
  "reliability-section": "settings",
  "remote-ops-section": "settings",
  "runbook-section": "runbooks",
  "status-grid": "settings",
  "audio-health-section": "audio",
  "audio-section": "signal-chain",
  "auto-safe-section": "audio",
  "signal-chain-section": "signal-chain",
  "livestream-section": "stream",
  "controls-section": "logic",
  "recommendations-section": "alerts",
  "diagnostics-section": "alerts"
};

function workspaceFromHash() {
  const value = window.location.hash.replace(/^#\/?/, "");
  return WORKSPACES.some((workspace) => workspace.id === value) ? value : "command-center";
}

function currentRole() {
  return els.operatorRole?.value || "Admin";
}

function workspaceAllowed(workspace, role = currentRole()) {
  return workspace.roles.includes(role) || role === "Admin";
}

function initializeWorkspaces() {
  for (const [className, workspace] of Object.entries(SECTION_WORKSPACES)) {
    document.querySelectorAll(`.${className}`).forEach((section) => {
      section.dataset.workspace = workspace;
    });
  }
  activeWorkspace = workspaceFromHash();
  renderWorkspaceNavigation();
  applyWorkspaceVisibility();
}

function renderWorkspaceNavigation() {
  const role = currentRole();
  const visible = WORKSPACES.filter((workspace) => workspaceAllowed(workspace, role));
  if (!visible.some((workspace) => workspace.id === activeWorkspace)) {
    activeWorkspace = "command-center";
    window.history.replaceState(null, "", "#/command-center");
  }
  els.workspaceNav.innerHTML = visible.map((workspace) => `
    <button type="button" data-workspace-target="${escapeHtml(workspace.id)}" class="${workspace.id === activeWorkspace ? "active" : ""}">
      ${escapeHtml(workspace.label)}
    </button>
  `).join("");
  els.mobileWorkspaceSelect.innerHTML = visible.map((workspace) => `<option value="${escapeHtml(workspace.id)}">${escapeHtml(workspace.label)}</option>`).join("");
  els.mobileWorkspaceSelect.value = activeWorkspace;
  els.workspaceTitle.textContent = WORKSPACES.find((workspace) => workspace.id === activeWorkspace)?.label || "Command Center";
}

function setWorkspace(workspaceId) {
  if (!WORKSPACES.some((workspace) => workspace.id === workspaceId)) return;
  activeWorkspace = workspaceId;
  window.location.hash = `/${workspaceId}`;
  renderWorkspaceNavigation();
  applyWorkspaceVisibility();
  realTimeState.setWorkspaceSubscription(workspaceId);
  if (latestStatus) renderActiveWorkspace(latestStatus);
}

function applyWorkspaceVisibility() {
  document.querySelectorAll("[data-workspace]").forEach((section) => {
    section.classList.toggle("workspace-hidden", section.dataset.workspace !== activeWorkspace);
  });
  document.body.dataset.workspace = activeWorkspace;
}

function debounce(fn, waitMs) {
  let timeout = null;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), waitMs);
  };
}

class EventBus {
  constructor() {
    this.listeners = new Map();
    this.eventLog = [];
    this.eventCount = 0;
    this.startedAt = Date.now();
  }

  subscribe(eventName, listener, owner = "global") {
    const entry = { listener, owner, createdAt: Date.now(), lastCalledAt: null, calls: 0 };
    const listeners = this.listeners.get(eventName) || new Set();
    listeners.add(entry);
    this.listeners.set(eventName, listeners);
    return () => listeners.delete(entry);
  }

  publish(eventName, payload) {
    this.eventCount += 1;
    this.eventLog.unshift({ eventName, timestamp: new Date().toISOString() });
    if (this.eventLog.length > 80) this.eventLog.length = 80;
    for (const entry of this.listeners.get(eventName) || []) {
      entry.lastCalledAt = Date.now();
      entry.calls += 1;
      entry.listener(payload);
    }
  }

  diagnostics() {
    const activeSubscriptions = [...this.listeners.entries()].map(([eventName, listeners]) => ({
      eventName,
      count: listeners.size,
      owners: [...listeners].map((entry) => entry.owner)
    }));
    const staleListeners = [...this.listeners.entries()].flatMap(([eventName, listeners]) => [...listeners]
      .filter((entry) => entry.lastCalledAt && Date.now() - entry.lastCalledAt > 30000)
      .map((entry) => ({ eventName, owner: entry.owner, ageSeconds: Math.round((Date.now() - entry.lastCalledAt) / 1000) })));
    return {
      activeSubscriptions,
      staleListeners,
      eventCount: this.eventCount,
      eventThroughputPerMinute: Math.round((this.eventCount / Math.max(1, Date.now() - this.startedAt)) * 60000),
      recentEvents: this.eventLog.slice(0, 12)
    };
  }
}

function readStoredJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") ?? fallback;
  } catch {
    localStorage.removeItem(key);
    return fallback;
  }
}

function stateFingerprint(value, depth = 0) {
  if (Array.isArray(value)) {
    return `${value.length}:${value.slice(0, 20).map((item) => stateFingerprint(item, depth + 1)).join("|")}`;
  }
  if (value && typeof value === "object") {
    if (depth > 2) {
      return String(value.id || value.status || value.timestamp || "");
    }
    return Object.keys(value).sort().map((key) => `${key}:${stateFingerprint(value[key], depth + 1)}`).join("|");
  }
  return String(value ?? "");
}

class RealTimeStateManager {
  constructor() {
    this.bus = new EventBus();
    this.state = readStoredJson("rpsCriticalState", null);
    this.lastUpdatedAt = this.state?.receivedAt || null;
    this.lastPollAt = null;
    this.pollTimer = null;
    this.inFlight = false;
    this.status = "starting";
    this.transport = "single-polling-fallback";
    this.websocket = {
      status: "not-configured",
      reconnectAttempts: 0,
      detail: "Backend WebSocket endpoint is not enabled; one centralized polling transport is active."
    };
    this.workspaceSubscriptions = new Set(["command-center"]);
    this.changeLog = [];
  }

  start() {
    this.status = "running";
    this.pollNow();
  }

  setWorkspaceSubscription(workspace) {
    this.workspaceSubscriptions = new Set(["command-center", workspace]);
    this.logChange("subscriptions", `Active workspace: ${workspace}`);
    this.bus.publish("state:diagnostics", this.diagnostics());
  }

  scheduleNext() {
    clearTimeout(this.pollTimer);
    const interval = document.hidden ? 10000 : 5000;
    this.pollTimer = setTimeout(() => this.pollNow(), interval);
  }

  requestRefresh() {
    if (this.inFlight) return;
    this.pollNow();
  }

  async pollNow() {
    if (this.inFlight) return;
    this.inFlight = true;
    this.lastPollAt = new Date().toISOString();
    try {
      const response = await fetch("/status", { cache: "no-store" });
      if (!response.ok) throw new Error(`Status request failed with ${response.status}`);
      const status = await response.json();
      this.applyState(status);
    } catch (error) {
      this.status = "offline";
      this.bus.publish("state:error", error);
    } finally {
      this.inFlight = false;
      this.scheduleNext();
    }
  }

  applyState(status) {
    const previous = this.state;
    this.state = {
      raw: status,
      receivedAt: new Date().toISOString(),
      alerts: status.alerts || [],
      streamHealth: status.livestream?.status,
      logic: status.logic,
      x32: status.signalChain?.x32,
      dante: status.signalChain?.dante,
      vmix: status.livestream?.vmix,
      serviceStage: status.runbook?.activeStageId,
      operatorActivity: status.remoteOps?.sessions || [],
      activeIncidents: status.governance?.incidents || [],
      systemHealth: status.system
    };
    this.lastUpdatedAt = this.state.receivedAt;
    this.status = "connected";
    this.persistCriticalState();
    this.publishChangedSlices(previous, this.state);
    this.bus.publish("status", status);
    this.bus.publish("state:diagnostics", this.diagnostics());
  }

  publishChangedSlices(previous, current) {
    for (const key of ["alerts", "streamHealth", "logic", "x32", "dante", "vmix", "serviceStage", "operatorActivity", "activeIncidents", "systemHealth"]) {
      if (stateFingerprint(previous?.[key]) !== stateFingerprint(current[key])) {
        this.logChange(key, "State slice updated.");
        this.bus.publish(`state:${key}`, current[key]);
      }
    }
  }

  persistCriticalState() {
    localStorage.setItem("rpsCriticalState", JSON.stringify({
      receivedAt: this.state.receivedAt,
      alerts: this.state.alerts,
      streamHealth: this.state.streamHealth,
      logic: this.state.logic,
      serviceStage: this.state.serviceStage,
      systemHealth: this.state.systemHealth
    }));
  }

  logChange(slice, detail) {
    this.changeLog.unshift({ slice, detail, timestamp: new Date().toISOString() });
    if (this.changeLog.length > 100) this.changeLog.length = 100;
  }

  staleState() {
    return !this.lastUpdatedAt || Date.now() - Date.parse(this.lastUpdatedAt) > 15000;
  }

  diagnostics() {
    return {
      status: this.status,
      transport: this.transport,
      websocket: this.websocket,
      lastUpdatedAt: this.lastUpdatedAt,
      lastPollAt: this.lastPollAt,
      stale: this.staleState(),
      activeWorkspace,
      activeSubscriptions: [...this.workspaceSubscriptions],
      cacheAvailable: Boolean(this.state),
      changeLog: this.changeLog.slice(0, 10),
      ...this.bus.diagnostics()
    };
  }
}

const realTimeState = new RealTimeStateManager();
const debouncedRenderStatus = debounce((status) => renderStatus(status), 150);
realTimeState.bus.subscribe("status", debouncedRenderStatus, "dashboard-renderer");
realTimeState.bus.subscribe("state:error", (error) => {
  els.serviceState.textContent = "Offline";
  els.serviceState.className = "service-state alert";
  els.alerts.innerHTML = `<div class="alert critical">${escapeHtml(error.message)}</div>`;
  renderStateDiagnostics(realTimeState.diagnostics());
}, "dashboard-errors");
realTimeState.bus.subscribe("state:diagnostics", renderStateDiagnostics, "developer-diagnostics");

async function refreshStatus() {
  realTimeState.requestRefresh();
}

function renderStatus(status) {
  latestStatus = status;
  const hasAlerts = status.alerts.length > 0;
  els.serviceState.textContent = hasAlerts ? "Alerts" : "Healthy";
  els.serviceState.className = `service-state ${hasAlerts ? "alert" : "ok"}`;
  renderOpsStatusBar(status);

  els.logicPanel.classList.toggle("running", status.logic.running);
  els.logicPanel.classList.toggle("stopped", !status.logic.running);
  els.logicStatus.textContent = status.logic.running ? "Running" : "Not running";
  els.logicDetail.textContent = `${status.logic.processName} process monitor`;

  setMeter(els.cpuValue, els.cpuBar, status.system.cpu.usagePercent, 80);
  setMeter(els.memoryValue, els.memoryBar, status.system.memory.usagePercent, 85);
  els.memoryDetail.textContent = `${formatBytes(status.system.memory.usedBytes)} of ${formatBytes(status.system.memory.totalBytes)} used`;

  renderNavigationRoles(status.remoteOps);
  applyAdaptiveDashboardBehavior(status);
  renderCommandCenter(status);
  renderActiveWorkspace(status);

  els.sampleRate.textContent = status.audio.sampleRateHz
    ? `${Number(status.audio.sampleRateHz).toLocaleString()} Hz`
    : "Unavailable";
  els.bufferSize.textContent = status.audio.bufferSizeFrames
    ? `${status.audio.bufferSizeFrames} frames`
    : "Unavailable";

  els.updatedAt.textContent = `Updated ${new Date(status.timestamp).toLocaleTimeString()}`;
}

function renderNavigationRoles(remoteOps) {
  if (remoteOps && !els.operatorRole.options.length) {
    els.operatorRole.innerHTML = Object.keys(remoteOps.roles || {}).map((role) => `<option value="${escapeHtml(role)}">${escapeHtml(role)}</option>`).join("");
    els.deviceType.innerHTML = (remoteOps.supportedDevices || []).map((device) => `<option value="${escapeHtml(device)}">${escapeHtml(device)}</option>`).join("");
    els.deploymentMode.innerHTML = (remoteOps.deploymentModes || []).map((mode) => `<option value="${escapeHtml(mode)}">${escapeHtml(mode)}</option>`).join("");
  }
  renderWorkspaceNavigation();
}

function renderCommandCenter(status) {
  const critical = (status.alerts || []).filter((alert) => alert.severity === "critical");
  const warnings = (status.alerts || []).filter((alert) => alert.severity === "warning");
  const adaptive = buildAdaptiveIntelligence(status);
  els.liveOpsSummary.innerHTML = `
    <div><strong>Logic</strong><span>${status.logic.running ? "Running" : "Not running"}</span></div>
    <div><strong>Mode</strong><span>${escapeHtml(status.deployment?.banner || "SAFE MODE")}</span></div>
    <div><strong>CPU</strong><span>${escapeHtml(status.system.cpu.usagePercent)}%</span></div>
    <div><strong>Memory</strong><span>${escapeHtml(status.system.memory.usagePercent)}%</span></div>
    <div><strong>Service Stage</strong><span>${escapeHtml(status.runbook?.stages?.find((stage) => stage.id === status.runbook.activeStageId)?.name || "Not set")}</span></div>
    <div><strong>Confidence</strong><span>${escapeHtml(status.deployment?.confidence?.score ?? "--")}%</span></div>
  `;
  const criticalIncidents = adaptive.incidents.filter((incident) => incident.severity === "critical");
  const warningIncidents = adaptive.incidents.filter((incident) => incident.severity === "warning");
  els.liveAlertGroups.innerHTML = `
    <details class="alert-group critical" ${critical.length ? "open" : ""}>
      <summary>Critical incidents <span>${criticalIncidents.length || critical.length}</span></summary>
      ${(criticalIncidents.length ? criticalIncidents : critical.slice(0, 5).map((alert) => ({ title: alert.message, rootCause: alert.id })))
        .slice(0, 5).map((incident) => `<p>${escapeHtml(incident.title)}${incident.suppressedCount ? ` (${incident.suppressedCount} downstream suppressed)` : ""}</p>`).join("") || "<p>None</p>"}
    </details>
    <details class="alert-group warning" ${!critical.length && warnings.length ? "open" : ""}>
      <summary>Warning incidents <span>${warningIncidents.length || warnings.length}</span></summary>
      ${(warningIncidents.length ? warningIncidents : warnings.slice(0, 5).map((alert) => ({ title: alert.message, rootCause: alert.id })))
        .slice(0, 5).map((incident) => `<p>${escapeHtml(incident.title)}</p>`).join("") || "<p>None</p>"}
    </details>
  `;
  els.liveCriticalAlerts.innerHTML = critical.length
    ? critical.slice(0, 6).map((alert) => `<div class="history-entry"><strong>${escapeHtml(alert.message)}</strong><span>${escapeHtml(alert.id)}</span></div>`).join("")
    : `<p class="empty-log">No critical alerts.</p>`;
  els.liveAudioStream.innerHTML = `
    <div><strong>Stream</strong><span>${escapeHtml(status.livestream?.status?.streamHealth || "unknown")}</span></div>
    <div><strong>Stream audio</strong><span>${escapeHtml(status.livestream?.status?.audioHealth || "unknown")}</span></div>
    <div><strong>Audio sources</strong><span>${escapeHtml(status.audioHealth?.sources?.filter((source) => source.state !== "normal").length || 0)} alerts</span></div>
    <div><strong>Auto-Safe</strong><span>${escapeHtml(status.autoSafe?.mode || "off")}</span></div>
  `;
  els.liveOperatorsStage.innerHTML = `
    <div><strong>Operators</strong><span>${escapeHtml(status.remoteOps?.sessions?.length || 0)}</span></div>
    <div><strong>Runbook</strong><span>${escapeHtml(status.runbook?.rehearsalMode ? "Rehearsal" : "Service")}</span></div>
    <div><strong>Production Lock</strong><span>${status.deployment?.liveProductionLock ? "On" : "Off"}</span></div>
    <div><strong>Go/No-Go</strong><span>${escapeHtml(status.rollout?.goNoGo?.decision || "checking")}</span></div>
  `;
  renderAdaptiveIntelligence(adaptive);
}

function normalizedOperationalRole() {
  const role = currentRole();
  if (role.includes("Audio") || role.includes("FOH")) return "Audio Engineer";
  if (role.includes("Stream")) return "Stream Director";
  if (role.includes("Volunteer")) return "Volunteer";
  if (role.includes("Read") || role.includes("View")) return "Viewer";
  return "Admin";
}

function activeServiceStage(status) {
  if (status.runbook?.rehearsalMode) return "Rehearsal";
  const stage = status.runbook?.stages?.find((item) => item.id === status.runbook.activeStageId)?.name || "";
  const lower = stage.toLowerCase();
  if (lower.includes("worship")) return "Worship";
  if (lower.includes("sermon")) return "Sermon";
  if (lower.includes("offering")) return "Offering";
  if (lower.includes("altar")) return "Altar Call";
  if (lower.includes("post") || lower.includes("closing") || lower.includes("shutdown")) return "Post-Service";
  return "Pre-Service";
}

function isFocusedLiveStage(stage) {
  return ["Worship", "Sermon", "Offering", "Altar Call"].includes(stage);
}

function alertText(alert) {
  return `${alert.id || ""} ${alert.message || ""} ${alert.source || ""}`.toLowerCase();
}

function makeSyntheticAlert(id, message, severity = "warning", source = "Adaptive intelligence") {
  return { id, message, severity, source, synthetic: true };
}

function adaptiveAlertSet(status) {
  const alerts = [...(status.alerts || [])];
  const add = (condition, alert) => {
    if (condition && !alerts.some((item) => item.id === alert.id)) alerts.push(alert);
  };
  add(!status.logic?.running, makeSyntheticAlert("logic-offline", "Logic Offline", "critical", "Logic"));
  add(status.system?.cpu?.usagePercent > 80, makeSyntheticAlert("system-cpu-pressure", "CPU overload risk", "warning", "System"));
  add(status.system?.memory?.usagePercent > 85, makeSyntheticAlert("system-memory-pressure", "Memory pressure risk", "critical", "System"));
  add(status.livestream?.status?.streamHealth === "critical", makeSyntheticAlert("stream-path-critical", "Stream health is critical", "critical", "Stream"));
  add(status.signalChain?.dante?.status === "offline", makeSyntheticAlert("dante-offline", "Dante device offline", "critical", "Dante"));
  add(status.signalChain?.x32?.status && status.signalChain.x32.status !== "connected", makeSyntheticAlert("x32-warning", "X32 status is not connected", "warning", "X32"));
  (status.audioHealth?.sources || []).forEach((source) => {
    add(source.state === "critical", makeSyntheticAlert(`audio-${source.id}`, `${source.name} ${source.status}`, "critical", source.name));
    add(source.state === "warning", makeSyntheticAlert(`audio-${source.id}`, `${source.name} ${source.status}`, "warning", source.name));
  });
  return alerts;
}

function highestSeverity(alerts) {
  return alerts.some((alert) => alert.severity === "critical") ? "critical" : alerts.some((alert) => alert.severity === "warning") ? "warning" : "info";
}

function adaptiveDefinitions(status) {
  const streamHealth = status.livestream?.status || {};
  return [
    {
      id: "logic-offline",
      title: "Logic Offline",
      group: "Logic",
      rootCause: "Logic Pro is not running, so downstream Logic input/output alerts may be symptoms.",
      actions: ["Open Logic Pro on the Church Mac mini", "Verify the correct service project is loaded", "Keep controls manual until an operator confirms status"],
      match: (alert) => alertText(alert).includes("logic") && (alertText(alert).includes("not running") || alertText(alert).includes("offline")),
      downstream: (alert) => alertText(alert).includes("logic") && (alertText(alert).includes("silence") || alertText(alert).includes("dropout") || alertText(alert).includes("no signal")),
      criticalPath: true
    },
    {
      id: "audio-signal-loss",
      title: "Audio Signal Loss",
      group: "Audio",
      rootCause: "An expected source is silent or inactive. The likely cause is input assignment, muted track/bus, Dante route loss, or MainStage not sending audio.",
      actions: ["Check X32 source and bus sends", "Verify Dante Controller subscriptions", "Check Logic input monitoring and muted tracks"],
      match: (alert) => ["silence", "dropout", "no signal", "inactive"].some((term) => alertText(alert).includes(term)),
      criticalPath: true
    },
    {
      id: "gain-risk",
      title: "Gain / Clipping Risk",
      group: "Audio",
      rootCause: "A source is approaching clipping or exceeding safe stream level.",
      actions: ["Identify the loud source before changing levels", "Use approved manual controls if a selected track needs a small trim", "Watch Auto-Safe history if protection is enabled"],
      match: (alert) => ["clipping", "high signal", "0 dbfs", "level"].some((term) => alertText(alert).includes(term)),
      criticalPath: true
    },
    {
      id: "stream-path-risk",
      title: "Stream Path Risk",
      group: "Stream",
      rootCause: "The livestream chain may be unstable between vMix, Castr, and streaming platforms.",
      actions: ["Check vMix streaming and recording status", "Verify bitrate and dropped frames", "Confirm Castr and platform receive status"],
      match: (alert) => ["stream", "vmix", "castr", "bitrate", "dropped frame", "encoder"].some((term) => alertText(alert).includes(term)) || streamHealth.streamHealth === "critical",
      downstream: (alert) => alertText(alert).includes("stream audio") && streamHealth.streamHealth === "critical",
      criticalPath: true
    },
    {
      id: "dante-x32-route-risk",
      title: "Dante / X32 Route Risk",
      group: "Dante",
      rootCause: "The console, Dante card, or routing/subscription path may not be healthy.",
      actions: ["Check X32 Dante card link", "Verify Dante Virtual Soundcard and Controller", "Confirm sample rate matches across devices"],
      match: (alert) => ["dante", "x32", "route", "routing", "subscription", "sample rate"].some((term) => alertText(alert).includes(term)),
      criticalPath: true
    },
    {
      id: "system-resource-pressure",
      title: "System Resource Pressure",
      group: "System",
      rootCause: "CPU or memory pressure may create audio glitches, encoder instability, or stale monitoring.",
      actions: ["Close unused apps after confirming with the operator", "Freeze/bypass heavy plugins after service", "Increase buffer size only after service"],
      match: (alert) => ["cpu", "memory", "overload", "pressure"].some((term) => alertText(alert).includes(term)),
      criticalPath: false
    },
    {
      id: "auto-safe-repeat",
      title: "Repeated Auto-Safe Corrections",
      group: "Audio",
      rootCause: "Auto-Safe has corrected the same source repeatedly; the source needs operator review.",
      actions: ["Review auto-action history", "Identify the assigned source", "Intervene manually before enabling more automatic corrections"],
      match: (alert) => ["auto-safe", "autosafe", "correction", "locked"].some((term) => alertText(alert).includes(term)) || status.autoSafe?.mode === "locked",
      criticalPath: true
    }
  ];
}

function relevanceBoostForContext(incident, role, stage, liveFocused) {
  const roleBoosts = {
    "Audio Engineer": ["Audio", "Logic", "Dante", "System"],
    "Stream Director": ["Stream", "System", "Logic"],
    Volunteer: ["Audio", "Stream", "Logic"],
    Viewer: ["Audio", "Stream", "Logic"],
    Admin: ["Audio", "Stream", "Logic", "Dante", "System"]
  };
  const stageBoosts = {
    "Pre-Service": ["Logic", "Dante", "System", "Stream"],
    Worship: ["Audio", "Logic", "Dante"],
    Sermon: ["Stream", "Logic", "System"],
    Offering: ["Stream", "Audio"],
    "Altar Call": ["Audio", "Stream"],
    "Post-Service": ["Stream", "System"],
    Rehearsal: ["Audio", "Dante", "Logic", "Stream"]
  };
  let boost = 0;
  if ((roleBoosts[role] || []).includes(incident.group)) boost += 18;
  if ((stageBoosts[stage] || []).includes(incident.group)) boost += 14;
  if (liveFocused && incident.criticalPath) boost += 12;
  if (role === "Volunteer" || role === "Viewer") boost += incident.severity === "critical" ? 10 : 0;
  return boost;
}

function buildAdaptiveIntelligence(status) {
  const role = normalizedOperationalRole();
  const stage = activeServiceStage(status);
  const liveFocused = liveModeEnabled || isFocusedLiveStage(stage);
  const alerts = adaptiveAlertSet(status);
  const consumed = new Set();
  const incidents = adaptiveDefinitions(status).map((definition) => {
    let matches = alerts.filter((alert) => definition.match(alert));
    const suppressed = alerts.filter((alert) => definition.downstream?.(alert));
    matches = matches.filter((alert) => !consumed.has(alert.id));
    if (!matches.length && !suppressed.length) return null;
    [...matches, ...suppressed].forEach((alert) => consumed.add(alert.id));
    const severity = highestSeverity([...matches, ...suppressed]);
    const baseScore = severity === "critical" ? 70 : severity === "warning" ? 42 : 18;
    const incident = {
      ...definition,
      alerts: matches,
      suppressed,
      suppressedCount: suppressed.length,
      severity,
      score: baseScore,
      timestamp: new Date(status.timestamp || Date.now()).toLocaleTimeString()
    };
    incident.score += relevanceBoostForContext(incident, role, stage, liveFocused);
    return incident;
  }).filter(Boolean);
  alerts.filter((alert) => !consumed.has(alert.id)).forEach((alert) => {
    const severity = alert.severity || "warning";
    incidents.push({
      id: alert.id || alert.message,
      title: alert.message || "Operational alert",
      group: "System",
      rootCause: "This alert is not linked to a parent incident yet, so it remains visible for operator review.",
      actions: ["Acknowledge the alert", "Check the related workspace", "Escalate to Admin if it repeats"],
      alerts: [alert],
      suppressed: [],
      suppressedCount: 0,
      severity,
      criticalPath: false,
      score: severity === "critical" ? 62 : 32,
      timestamp: new Date(status.timestamp || Date.now()).toLocaleTimeString()
    });
  });
  incidents.sort((a, b) => b.score - a.score);
  return {
    role,
    stage,
    liveFocused,
    incidents,
    attention: incidents.slice(0, role === "Volunteer" || role === "Viewer" ? 2 : 3),
    criticalPath: ["mainstage", "x32", "logic", "vmix", "castr", "platforms"].map((id) => ({
      id,
      label: id === "x32" ? "X32" : id === "vmix" ? "vMix" : id === "castr" ? "Castr" : id.charAt(0).toUpperCase() + id.slice(1),
      state: topologyStatusFor(id, status)
    })),
    fatigue: {
      suppressedCount: incidents.reduce((total, incident) => total + incident.suppressedCount, 0),
      duplicateCount: Math.max(0, alerts.length - incidents.length),
      animationsReduced: liveFocused || role === "Volunteer" || role === "Viewer"
    }
  };
}

function renderAdaptiveIntelligence(adaptive) {
  if (!els.attentionNow || !els.criticalPathMonitoring || !els.adaptiveContext) return;
  els.attentionNow.innerHTML = adaptive.attention.length
    ? adaptive.attention.map((incident) => `
      <article class="adaptive-incident ${escapeHtml(incident.severity)}">
        <div>
          <strong>${escapeHtml(incident.title)}</strong>
          <span>${escapeHtml(incident.group)} · ${escapeHtml(incident.severity.toUpperCase())} · relevance ${Math.round(incident.score)}</span>
        </div>
        <p><b>Most likely root cause:</b> ${escapeHtml(incident.rootCause)}</p>
        <p><b>Next check:</b> ${escapeHtml((adaptive.role === "Volunteer" || adaptive.role === "Viewer") ? incident.actions[0] : incident.actions.join(" · "))}</p>
        ${incident.suppressedCount ? `<small>${incident.suppressedCount} downstream alert${incident.suppressedCount === 1 ? "" : "s"} grouped under this parent incident.</small>` : ""}
      </article>
    `).join("")
    : `<p class="empty-log">Nothing needs immediate attention. Continue monitoring the critical path.</p>`;
  els.criticalPathMonitoring.innerHTML = adaptive.criticalPath.map((node) => `
    <div class="critical-path-node ${escapeHtml(node.state)}">
      <span class="node-status"></span>
      <strong>${escapeHtml(node.label)}</strong>
      <em>${escapeHtml(node.state)}</em>
    </div>
  `).join("");
  els.adaptiveContext.innerHTML = `
    <div><strong>Adaptive Stage</strong><span>${escapeHtml(adaptive.stage)}</span></div>
    <div><strong>Role Layout</strong><span>${escapeHtml(adaptive.role)}</span></div>
    <div><strong>Live Focus</strong><span>${adaptive.liveFocused ? "Focused" : "Standard"}</span></div>
    <div><strong>Alert Grouping</strong><span>${escapeHtml(adaptive.incidents.length)} parent incidents</span></div>
    <div><strong>Noise Reduced</strong><span>${escapeHtml(adaptive.fatigue.suppressedCount)} downstream / ${escapeHtml(adaptive.fatigue.duplicateCount)} duplicate</span></div>
    <div><strong>Animations</strong><span>${adaptive.fatigue.animationsReduced ? "Reduced" : "Normal"}</span></div>
  `;
}

function applyAdaptiveDashboardBehavior(status) {
  const role = normalizedOperationalRole();
  const stage = activeServiceStage(status);
  const focused = liveModeEnabled || isFocusedLiveStage(stage);
  document.body.dataset.serviceStage = stage.toLowerCase().replace(/\s+/g, "-");
  document.body.dataset.operationalRole = role.toLowerCase().replace(/\s+/g, "-");
  document.body.classList.toggle("focused-live-mode", focused);
  document.body.classList.toggle("simplified-volunteer-mode", role === "Volunteer" || role === "Viewer");
}

function renderOpsStatusBar(status) {
  els.opsLogic.textContent = status.logic.running ? "Running" : "Stopped";
  els.opsLogic.className = status.logic.running ? "ok-text" : "critical-text";
  els.opsStream.textContent = status.livestream?.status?.streamHealth || "unknown";
  els.opsStream.className = status.livestream?.status?.streamHealth === "normal" ? "ok-text" : "critical-text";
  els.opsAlerts.textContent = `${(status.alerts || []).filter((alert) => alert.severity === "critical").length}C / ${(status.alerts || []).filter((alert) => alert.severity === "warning").length}W`;
  document.body.classList.toggle("live-mode", liveModeEnabled);
  els.liveModeToggle.classList.toggle("active", liveModeEnabled);
}

function topologyStatusFor(nodeId, status) {
  const alerts = status.alerts || [];
  const has = (term) => alerts.some((alert) => `${alert.id} ${alert.message}`.toLowerCase().includes(term));
  if (nodeId === "mainstage") return status.audioHealth?.apps?.mainStageRunning ? "healthy" : "offline";
  if (nodeId === "x32") return status.signalChain?.x32?.status === "connected" ? "healthy" : "warning";
  if (nodeId === "logic") return status.logic.running ? has("logic") ? "critical" : "healthy" : "offline";
  if (nodeId === "vmix") return status.livestream?.vmix?.connected ? "healthy" : "warning";
  if (nodeId === "castr") return status.livestream?.status?.streamHealth === "normal" ? "healthy" : "critical";
  if (nodeId === "platforms") return status.livestream?.status?.streamHealth === "normal" ? "healthy" : "critical";
  return "warning";
}

function routeHealth(from, to, status) {
  const audioIssues = status.audioHealth?.sources || [];
  const streamCritical = status.livestream?.status?.streamHealth === "critical";
  if (from === "MainStage" && !status.audioHealth?.apps?.mainStageRunning) return { state: "disconnected", detail: "MainStage not detected." };
  if (to === "Logic" && audioIssues.some((source) => source.id.includes("logic") && source.state === "critical")) return { state: "no signal", detail: "Logic input/output signal missing." };
  if (from === "vMix" && streamCritical) return { state: "disconnected", detail: "Stream path is critical/offline." };
  if ((status.alerts || []).some((alert) => alert.message.toLowerCase().includes("clipping"))) return { state: "clipping", detail: "Clipping alert affects production route." };
  if (status.system.cpu.usagePercent > 80) return { state: "latency warning", detail: "High CPU may affect latency or encoding." };
  return { state: "audio present", detail: "No route fault currently detected." };
}

function renderTopology(status) {
  const nodes = [
    { id: "mainstage", label: "MainStage", explain: "Keyboard/playback source feeding X32 channels 17/18." },
    { id: "x32", label: "X32", explain: "FOH console and Dante-connected source for Logic/vMix workflow." },
    { id: "logic", label: "Logic", explain: "Production mix/processing environment. Manual controls remain guarded." },
    { id: "vmix", label: "vMix", explain: "Livestream production and encoder control surface." },
    { id: "castr", label: "Castr", explain: "Distribution handoff point for stream platforms." },
    { id: "platforms", label: "Streaming Platforms", explain: "YouTube/Facebook/future destinations." }
  ];
  const routes = [
    ["MainStage", "X32"],
    ["X32", "Logic"],
    ["Logic", "vMix"],
    ["vMix", "Castr"],
    ["Castr", "Streaming Platforms"]
  ].map(([from, to]) => ({ from, to, ...routeHealth(from, to, status) }));
  els.topologyMap.innerHTML = nodes.map((node, index) => {
    const state = topologyStatusFor(node.id, status);
    const affected = (status.alerts || []).some((alert) => `${alert.id} ${alert.message}`.toLowerCase().includes(node.id === "platforms" ? "stream" : node.id));
    return `
      <details class="topology-node ${escapeHtml(state)} ${affected ? "affected" : ""}" ${affected ? "open" : ""}>
        <summary>
          <span class="node-status"></span>
          <strong>${escapeHtml(node.label)}</strong>
          <small>${escapeHtml(state)}</small>
        </summary>
        <p>${escapeHtml(node.explain)}</p>
        <p>${affected ? "Alert overlay active for this system." : "No direct alert overlay."}</p>
      </details>
      ${index < nodes.length - 1 ? `<div class="signal-flow ${escapeHtml(routes[index]?.state || "audio present")}"><span></span></div>` : ""}
    `;
  }).join("");
  els.topologyRoutes.innerHTML = routes.map((route) => `
    <div class="history-entry">
      <strong>${escapeHtml(route.from)} -> ${escapeHtml(route.to)}</strong>
      <span>${escapeHtml(route.state)}</span>
      <p>${escapeHtml(route.detail)}</p>
    </div>
  `).join("");
  const affectedAlerts = (status.alerts || []).slice(0, 8);
  els.topologyDiagnostics.innerHTML = affectedAlerts.length
    ? affectedAlerts.map((alert) => `<div class="history-entry"><strong>${escapeHtml(alert.message)}</strong><span>${escapeHtml(alert.severity)}</span><p>Check the highlighted system in the flow, then follow runbook escalation.</p></div>`).join("")
    : `<p class="empty-log">No topology faults detected.</p>`;
  els.topologyFuture.innerHTML = [
    "PTZ cameras",
    "Lighting systems",
    "ProPresenter",
    "NDI video routing"
  ].map((item) => `<div><strong>${escapeHtml(item)}</strong><span>future</span></div><p>Placeholder for future read-only topology integration.</p>`).join("");
}

function updateClockAndTimer() {
  const now = new Date();
  els.opsClock.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" });
  const elapsed = Math.max(0, Date.now() - serviceTimerStartedAt);
  const hours = Math.floor(elapsed / 3600000);
  const minutes = Math.floor((elapsed % 3600000) / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);
  els.serviceTimer.textContent = [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
}

function renderActiveWorkspace(status) {
  renderAlerts(status.alerts);
  if (activeWorkspace === "command-center") return;
  if (activeWorkspace === "topology") renderTopology(status);
  if (activeWorkspace === "analytics") renderAnalytics(status.analytics);
  if (activeWorkspace === "training") renderTraining(status.training || status.reliability?.validation?.trainingCenter);
  if (activeWorkspace === "runbooks") renderRunbook(status.runbook);
  if (activeWorkspace === "audio") {
    renderAudioSources(status.audioHealth?.sources || []);
    renderAutoSafe(status.autoSafe);
  }
  if (activeWorkspace === "stream") {
    renderLivestream(status.livestream, status.synchronizedSummary, status.alerts || []);
  }
  if (activeWorkspace === "logic") {
    renderCommandLog(status.controls?.commandLog || []);
  }
  if (activeWorkspace === "signal-chain") {
    renderSignalChain(status.signalChain);
    renderDevices(els.inputDevices, status.audio.inputDevices);
    renderDevices(els.outputDevices, status.audio.outputDevices);
  }
  if (activeWorkspace === "alerts") {
    renderRecommendations(status.recommendations?.items || []);
    renderDiagnostics(status.diagnostics);
  }
  if (activeWorkspace === "reports") {
    renderCopilot(status.copilot);
    renderAnalytics(status.analytics);
  }
  if (activeWorkspace === "administration") {
    renderValidation(status.reliability?.validation);
    renderGovernance(status.governance);
    renderRollout(status.rollout);
    renderSustainability(status.sustainability);
  }
  if (activeWorkspace === "settings") {
    renderDeploymentControls(status.deployment);
    renderReliability(status.reliability);
    renderRemoteOps(status.remoteOps);
  }
}

function renderStateDiagnostics(diagnostics) {
  if (!els.stateDiagnostics || !diagnostics) return;
  els.stateDiagnostics.innerHTML = `
    <div><strong>Transport</strong><span>${escapeHtml(diagnostics.transport)}</span></div>
    <div><strong>WebSocket</strong><span>${escapeHtml(diagnostics.websocket?.status || "unknown")}</span></div>
    <div><strong>Status</strong><span>${escapeHtml(diagnostics.status)}</span></div>
    <div><strong>Stale state</strong><span>${diagnostics.stale ? "yes" : "no"}</span></div>
    <div><strong>Active workspace</strong><span>${escapeHtml(diagnostics.activeWorkspace)}</span></div>
    <div><strong>Subscriptions</strong><span>${escapeHtml((diagnostics.activeSubscriptions || []).join(", "))}</span></div>
    <div><strong>Throughput</strong><span>${escapeHtml(diagnostics.eventThroughputPerMinute)} events/min</span></div>
    <div><strong>Stale listeners</strong><span>${escapeHtml((diagnostics.staleListeners || []).length)}</span></div>
  `;
  els.stateEventLog.innerHTML = (diagnostics.recentEvents || []).length
    ? diagnostics.recentEvents.map((event) => `<div class="history-entry"><strong>${escapeHtml(event.eventName)}</strong><span>${escapeHtml(new Date(event.timestamp).toLocaleTimeString())}</span></div>`).join("")
    : `<p class="empty-log">No state events yet.</p>`;
}

async function loginOperator() {
  try {
    const response = await fetch("/auth/login", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        operatorName: els.operatorName.value,
        role: els.operatorRole.value,
        deviceType: els.deviceType.value,
        pin: els.operatorPin.value
      })
    });
    const payload = await response.json();
    if (!payload.ok) {
      els.sessionStatus.textContent = payload.error || "Login failed.";
      return;
    }
    currentSession = payload.session;
    els.sessionStatus.textContent = `${payload.session.operatorName} · ${payload.session.role} · ${payload.session.deviceType}`;
    heartbeat(true);
  } catch (error) {
    els.sessionStatus.textContent = `Login failed: ${error.message}`;
  }
}

async function heartbeat(activeControlSession = false) {
  if (!currentSession) return;
  const response = await fetch("/session/heartbeat", {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({ activeControlSession })
  }).catch(() => {});
  if (response?.ok) {
    const payload = await response.json().catch(() => null);
    if (payload?.session) {
      currentSession = payload.session;
      els.sessionStatus.textContent = `${payload.session.operatorName} · ${payload.session.role} · ${payload.session.deviceType}`;
    }
  }
}

async function restoreSession() {
  const response = await fetch("/session/heartbeat", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ activeControlSession: false })
  }).catch(() => null);
  if (!response?.ok) return;
  const payload = await response.json().catch(() => null);
  if (payload?.session) {
    currentSession = payload.session;
    els.sessionStatus.textContent = `${payload.session.operatorName} · ${payload.session.role} · ${payload.session.deviceType}`;
  }
}

async function acknowledgeAlert(alert) {
  if (!currentSession) {
    els.controlFeedback.textContent = "Login required to acknowledge alerts.";
    return;
  }
  const response = await fetch("/alerts/acknowledge", {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({ alertId: alert.id, message: alert.message })
  });
  const payload = await response.json();
  els.controlFeedback.textContent = payload.ok
    ? `${payload.acknowledgment.operatorName} acknowledged ${alert.message}`
    : payload.error || "Acknowledgment failed.";
  refreshStatus();
}

async function setDeploymentMode() {
  await fetch("/deployment-mode", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ mode: els.deploymentMode.value })
  }).catch(() => {});
  refreshStatus();
}

function renderAnalytics(analytics) {
  if (!analytics) return;
  const metrics = analytics.historicalMetrics || {};
  els.historicalMetrics.innerHTML = Object.entries(metrics).map(([key, value]) => `
    <div><strong>${escapeHtml(key)}</strong><span>${escapeHtml(value)}</span></div>
  `).join("");
  els.analyticsReliability.innerHTML = Object.entries(analytics.reliabilityScoringOverTime || {}).map(([key, value]) => `
    <div><strong>${escapeHtml(key)}</strong><span>${escapeHtml(value)}%</span></div>
  `).join("");
  els.aiOperationalInsights.innerHTML = (analytics.aiOperationalInsights || []).map((item) => `<div class="history-entry"><strong>${escapeHtml(item)}</strong></div>`).join("");
  els.predictiveWarnings.innerHTML = (analytics.predictiveWarnings || []).map((item) => `<div class="history-entry"><strong>${escapeHtml(item)}</strong></div>`).join("");
  els.maintenanceRecommendations.innerHTML = (analytics.maintenanceRecommendations || []).map((item) => `<div class="history-entry"><strong>${escapeHtml(item)}</strong></div>`).join("");
  els.equipmentLifecycle.innerHTML = (analytics.equipmentLifecycle || []).map((item) => `
    <div><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.status)}</span></div><p>${escapeHtml(item.reminder)}</p>
  `).join("");
  const admin = analytics.adminInsights || {};
  const adminItems = [
    ...(admin.mostCommonAlerts || []).map((item) => `Alert: ${item.label} (${item.count})`),
    ...(admin.unresolvedRecurringIssues || []).map((item) => `Recurring: ${item.message}`)
  ].slice(0, 10);
  els.adminInsights.innerHTML = adminItems.length
    ? adminItems.map((item) => `<div class="history-entry"><strong>${escapeHtml(item)}</strong></div>`).join("")
    : `<p class="empty-log">No admin analytics yet.</p>`;
  const heatmaps = analytics.issueHeatmaps || {};
  els.issueHeatmaps.innerHTML = `
    <div><strong>Time of service</strong><span>${escapeHtml((heatmaps.timeOfService || []).length)} buckets</span></div>
    <div><strong>Workflow stages</strong><span>${escapeHtml((heatmaps.workflowStage || []).length)} buckets</span></div>
    <div><strong>Affected systems</strong><span>${escapeHtml((heatmaps.affectedSystems || []).length)} systems</span></div>
  `;
}

function renderGovernance(governance) {
  if (!governance) return;
  els.governanceRoles.innerHTML = (governance.roles || []).map((role) => `
    <div><strong>${escapeHtml(role)}</strong><span>${escapeHtml((governance.permissionsMatrix?.[role] || []).length)} permissions</span></div>
  `).join("");
  els.permissionsMatrix.innerHTML = Object.entries(governance.permissionsMatrix || {}).map(([role, permissions]) => `
    <div class="history-entry"><strong>${escapeHtml(role)}</strong><p>${escapeHtml((permissions || []).join(", ") || "View only")}</p></div>
  `).join("");
  els.changeWorkflow.innerHTML = (governance.changeManagement?.changes || []).length
    ? governance.changeManagement.changes.slice(0, 8).map((change) => `
      <div class="history-entry"><strong>${escapeHtml(change.title)} · ${escapeHtml(change.status)}</strong><span>${escapeHtml(change.stage)}</span><p>${escapeHtml(change.description || change.validationPlan || "")}</p></div>
    `).join("")
    : `<p class="empty-log">No proposed changes yet.</p>`;
  els.deploymentApprovalHistory.innerHTML = (governance.deploymentApproval?.history || []).length
    ? governance.deploymentApproval.history.slice(0, 8).map((approval) => `
      <div class="history-entry"><strong>${escapeHtml(approval.profile)} · ${escapeHtml(approval.status)}</strong><span>${escapeHtml(new Date(approval.approvedAt).toLocaleTimeString())}</span><p>${escapeHtml(approval.note || "")}</p></div>
    `).join("")
    : `<p class="empty-log">No deployment approvals yet.</p>`;
  els.maintenanceWindows.innerHTML = (governance.maintenanceWindows || []).length
    ? governance.maintenanceWindows.slice(0, 6).map((windowItem) => `
      <div class="history-entry"><strong>${escapeHtml(windowItem.title)}</strong><span>${escapeHtml(new Date(windowItem.startsAt).toLocaleString())}</span><p>${escapeHtml(windowItem.scope)}</p></div>
    `).join("")
    : `<p class="empty-log">No maintenance windows scheduled.</p>`;
  els.governanceProductionLock.textContent = governance.productionLock?.enabled ? "Production Lock ACTIVE" : "Production Lock OFF";
  els.governanceProductionLock.className = `status-pill ${governance.productionLock?.enabled ? "critical" : "warning"}`;
  els.criticalActionPolicy.innerHTML = (governance.criticalActionPolicy || []).map((policy) => `
    <div class="history-entry"><strong>${escapeHtml(policy.action)}</strong><p>${escapeHtml(policy.confirmation)}</p></div>
  `).join("");
  els.rollbackHistory.innerHTML = (governance.rollbackWorkflows?.history || []).length
    ? governance.rollbackWorkflows.history.slice(0, 6).map((entry) => `
      <div class="history-entry"><strong>${escapeHtml(entry.workflow)} · ${escapeHtml(entry.status)}</strong><span>${escapeHtml(new Date(entry.timestamp).toLocaleTimeString())}</span><p>${escapeHtml(entry.safety)}</p></div>
    `).join("")
    : `<p class="empty-log">No rollback workflows logged.</p>`;
  els.incidentList.innerHTML = (governance.incidents || []).length
    ? governance.incidents.slice(0, 8).map((incident) => `
      <div class="history-entry"><strong>${escapeHtml(incident.title)} · ${escapeHtml(incident.status)}</strong><span>${escapeHtml(incident.assignedTo)}</span><p>${escapeHtml(incident.notes || "")}</p></div>
    `).join("")
    : `<p class="empty-log">No governance incidents opened.</p>`;
  els.postIncidentReviews.innerHTML = (governance.postIncidentReviews || []).length
    ? governance.postIncidentReviews.slice(0, 6).map((review) => `
      <div class="history-entry"><strong>${escapeHtml(review.incidentTitle)}</strong><span>${escapeHtml(new Date(review.reviewedAt).toLocaleDateString())}</span><p>${escapeHtml(review.preventionSteps || review.resolution || "")}</p></div>
    `).join("")
    : `<p class="empty-log">No post-incident reviews yet.</p>`;
  els.operationalPolicies.innerHTML = (governance.operationalSafetyPolicies || []).map((policy) => `<div class="history-entry"><strong>${escapeHtml(policy)}</strong></div>`).join("");
  els.policyAcknowledgments.innerHTML = (governance.policyAcknowledgments || []).length
    ? governance.policyAcknowledgments.slice(0, 8).map((entry) => `<div class="history-entry"><strong>${escapeHtml(entry.operatorName)} · ${escapeHtml(entry.role)}</strong><span>${escapeHtml(new Date(entry.acknowledgedAt).toLocaleDateString())}</span><p>${escapeHtml(entry.policy)}</p></div>`).join("")
    : `<p class="empty-log">No policy acknowledgments yet.</p>`;
  els.auditReview.innerHTML = `
    <div><strong>Audit entries</strong><span>${escapeHtml(governance.auditReview?.auditEntries || 0)}</span></div>
    <div><strong>Error entries</strong><span>${escapeHtml(governance.auditReview?.errorEntries || 0)}</span></div>
    ${(governance.auditReview?.byAction || []).slice(0, 4).map((item) => `<p>${escapeHtml(item.label)} · ${escapeHtml(item.count)}</p>`).join("")}
  `;
  els.operatorAccountability.innerHTML = `
    ${(governance.operatorAccountability?.activeSessions || []).slice(0, 4).map((session) => `<div><strong>${escapeHtml(session.operatorName)}</strong><span>${escapeHtml(session.role)}</span></div>`).join("") || "<p>No active operators.</p>"}
    ${(governance.operatorAccountability?.policyAcknowledgments || []).slice(0, 4).map((item) => `<p>${escapeHtml(item.label)} acknowledged policy ${escapeHtml(item.count)} time(s)</p>`).join("")}
  `;
  els.complianceChecklist.innerHTML = (governance.complianceChecklist || []).map((check) => `
    <div><strong>${escapeHtml(check.label)}</strong><span>${escapeHtml(check.status)}</span></div><p>${escapeHtml(check.detail)}</p>
  `).join("");
  els.multiCampusGovernance.innerHTML = `
    <div><strong>Status</strong><span>${escapeHtml(governance.multiCampusGovernance?.status || "future-ready")}</span></div>
    ${(governance.multiCampusGovernance?.placeholders || []).map((item) => `<p>${escapeHtml(item)}</p>`).join("")}
  `;
}

function renderRollout(rollout) {
  if (!rollout) return;
  if (!els.rolloutStage.options.length) {
    els.rolloutStage.innerHTML = (rollout.stages || []).map((stage) => `<option value="${escapeHtml(stage.id)}">${escapeHtml(stage.name)}</option>`).join("");
  }
  els.rolloutStage.value = rollout.activeStageId;
  const active = rollout.activeStage || {};
  els.rolloutStageDetail.innerHTML = `
    <div><strong>${escapeHtml(active.name || "Rollout stage")}</strong><span>${escapeHtml(rollout.activeStageId)}</span></div>
    <p>${escapeHtml((active.successCriteria || [])[0] || "Success criteria pending.")}</p>
  `;
  els.rolloutCriteria.innerHTML = (active.successCriteria || []).map((item) => `<div class="history-entry"><strong>${escapeHtml(item)}</strong></div>`).join("");
  els.rolloutRollback.textContent = active.rollbackPlan || "Rollback plan pending.";
  els.rolloutReadiness.innerHTML = (active.readinessChecklist || rollout.deploymentReadinessChecklist || []).map((item) => `<div><strong>${escapeHtml(item)}</strong><span>check</span></div>`).join("");
  els.rolloutFeatureEnablement.innerHTML = (rollout.phasedFeatureEnablement || []).map((week) => `
    <div class="history-entry"><strong>Week ${escapeHtml(week.week)} · ${escapeHtml(week.mode)}</strong><p>${escapeHtml((week.features || []).join(", "))}</p><p>${escapeHtml(week.restrictions)}</p></div>
  `).join("");
  els.volunteerRollout.innerHTML = (rollout.volunteerOnboarding || []).map((item) => `<div class="history-entry"><strong>${escapeHtml(item)}</strong></div>`).join("");
  els.operatorConfidence.innerHTML = `
    <div><strong>${escapeHtml(rollout.operatorConfidence?.label || "Unknown")}</strong><span>${escapeHtml(rollout.operatorConfidence?.score ?? "--")}%</span></div>
    <p>Trust input: ${escapeHtml(rollout.operatorConfidence?.inputs?.operatorTrustScore ?? "--")}%</p>
  `;
  els.rolloutRisk.innerHTML = `
    <div><strong>${escapeHtml(rollout.riskAssessment?.level || "UNKNOWN")}</strong><span>${escapeHtml(rollout.riskAssessment?.score ?? "--")}</span></div>
    <p>${escapeHtml(rollout.riskAssessment?.recommendation || "")}</p>
  `;
  const metrics = rollout.productionAdoptionMetrics || {};
  els.adoptionMetrics.innerHTML = Object.entries(metrics).map(([key, value]) => `<div><strong>${escapeHtml(key)}</strong><span>${escapeHtml(value)}</span></div>`).join("");
  els.goNoGoDecision.textContent = rollout.goNoGo?.decision || "UNKNOWN";
  els.goNoGoDecision.className = `status-pill ${rollout.goNoGo?.decision === "GO" ? "normal" : rollout.goNoGo?.decision === "NO-GO" ? "critical" : "warning"}`;
  els.goNoGoChecks.innerHTML = (rollout.goNoGo?.checks || []).map((check) => `
    <div><strong>${escapeHtml(check.label)}</strong><span>${escapeHtml(check.status)}</span></div>
  `).join("");
  els.rolloutCommunications.innerHTML = (rollout.communicationWorkflow?.communications || []).length
    ? rollout.communicationWorkflow.communications.slice(0, 8).map((note) => `<div class="history-entry"><strong>${escapeHtml(note.type)}</strong><span>${escapeHtml(new Date(note.timestamp).toLocaleTimeString())}</span><p>${escapeHtml(note.deploymentNotes || "")}</p><p>${escapeHtml(note.rollbackInstructions || "")}</p></div>`).join("")
    : `<p class="empty-log">No rollout communications yet.</p>`;
  els.rolloutReviews.innerHTML = (rollout.postServiceReviewProcess?.reviews || []).length
    ? rollout.postServiceReviewProcess.reviews.slice(0, 6).map((review) => `<div class="history-entry"><strong>${escapeHtml(review.stageId)} · trust ${escapeHtml(review.operatorTrustScore)}</strong><span>${escapeHtml(new Date(review.timestamp).toLocaleDateString())}</span><p>${escapeHtml(review.nextSteps)}</p></div>`).join("")
    : `<p class="empty-log">No rollout post-service reviews yet.</p>`;
  els.improvementItems.innerHTML = (rollout.continuousImprovement?.items || []).length
    ? rollout.continuousImprovement.items.slice(0, 8).map((item) => `<div class="history-entry"><strong>${escapeHtml(item.title)} · ${escapeHtml(item.status)}</strong><span>${escapeHtml(item.owner)}</span><p>${escapeHtml(item.nextValidation)}</p></div>`).join("")
    : `<p class="empty-log">No improvement items yet.</p>`;
  els.futureChurchTemplates.innerHTML = (rollout.futureChurchDeploymentTemplates || []).map((template) => `
    <div><strong>${escapeHtml(template.name)}</strong><span>${escapeHtml(template.profile)}</span></div><p>${escapeHtml(template.notes)}</p>
  `).join("");
}

function renderSustainability(sustainability) {
  if (!sustainability) return;
  const identity = sustainability.identity || {};
  els.platformIdentity.innerHTML = `
    <div><strong>${escapeHtml(identity.applicationName || "Restoration Production Suite")}</strong><span>${escapeHtml(identity.version || "--")}</span></div>
    <p>${escapeHtml(identity.branding?.organization || "Restoration Ministries")} · ${escapeHtml(identity.releaseChannel || "development")}</p>
  `;
  els.semverWorkflow.innerHTML = Object.entries(identity.semver?.workflow || {}).map(([key, value]) => `
    <div class="history-entry"><strong>${escapeHtml(key)}</strong><p>${escapeHtml(value)}</p></div>
  `).join("");
  els.releaseNotesHistory.innerHTML = (sustainability.updateManagement?.notifications || []).length
    ? sustainability.updateManagement.notifications.map((note) => `<div class="history-entry"><strong>${escapeHtml(note.toVersion)} · ${escapeHtml(note.releaseType)}</strong><span>${escapeHtml(note.channel)}</span><p>${escapeHtml((note.highlights || []).join(" "))}</p></div>`).join("")
    : `<p class="empty-log">No generated release notes yet.</p>`;
  els.updateManagement.innerHTML = `
    <div><strong>Staged rollout</strong><span>${escapeHtml((sustainability.updateManagement?.stagedRollout || []).length)} stages</span></div>
    ${(sustainability.updateManagement?.rollbackSupport || []).map((item) => `<p>${escapeHtml(item)}</p>`).join("")}
  `;
  els.moduleRegistry.innerHTML = (sustainability.pluginModuleRegistration?.registeredModules || []).map((module) => `
    <div><strong>${escapeHtml(module.name)}</strong><span>${escapeHtml(module.status)}</span></div><p>${escapeHtml(module.safeMode || "")}</p>
  `).join("");
  els.churchProfile.innerHTML = `
    <div><strong>${escapeHtml(sustainability.churchProfile?.churchName || "Church")}</strong><span>profile</span></div>
    <p>${escapeHtml(sustainability.churchProfile?.productionSetup || "")}</p>
  `;
  els.deploymentTemplates.innerHTML = (sustainability.deploymentTemplates || []).map((template) => `
    <div><strong>${escapeHtml(template.name)}</strong><span>${escapeHtml(template.profile)}</span></div><p>${escapeHtml(template.recommendedMode)}</p>
  `).join("");
  els.supportTools.innerHTML = Object.entries(sustainability.supportTools || {}).map(([key, value]) => `<div><strong>${escapeHtml(key)}</strong><span>${escapeHtml(value)}</span></div>`).join("");
  els.knowledgeBaseManagement.innerHTML = `
    <div><strong>Knowledge base</strong><span>v${escapeHtml(sustainability.knowledgeBaseManagement?.baseVersion || 0)}</span></div>
    ${(sustainability.knowledgeBaseManagement?.entries || []).slice(0, 4).map((entry) => `<p>${escapeHtml(entry.title)}</p>`).join("")}
  `;
  els.roadmapManagement.innerHTML = (sustainability.roadmap || []).map((item) => `<div><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.horizon)}</span></div>`).join("");
  els.featureFlags.innerHTML = Object.entries(sustainability.featureFlags || {}).map(([flag, enabled]) => `<div><strong>${escapeHtml(flag)}</strong><span>${enabled ? "on" : "off"}</span></div>`).join("");
  els.cloudSyncArchitecture.innerHTML = `<div><strong>${escapeHtml(sustainability.cloudSynchronization?.status || "placeholder")}</strong><span>${sustainability.cloudSynchronization?.optional ? "optional" : "local"}</span></div><p>${escapeHtml(sustainability.cloudSynchronization?.model || "")}</p>`;
  els.licensingPlaceholders.innerHTML = (sustainability.licensing || []).map((item) => `<div><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.status)}</span></div>`).join("");
  els.apiPortal.innerHTML = `<div><strong>${escapeHtml(sustainability.apiDocumentationPortal?.status || "future-ready")}</strong><span>${escapeHtml(sustainability.apiDocumentationPortal?.source || "/docs")}</span></div><p>${escapeHtml(sustainability.apiDocumentationPortal?.standards || "")}</p>`;
  els.contributorStandards.innerHTML = (sustainability.contributorStandards?.checks || []).map((item) => `<div class="history-entry"><strong>${escapeHtml(item)}</strong></div>`).join("");
  els.certificationFramework.innerHTML = (sustainability.integrationCertification || []).map((item) => `<div class="history-entry"><strong>${escapeHtml(item.name)} · ${escapeHtml(item.status)}</strong><p>${escapeHtml((item.requirements || []).join(", "))}</p></div>`).join("");
  els.mobileArchitecture.innerHTML = `<div><strong>${escapeHtml(sustainability.mobileAppArchitecture?.status || "future-ready")}</strong><span>mobile</span></div><p>${escapeHtml(sustainability.mobileAppArchitecture?.approach || "")}</p>`;
  els.maintenancePlanning.innerHTML = (sustainability.maintenancePlanning?.cadence || []).map((item) => `<div><strong>${escapeHtml(item)}</strong><span>cadence</span></div>`).join("");
}

function renderCopilot(copilot) {
  if (!copilot) return;
  if (!els.copilotRole.options.length) {
    els.copilotRole.innerHTML = ["Volunteer", "FOH Audio", "Stream Director", "Media Team", "Admin", "Read Only"]
      .map((role) => `<option value="${escapeHtml(role)}">${escapeHtml(role)}</option>`).join("");
  }
  els.copilotPrompts.innerHTML = (copilot.suggestedPrompts || []).map((prompt) => `
    <button type="button" data-copilot-prompt="${escapeHtml(prompt)}">${escapeHtml(prompt)}</button>
  `).join("");
  const context = copilot.contextAwareness || {};
  els.copilotContext.innerHTML = `
    <div><strong>Logic</strong><span>${context.logic?.running ? "running" : "not running"}</span></div>
    <div><strong>Stream</strong><span>${escapeHtml(context.streamHealth?.streamHealth || "unknown")}</span></div>
    <div><strong>Alerts</strong><span>${escapeHtml((context.alerts || []).length)}</span></div>
    <div><strong>Stage</strong><span>${escapeHtml(context.serviceStage?.name || "not set")}</span></div>
  `;
  els.copilotReports.innerHTML = (copilot.reports || []).map((report) => `
    <button type="button" data-copilot-report="${escapeHtml(report)}">${escapeHtml(report.replace(/-/g, " "))}</button>
  `).join("");
  els.copilotMemory.innerHTML = (copilot.memory || []).length
    ? copilot.memory.slice(0, 8).map((item) => `<div class="history-entry"><strong>${escapeHtml(item.title || item.type)}</strong><span>${escapeHtml(item.type)}</span><p>${escapeHtml(item.text || "")}</p></div>`).join("")
    : `<p class="empty-log">No copilot memory yet.</p>`;
  els.copilotHistory.innerHTML = (copilot.history || []).length
    ? copilot.history.slice(0, 6).map((item) => `<div class="history-entry"><strong>${escapeHtml(item.query || item.intent)}</strong><span>${escapeHtml(item.responseStyle)}</span><p>${escapeHtml(item.answer)}</p></div>`).join("")
    : `<p class="empty-log">No copilot conversation yet.</p>`;
  els.copilotVoice.innerHTML = `<div><strong>${escapeHtml(copilot.voiceAssistant?.status || "future-ready")}</strong><span>voice</span></div><p>${escapeHtml(copilot.voiceAssistant?.safety || "")}</p>`;
}

function renderTraining(training) {
  if (!training) return;
  latestTraining = training;
  populateSelect(els.trainingRole, training.roles || []);
  populateSelect(els.quickStartGuide, Object.keys(training.quickStartChecklists || {}));
  populateSelect(els.troubleshootingGuide, Object.keys(training.troubleshootingGuides || {}));
  populateSelect(els.certificationStatus, training.certificationStatuses || []);
  renderTrainingGuide();
  renderQuickStartGuide();
  renderTroubleshootingGuide();

  els.trainingEvents.innerHTML = ["fake-alert", "fake-stream-failure", "fake-audio-clipping", "fake-operator-acknowledgment"]
    .map((type) => `<button type="button" data-training-event="${escapeHtml(type)}">${escapeHtml(type.replace(/-/g, " "))}</button>`)
    .join("");
  els.trainingEventHistory.innerHTML = (training.trainingEvents || []).length
    ? training.trainingEvents.map((event) => `<div class="history-entry"><strong>${escapeHtml(event.type)}</strong><span>${escapeHtml(new Date(event.timestamp).toLocaleTimeString())}</span><p>${escapeHtml(event.note)}</p></div>`).join("")
    : `<p class="empty-log">No training simulations yet.</p>`;

  els.trainingQuizList.innerHTML = (training.quizzes || []).map((quiz) => `
    <label class="checkoff-row"><input type="checkbox" value="${escapeHtml(quiz.id)}"> <span>${escapeHtml(quiz.prompt)} · ${escapeHtml(quiz.requiredFor)}</span></label>
  `).join("");
  els.trainingHistory.innerHTML = (training.trainingHistory || []).length
    ? training.trainingHistory.map((record) => `<div class="history-entry"><strong>${escapeHtml(record.volunteerName)} · ${escapeHtml(record.certificationStatus)}</strong><span>${escapeHtml(record.lastTrainingDate ? new Date(record.lastTrainingDate).toLocaleDateString() : "No date")}</span><p>${escapeHtml((record.completedModules || []).join(", ") || "No modules")}</p><p>${escapeHtml(record.notes || "")}</p></div>`).join("")
    : `<p class="empty-log">No volunteer training records yet.</p>`;
  els.trainingExports.innerHTML = Object.entries(training.printableExports || {}).map(([id, label]) => `
    <button type="button" data-training-export="${escapeHtml(id)}">${escapeHtml(label)}</button>
  `).join("");
  els.trainingVideos.innerHTML = (training.videoPlaceholders || []).map((item) => `<div><strong>${escapeHtml(item)}</strong><span>future</span></div>`).join("");
  els.onboardingWorkflow.innerHTML = (training.onboardingWorkflow || []).map((step) => `<div class="history-entry"><strong>${escapeHtml(step)}</strong></div>`).join("");
}

function populateSelect(select, values) {
  if (!select.options.length) {
    select.innerHTML = values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("");
  }
}

function renderTrainingGuide() {
  if (!latestTraining) return;
  const steps = latestTraining.guides?.[els.trainingRole.value] || [];
  els.roleGuide.innerHTML = steps.map((step) => `<div class="history-entry"><strong>${escapeHtml(step)}</strong></div>`).join("");
}

function renderQuickStartGuide() {
  if (!latestTraining) return;
  const steps = latestTraining.quickStartChecklists?.[els.quickStartGuide.value] || [];
  els.quickStartChecklist.innerHTML = steps.map((step) => `<div class="history-entry"><strong>${escapeHtml(step)}</strong></div>`).join("");
}

function renderTroubleshootingGuide() {
  if (!latestTraining) return;
  const steps = latestTraining.troubleshootingGuides?.[els.troubleshootingGuide.value] || [];
  els.troubleshootingSteps.innerHTML = steps.map((step) => `<div class="history-entry"><strong>${escapeHtml(step)}</strong></div>`).join("");
}

async function saveTrainingCheckoff() {
  const completedModules = [...els.trainingQuizList.querySelectorAll("input:checked")].map((input) => input.value);
  await postSimpleToggle("/training/checkoff", {
    volunteerName: els.volunteerName.value,
    completedModules,
    certificationStatus: els.certificationStatus.value,
    notes: els.trainingNotes.value
  }, "Training checkoff saved.");
}

function renderValidation(validation) {
  if (!validation) return;
  const latest = validation.latest;
  els.validationOverall.textContent = latest?.overall || "Not run";
  els.validationOverall.className = `readiness-${String(latest?.overall || "warning").toLowerCase()}`;
  els.validationDetail.textContent = latest
    ? `${latest.results.length} tests · uptime ${validation.uptime.uptimeSeconds}s · ${latest.failures.length} failures`
    : `${validation.availableTests.length} tests available · uptime ${validation.uptime.uptimeSeconds}s`;
  els.toggleValidationMode.textContent = validation.productionValidationMode ? "Disable Validation Mode" : "Enable Validation Mode";
  els.toggleValidationMode.dataset.enabled = String(validation.productionValidationMode);

  const scores = latest?.reliabilityScores || {};
  els.reliabilityScores.innerHTML = Object.entries(scores).length
    ? Object.entries(scores).map(([key, value]) => `<div><strong>${escapeHtml(key)}</strong><span>${escapeHtml(value)}%</span></div>`).join("")
    : `<p class="empty-log">No validation score yet.</p>`;

  els.validationFailures.innerHTML = latest?.recommendations?.length
    ? latest.recommendations.map((item) => `<div class="history-entry"><strong>${escapeHtml(item.test)}</strong><p>${escapeHtml(item.recommendation)}</p></div>`).join("")
    : `<p class="empty-log">No validation failures yet.</p>`;

  els.validationResults.innerHTML = latest?.results?.length
    ? latest.results.slice(0, 12).map((item) => `<div class="history-entry"><strong>${escapeHtml(item.label)} · ${escapeHtml(item.status)}</strong><span>${escapeHtml(item.group)}</span><p>${escapeHtml(item.detail)}</p></div>`).join("")
    : `<p class="empty-log">Run validation to populate test results.</p>`;
}

async function toggleValidationMode() {
  const enabled = els.toggleValidationMode.dataset.enabled !== "true";
  await postSimpleToggle("/validation/mode", { enabled }, enabled ? "Production Validation Mode enabled." : "Production Validation Mode disabled.");
}

async function runValidationWorkflow() {
  els.runValidation.disabled = true;
  els.controlFeedback.textContent = "Running production validation...";
  try {
    const response = await fetch("/validation/run", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ requestedBy: "dashboard" })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.ok
      ? `Validation complete: ${payload.validation.overall}.`
      : payload.error || "Validation failed.";
    if (payload.validation) {
      renderValidation({ productionValidationMode: true, latest: payload.validation, history: [payload.validation], availableTests: payload.validation.results, uptime: payload.validation.uptime });
    }
  } catch (error) {
    els.controlFeedback.textContent = `Validation failed: ${error.message}`;
  } finally {
    els.runValidation.disabled = false;
    refreshStatus();
  }
}

function renderDeploymentControls(deployment) {
  if (!deployment) return;
  els.productionModeBanner.textContent = deployment.banner || "SAFE MODE";
  els.productionModeBanner.className = `production-banner ${String(deployment.banner || "SAFE MODE").toLowerCase().replace(/\s+/g, "-")}`;

  if (!els.deploymentProfile.options.length) {
    els.deploymentProfile.innerHTML = Object.keys(deployment.profiles || {}).map((profile) => `<option value="${escapeHtml(profile)}">${escapeHtml(profile)}</option>`).join("");
  }
  els.deploymentProfile.value = deployment.activeDeploymentProfile;
  els.toggleProductionLock.textContent = deployment.liveProductionLock ? "Disable Production Lock" : "Enable Production Lock";
  els.toggleProductionLock.dataset.enabled = String(deployment.liveProductionLock);
  els.deploymentMeta.innerHTML = `
    <div><strong>${escapeHtml(deployment.activeDeploymentProfile)}</strong><span>${deployment.liveProductionLock ? "locked" : "unlocked"}</span></div>
    <p>${escapeHtml(deployment.profiles?.[deployment.activeDeploymentProfile]?.description || "")}</p>
    <div><strong>Environment</strong><span>${escapeHtml(deployment.environment?.currentHost || "local")}</span></div>
    ${(deployment.environment?.devices || []).map((device) => `<p><b>${escapeHtml(device.name)}:</b> ${escapeHtml(device.role)} · ${escapeHtml(device.status)}</p>`).join("")}
  `;

  els.confidenceScore.textContent = `${deployment.confidence?.score ?? "--"}%`;
  els.confidenceScore.className = `confidence-${String(deployment.confidence?.label || "low").toLowerCase()}`;
  els.confidenceDetail.textContent = `${deployment.confidence?.label || "Unknown"} confidence · ${deployment.confidence?.factors?.activeAlerts ?? 0} active alerts`;
  els.productionChecklist.innerHTML = (deployment.productionReadinessChecklist || []).map((item) => `
    <div><strong>${escapeHtml(item.label)}</strong><span>${escapeHtml(item.status)}</span></div>
  `).join("");

  els.simulationTools.innerHTML = (deployment.simulation?.tools || []).map((type) => `
    <button type="button" data-simulation-type="${escapeHtml(type)}" ${deployment.simulation.allowed ? "" : "disabled"}>${escapeHtml(type.replace(/-/g, " "))}</button>
  `).join("");
  els.simulationEvents.innerHTML = (deployment.simulation?.events || []).length
    ? deployment.simulation.events.map((event) => `<div class="history-entry"><strong>${escapeHtml(event.type)}</strong><span>${escapeHtml(new Date(event.timestamp).toLocaleTimeString())}</span><p>${escapeHtml(event.note || "")}</p></div>`).join("")
    : `<p class="empty-log">No rehearsal simulations active.</p>`;

  els.fallbackWorkflows.innerHTML = Object.entries(deployment.fallbackWorkflows || {}).map(([id, label]) => `
    <button type="button" data-fallback-workflow="${escapeHtml(id)}">${escapeHtml(label)}</button>
  `).join("");
  els.productionNotes.innerHTML = (deployment.communicationNotes || []).length
    ? deployment.communicationNotes.map((note) => `<div class="history-entry"><strong>${escapeHtml(note.operatorName)} · ${escapeHtml(note.role)}</strong><span>${escapeHtml(new Date(note.timestamp).toLocaleTimeString())}</span><p>${escapeHtml(note.text)}</p></div>`).join("")
    : `<p class="empty-log">No shared production notes.</p>`;
  els.serviceArchive.innerHTML = (deployment.archive?.recent || []).length
    ? deployment.archive.recent.map((archive) => `<div class="history-entry"><strong>${escapeHtml(archive.title)}</strong><span>${escapeHtml(new Date(archive.timestamp).toLocaleString())}</span><p>${escapeHtml(archive.profile)}</p></div>`).join("")
    : `<p class="empty-log">No archived services yet.</p>`;
  const analytics = deployment.analytics || {};
  els.historicalAnalytics.innerHTML = `
    <div><strong>Recurring issues</strong><span>${escapeHtml((analytics.recurringIssues || []).length)}</span></div>
    <p>${escapeHtml(analytics.streamStabilityTrend || "No trend yet")}</p>
    <div><strong>Audio incidents</strong><span>${escapeHtml(analytics.audioIncidentFrequency || 0)}</span></div>
    <div><strong>Response timing</strong><span>${escapeHtml(analytics.volunteerResponseTiming || "pending")}</span></div>
  `;
}

async function applyDeploymentProfile() {
  const profile = els.deploymentProfile.value;
  const confirmed = profile === "Church Production"
    ? window.confirm("Switch to Church Production LIVE profile?\n\nThis enables Live Production Lock and keeps critical actions restricted to authorized operators.")
    : true;
  if (!confirmed) {
    els.controlFeedback.textContent = "Deployment profile change cancelled.";
    return;
  }
  await postSimpleToggle("/deployment-profile", { profile, operatorConfirmed: confirmed }, `${profile} profile applied.`);
}

async function toggleProductionLock() {
  const enabled = els.toggleProductionLock.dataset.enabled !== "true";
  if (!enabled && !window.confirm("Disable Live Production Lock?\n\nCritical actions will still require existing confirmations, but role lock protection will be relaxed.")) {
    els.controlFeedback.textContent = "Live Production Lock remains enabled.";
    return;
  }
  await postSimpleToggle("/production-lock", { enabled }, enabled ? "Live Production Lock enabled." : "Live Production Lock disabled.");
}

async function saveProductionNote() {
  const text = els.productionNote.value.trim();
  if (!text) {
    els.controlFeedback.textContent = "Production note is empty.";
    return;
  }
  await postSimpleToggle("/production-notes", { text }, "Production note shared.");
  els.productionNote.value = "";
}

async function archiveService() {
  if (!window.confirm("Archive current service state?\n\nThis exports logs, incidents, operator actions, and reports. It will not change live systems.")) {
    els.controlFeedback.textContent = "Service archive cancelled.";
    return;
  }
  try {
    const response = await fetch("/service-archive", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: `Service Archive ${new Date().toLocaleDateString()}` })
    });
    const payload = await response.json();
    if (payload.ok) {
      serviceTimerStartedAt = Date.now();
      localStorage.setItem("rpsServiceTimerStartedAt", String(serviceTimerStartedAt));
      els.controlFeedback.textContent = "Service archived. Timer reset for next service.";
    } else {
      els.controlFeedback.textContent = payload.error || "Service archive failed.";
    }
    refreshStatus();
  } catch (error) {
    els.controlFeedback.textContent = `Service archive failed: ${error.message}`;
  }
}

function renderReliability(reliability) {
  if (!reliability) return;
  const readiness = reliability.readiness || {};
  document.body.dataset.theme = reliability.theme || "light";
  els.readinessState.textContent = readiness.overall || "Checking";
  els.readinessState.className = `readiness-${String(readiness.overall || "warning").toLowerCase()}`;
  els.readinessDetail.textContent = `${reliability.profile} profile · uptime ${reliability.uptimeSeconds}s · ${reliability.safeStartupMode ? "Safe Startup Mode ON" : "Normal guarded operations"}`;
  els.toggleSafeStartup.textContent = reliability.safeStartupMode ? "Disable Safe Startup" : "Enable Safe Startup";
  els.toggleSafeStartup.dataset.enabled = String(reliability.safeStartupMode);
  els.toggleTrainingDemo.textContent = reliability.trainingDemoMode ? "Disable Training/Demo" : "Enable Training/Demo";
  els.toggleTrainingDemo.dataset.enabled = String(reliability.trainingDemoMode);
  els.toggleTheme.textContent = reliability.theme === "dark" ? "Use Light Mode" : "Use Dark Mode";
  els.toggleTheme.dataset.theme = reliability.theme || "light";

  els.readinessChecks.innerHTML = (readiness.checks || []).map((check) => `
    <article class="panel readiness-check ${escapeHtml(check.status)}">
      <p class="panel-label">${escapeHtml(check.status)}</p>
      <h3>${escapeHtml(check.label)}</h3>
      <p class="muted">${escapeHtml(check.detail)}</p>
    </article>
  `).join("");

  const modules = Object.entries(reliability.watchdog?.modules || {});
  const recoveries = reliability.watchdog?.recoveryActions || [];
  els.watchdogStatus.innerHTML = `
    ${modules.map(([id, module]) => `<div class="history-entry"><strong>${escapeHtml(id)} · ${escapeHtml(module.status)}</strong><span>${escapeHtml(module.lastHeartbeatAt || "no heartbeat")}</span><p>${escapeHtml(module.detail)}</p></div>`).join("")}
    ${recoveries.length ? recoveries.slice(0, 3).map((entry) => `<div class="history-entry"><strong>${escapeHtml(entry.action)}</strong><span>${escapeHtml(new Date(entry.timestamp).toLocaleTimeString())}</span><p>${escapeHtml(entry.detail)}</p></div>`).join("") : ""}
  `;

  els.reliabilityMeta.innerHTML = `
    <div><strong>API auth</strong><span>${reliability.apiAuthentication?.tokenRequiredForWrites ? "token required" : "local relaxed"}</span></div>
    <p>Rate limit: ${escapeHtml(reliability.rateLimiting?.maxRequests)} requests / ${escapeHtml(Math.round((reliability.rateLimiting?.windowMs || 0) / 1000))}s</p>
    <div><strong>HTTPS</strong><span>${reliability.https?.enabled ? "enabled" : "placeholder"}</span></div>
    <p>Cache: ${escapeHtml(reliability.caching?.lastCachePath || "runtime cache")}</p>
    <div><strong>Logs</strong><span>${escapeHtml(reliability.logs?.auditEntries || 0)} audit · ${escapeHtml(reliability.logs?.errorEntries || 0)} errors</span></div>
  `;
}

async function setSafeStartupMode() {
  const enabled = els.toggleSafeStartup.dataset.enabled !== "true";
  if (!enabled && !window.confirm("Disable Safe Startup Mode?\n\nControl endpoints will return to their normal confirmation safeguards.")) {
    els.controlFeedback.textContent = "Safe Startup Mode remains enabled.";
    return;
  }
  await postSimpleToggle("/safe-startup-mode", { enabled }, enabled ? "Safe Startup Mode enabled." : "Safe Startup Mode disabled.");
}

async function setTrainingDemoMode() {
  const enabled = els.toggleTrainingDemo.dataset.enabled !== "true";
  await postSimpleToggle("/training-demo-mode", { enabled }, enabled ? "Training/Demo Mode enabled." : "Training/Demo Mode disabled.");
}

async function setThemeMode() {
  const theme = els.toggleTheme.dataset.theme === "dark" ? "light" : "dark";
  await postSimpleToggle("/settings/theme", { theme }, `${theme === "dark" ? "Dark" : "Light"} mode enabled.`);
}

async function postSimpleToggle(endpoint, body, successMessage) {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body)
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.ok ? successMessage : payload.error || "Update failed.";
    refreshStatus();
  } catch (error) {
    els.controlFeedback.textContent = `Update failed: ${error.message}`;
  }
}

async function proposeGovernanceChange() {
  await postSimpleToggle("/governance/change", {
    title: els.changeTitle.value,
    description: els.changeDescription.value,
    operatorName: els.operatorName.value || "Local operator",
    role: els.operatorRole.value || "Admin"
  }, "Governance change proposed.");
  els.changeTitle.value = "";
  els.changeDescription.value = "";
}

async function approveLatestGovernanceChange() {
  const latest = els.changeWorkflow.querySelector(".history-entry strong");
  if (!latest) {
    els.controlFeedback.textContent = "No proposed change is visible to approve.";
    return;
  }
  const status = await fetch("/governance/status", { cache: "no-store" }).then((response) => response.json());
  const change = status.changeManagement?.changes?.[0];
  if (!change) {
    els.controlFeedback.textContent = "No proposed change is available.";
    return;
  }
  await postSimpleToggle("/governance/change/approve", {
    id: change.id,
    operatorName: els.operatorName.value || "Admin",
    role: "Admin"
  }, "Latest governance change approved.");
}

async function approveProductionDeployment() {
  if (!window.confirm("Approve Church Production deployment?\n\nThis creates a time-limited Admin approval. Production deployment still requires confirmation and all safety locks remain active.")) {
    return;
  }
  await postSimpleToggle("/governance/deployment/approve", {
    profile: "Church Production",
    operatorName: els.operatorName.value || "Admin",
    role: "Admin"
  }, "Church Production deployment approved.");
}

async function scheduleMaintenanceWindow() {
  await postSimpleToggle("/governance/maintenance-window", {
    title: els.maintenanceTitle.value || "Production maintenance window",
    operatorName: els.operatorName.value || "Admin",
    role: "Admin"
  }, "Maintenance window scheduled.");
  els.maintenanceTitle.value = "";
}

async function runGovernanceRollback() {
  if (!window.confirm("Log rollback workflow?\n\nOnly Safe Monitoring Only changes local mode. All other restore work remains operator-controlled.")) {
    return;
  }
  await postSimpleToggle("/governance/rollback", {
    workflow: els.rollbackWorkflow.value,
    operatorName: els.operatorName.value || "Admin",
    role: "Admin"
  }, "Rollback workflow logged.");
}

async function openGovernanceIncident() {
  await postSimpleToggle("/governance/incident", {
    title: els.incidentTitle.value,
    assignedTo: els.incidentAssignee.value || "Admin",
    operatorName: els.operatorName.value || "Local operator",
    role: els.operatorRole.value || "Admin"
  }, "Incident opened.");
  els.incidentTitle.value = "";
}

async function reviewLatestIncident() {
  const status = await fetch("/governance/status", { cache: "no-store" }).then((response) => response.json());
  const incident = status.incidents?.[0];
  if (!incident) {
    els.controlFeedback.textContent = "No incident is available for review.";
    return;
  }
  await postSimpleToggle("/governance/incident/review", {
    incidentId: incident.id,
    rootCause: "Documented during operator review.",
    impact: "Reviewed for live production impact.",
    resolution: "Resolution documented by production team.",
    preventionSteps: "Review checklist, training, and readiness before next service.",
    operatorName: els.operatorName.value || "Admin",
    role: "Admin"
  }, "Post-incident review recorded.");
}

async function acknowledgeGovernancePolicy() {
  await postSimpleToggle("/governance/policy-ack", {
    operatorName: els.policyOperatorName.value || els.operatorName.value || "Operator",
    role: els.operatorRole.value || "Read Only",
    policy: "Operational Safety Policies"
  }, "Policy acknowledgment recorded.");
}

async function applyRolloutStage() {
  const stageId = els.rolloutStage.value;
  if (["assisted-live-operations", "full-production-usage"].includes(stageId) && !window.confirm("Advance to a live operations rollout stage?\n\nAdmin approval is required and production lock protections will remain active.")) {
    return;
  }
  await postSimpleToggle("/rollout/stage", {
    stageId,
    operatorName: els.operatorName.value || "Admin",
    role: els.operatorRole.value || "Admin"
  }, "Rollout stage updated.");
}

async function sendRolloutCommunication() {
  await postSimpleToggle("/rollout/communication", {
    deploymentNotes: els.rolloutDeploymentNotes.value,
    knownIssues: els.rolloutKnownIssues.value,
    rollbackInstructions: els.rolloutRollbackInstructions.value,
    operatorName: els.operatorName.value || "Local operator",
    role: els.operatorRole.value || "Admin"
  }, "Rollout communication logged.");
  els.rolloutDeploymentNotes.value = "";
  els.rolloutKnownIssues.value = "";
}

async function saveRolloutReview() {
  await postSimpleToggle("/rollout/post-service-review", {
    whatWorked: els.rolloutReviewWorked.value,
    whatFailed: els.rolloutReviewFailed.value,
    nextSteps: "Review improvements before the next rehearsal or service.",
    operatorName: els.operatorName.value || "Local operator",
    role: els.operatorRole.value || "Admin"
  }, "Post-service rollout review saved.");
  els.rolloutReviewWorked.value = "";
  els.rolloutReviewFailed.value = "";
}

async function addRolloutImprovement() {
  await postSimpleToggle("/rollout/improvement", {
    title: els.improvementTitle.value,
    owner: els.improvementOwner.value || els.operatorName.value || "Production team",
    operatorName: els.operatorName.value || "Local operator",
    role: els.operatorRole.value || "Admin"
  }, "Continuous improvement item added.");
  els.improvementTitle.value = "";
}

async function generateSustainabilityReleaseNotes() {
  await postSimpleToggle("/sustainability/release-notes", {
    releaseType: "minor",
    channel: "staging"
  }, "Release notes generated.");
}

async function registerSustainabilityModule() {
  await postSimpleToggle("/sustainability/module/register", {
    name: els.registerModuleName.value,
    status: "proposed",
    safeMode: "advisory",
    operatorName: els.operatorName.value || "Admin",
    role: "Admin"
  }, "Module registered.");
  els.registerModuleName.value = "";
}

async function saveSustainabilityChurchProfile() {
  await postSimpleToggle("/sustainability/church-profile", {
    churchName: els.churchProfileName.value || "Restoration Ministries",
    operatorName: els.operatorName.value || "Admin",
    role: "Admin"
  }, "Church profile updated.");
}

async function reportSustainabilityIssue() {
  await postSimpleToggle("/sustainability/support-issue", {
    title: els.supportIssueTitle.value,
    description: "Reported from sustainability dashboard.",
    operatorName: els.operatorName.value || "Local operator",
    role: els.operatorRole.value || "Admin"
  }, "Support issue reported.");
  els.supportIssueTitle.value = "";
}

async function addSustainabilityKbEntry() {
  await postSimpleToggle("/sustainability/knowledge-base", {
    title: els.kbEntryTitle.value,
    content: "Draft knowledge base entry for future review.",
    operatorName: els.operatorName.value || "Local operator",
    role: els.operatorRole.value || "Admin"
  }, "Knowledge base draft added.");
  els.kbEntryTitle.value = "";
}

async function askCopilot(queryOverride = "") {
  const query = queryOverride || els.copilotQuery.value;
  if (!query.trim()) {
    els.controlFeedback.textContent = "Enter a Copilot question first.";
    return;
  }
  try {
    const response = await fetch("/copilot/query", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        query,
        role: els.copilotRole.value,
        operatorName: els.operatorName.value || "Local operator"
      })
    });
    const payload = await response.json();
    if (!payload.ok) {
      els.controlFeedback.textContent = payload.error || "Copilot request failed.";
      return;
    }
    const copilot = payload.copilot;
    els.copilotAnswer.innerHTML = `<div class="history-entry"><strong>${escapeHtml(copilot.intent)} · ${escapeHtml(copilot.responseStyle)}</strong><p>${escapeHtml(copilot.answer)}</p></div>`;
    els.copilotRecommendations.innerHTML = (copilot.recommendations || []).map((item) => `<div class="history-entry"><strong>Advisory</strong><p>${escapeHtml(item.text)}</p></div>`).join("");
    if (copilot.report) {
      els.copilotReports.insertAdjacentHTML("beforeend", `<div class="history-entry"><strong>${escapeHtml(copilot.report.title || "Report generated")}</strong><span>${escapeHtml(new Date(copilot.report.generatedAt || Date.now()).toLocaleTimeString())}</span></div>`);
    }
    els.copilotQuery.value = "";
    refreshStatus();
  } catch (error) {
    els.controlFeedback.textContent = `Copilot failed: ${error.message}`;
  }
}

async function searchCopilotMemory() {
  const response = await fetch(`/copilot/memory?q=${encodeURIComponent(els.copilotMemorySearch.value)}`, { cache: "no-store" });
  const payload = await response.json();
  els.copilotMemory.innerHTML = (payload.items || []).length
    ? payload.items.map((item) => `<div class="history-entry"><strong>${escapeHtml(item.title || item.type)}</strong><span>${escapeHtml(item.type)}</span><p>${escapeHtml(item.text || "")}</p></div>`).join("")
    : `<p class="empty-log">No matching copilot memory.</p>`;
}

async function exportJsonEndpoint(endpoint, filenamePrefix, successMessage) {
  try {
    const response = await fetch(endpoint, { cache: "no-store" });
    const payload = await response.json();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${filenamePrefix}-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    els.controlFeedback.textContent = successMessage;
  } catch (error) {
    els.controlFeedback.textContent = `${successMessage} failed: ${error.message}`;
  }
}

function renderRemoteOps(remoteOps) {
  if (!remoteOps) return;
  renderLoginOptions(remoteOps);
  renderCentralStatus(remoteOps.commandCenter?.summary || {});
  renderConnectedDevices(remoteOps.sessions || []);
  renderPushAlerts(remoteOps.pushAlerts || []);
  renderEmergencyControls(remoteOps.emergencyControls || []);
  renderDeployment(remoteOps);
}

function renderLoginOptions(remoteOps) {
  if (!els.operatorRole.options.length) {
    els.operatorRole.innerHTML = Object.keys(remoteOps.roles || {}).map((role) => `<option value="${escapeHtml(role)}">${escapeHtml(role)}</option>`).join("");
    els.deviceType.innerHTML = (remoteOps.supportedDevices || []).map((device) => `<option value="${escapeHtml(device)}">${escapeHtml(device)}</option>`).join("");
    els.deploymentMode.innerHTML = (remoteOps.deploymentModes || []).map((mode) => `<option value="${escapeHtml(mode)}">${escapeHtml(mode)}</option>`).join("");
  }
  els.deploymentMode.value = remoteOps.deploymentMode;
}

function renderCentralStatus(summary) {
  els.centralStatus.innerHTML = Object.entries(summary).map(([key, value]) => `
    <article class="panel summary-card ${escapeHtml(value)}">
      <p class="panel-label">${escapeHtml(key)}</p>
      <h3>${escapeHtml(statusText(value))}</h3>
    </article>
  `).join("");
}

function renderConnectedDevices(sessions) {
  els.connectedDevices.innerHTML = sessions.length
    ? sessions.map((session) => `<div class="history-entry"><strong>${escapeHtml(session.operatorName)} · ${escapeHtml(session.role)}</strong><span>${escapeHtml(session.deviceType)}${session.activeControlSession ? " · Active" : ""}</span><p>Last activity ${escapeHtml(new Date(session.lastActivity).toLocaleTimeString())}</p></div>`).join("")
    : `<p class="empty-log">No authenticated remote devices.</p>`;
}

function renderPushAlerts(alerts) {
  els.pushAlerts.innerHTML = alerts.length
    ? alerts.map((alert) => `<article class="diagnostic-card ${escapeHtml(alert.severity)}" data-alert='${escapeHtml(JSON.stringify(alert))}'><div><strong>${escapeHtml(alert.message)}</strong><span>${escapeHtml(alert.severity)}</span></div>${alert.requiresAcknowledgment ? "<button type=\"button\" data-ack-alert>Acknowledge</button>" : ""}</article>`).join("")
    : `<p class="empty-log">No push alerts.</p>`;
}

function renderEmergencyControls(labels) {
  els.emergencyControls.innerHTML = labels.map((label) => {
    const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    return `<button type="button" data-quick-action="${escapeHtml(id)}">${escapeHtml(label)}</button>`;
  }).join("");
}

function renderDeployment(remoteOps) {
  els.discoveryStatus.innerHTML = `
    <div><strong>${escapeHtml(remoteOps.discovery?.localHost || "Local host")}</strong><span>${escapeHtml(remoteOps.discovery?.mode || "placeholder")}</span></div>
    <p>${escapeHtml(remoteOps.discovery?.message || "Discovery unavailable")}</p>
    <p><b>Offline fallback:</b> ${remoteOps.offlineFallback?.localDashboardFunctions ? "Local dashboard and alerts remain available." : "Unavailable"}</p>
  `;
}

function renderRunbook(runbook) {
  if (!runbook) return;

  els.toggleRehearsal.textContent = runbook.rehearsalMode ? "Disable Rehearsal Mode" : "Enable Rehearsal Mode";
  els.toggleRehearsal.dataset.enabled = String(runbook.rehearsalMode);

  els.workflowPresets.innerHTML = Object.entries(runbook.presets || {}).map(([id, preset]) => `
    <button type="button" data-runbook-preset="${escapeHtml(id)}">${escapeHtml(preset.label)}</button>
  `).join("");

  els.runbookStages.innerHTML = (runbook.stages || []).map((stage) => {
    const active = stage.id === runbook.activeStageId;
    return `
      <article class="panel runbook-card ${active ? "active" : ""}">
        <div class="runbook-card-head">
          <div>
            <p class="panel-label">${escapeHtml(stage.assignedOperator || "Operator")}</p>
            <h3>${escapeHtml(stage.name)}</h3>
          </div>
          <span class="status-pill">${escapeHtml(active ? "Active" : stage.status)}</span>
        </div>
        <p class="muted"><b>Systems:</b> ${escapeHtml((stage.requiredSystems || []).join(", "))}</p>
        <div class="runbook-block">
          <strong>Checklist</strong>
          <ul>${(stage.checklist || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div class="runbook-block">
          <strong>Recommended actions</strong>
          <ul>${(stage.recommendedActions || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <p class="activity-time">Status: ${escapeHtml(stage.status)}${stage.notes ? ` · ${escapeHtml(stage.notes)}` : ""}</p>
        <div class="stage-actions">
          <button type="button" data-stage-id="${escapeHtml(stage.id)}" data-stage-status="active">Mark Active</button>
          <button type="button" data-stage-id="${escapeHtml(stage.id)}" data-stage-status="complete">Complete</button>
        </div>
      </article>
    `;
  }).join("");

  els.recurringIssues.innerHTML = (runbook.recurringIssues || []).length
    ? runbook.recurringIssues.map((issue) => `<div class="history-entry"><strong>${escapeHtml(issue.message)}</strong><span>${escapeHtml(issue.severity)} · ${escapeHtml(issue.group)}</span></div>`).join("")
    : `<p class="empty-log">No recurring service patterns detected yet.</p>`;

  els.handoffNotes.innerHTML = (runbook.handoffNotes || []).length
    ? runbook.handoffNotes.map((note) => `
      <div class="history-entry">
        <strong>${escapeHtml(new Date(note.timestamp).toLocaleTimeString())}</strong>
        <p><b>Happened:</b> ${escapeHtml(note.whatHappened || "None noted")}</p>
        <p><b>Fixed:</b> ${escapeHtml(note.whatWasFixed || "None noted")}</p>
        <p><b>Needs attention:</b> ${escapeHtml(note.needsAttention || "None noted")}</p>
      </div>
    `).join("")
    : `<p class="empty-log">No handoff notes yet.</p>`;

  els.productionCalendar.innerHTML = (runbook.productionCalendar || []).map((event) => `
    <div><strong>${escapeHtml(event.name || event)}</strong><span>${escapeHtml(event.status || "placeholder")}</span></div>
  `).join("");

  els.futureModules.innerHTML = (runbook.futureModules || []).map((module) => `
    <div><strong>${escapeHtml(module)}</strong><span>future</span></div>
  `).join("");
}

async function runWorkflowPreset(button) {
  button.disabled = true;
  try {
    const response = await fetch("/runbook/preset", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: button.dataset.runbookPreset })
    });
    const payload = await response.json();
    if (!payload.ok) {
      els.controlFeedback.textContent = payload.error || "Workflow preset failed.";
      return;
    }
    const actions = (payload.suggestedActions || []).map((item) => item.action).slice(0, 3).join("; ");
    els.controlFeedback.textContent = `${payload.preset.label} prepared. Suggested checks: ${actions}.`;
    renderRunbook(payload.runbook);
  } catch (error) {
    els.controlFeedback.textContent = `Workflow preset failed: ${error.message}`;
  } finally {
    button.disabled = false;
    refreshStatus();
  }
}

async function updateRunbookStage(button) {
  button.disabled = true;
  try {
    const response = await fetch("/runbook/stage", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        stageId: button.dataset.stageId,
        status: button.dataset.stageStatus
      })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.ok
      ? `${payload.stage.name} marked ${payload.stage.status}.`
      : payload.error || "Stage update failed.";
    if (payload.runbook) {
      renderRunbook(payload.runbook);
    }
  } catch (error) {
    els.controlFeedback.textContent = `Stage update failed: ${error.message}`;
  } finally {
    button.disabled = false;
    refreshStatus();
  }
}

async function toggleRehearsalMode() {
  const nextEnabled = els.toggleRehearsal.dataset.enabled !== "true";
  const confirmed = nextEnabled
    ? window.confirm("Enable Rehearsal Mode?\n\nWorkflow testing will be labeled as rehearsal and will not affect live systems.")
    : true;
  if (!confirmed) {
    els.controlFeedback.textContent = "Rehearsal Mode was not enabled.";
    return;
  }

  els.toggleRehearsal.disabled = true;
  try {
    const response = await fetch("/runbook/rehearsal-mode", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ enabled: nextEnabled })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.ok
      ? `Rehearsal Mode ${payload.rehearsalMode ? "enabled" : "disabled"}.`
      : payload.error || "Rehearsal Mode update failed.";
    if (payload.runbook) {
      renderRunbook(payload.runbook);
    }
  } catch (error) {
    els.controlFeedback.textContent = `Rehearsal Mode update failed: ${error.message}`;
  } finally {
    els.toggleRehearsal.disabled = false;
    refreshStatus();
  }
}

async function saveHandoffNote() {
  els.saveHandoffNote.disabled = true;
  try {
    const response = await fetch("/handoff-notes", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        whatHappened: els.handoffHappened.value,
        whatWasFixed: els.handoffFixed.value,
        needsAttention: els.handoffAttention.value
      })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.ok ? "Handoff note saved." : payload.error || "Handoff note failed.";
    if (payload.ok) {
      els.handoffHappened.value = "";
      els.handoffFixed.value = "";
      els.handoffAttention.value = "";
      refreshStatus();
    }
  } catch (error) {
    els.controlFeedback.textContent = `Handoff note failed: ${error.message}`;
  } finally {
    els.saveHandoffNote.disabled = false;
  }
}

async function exportSundayReport() {
  try {
    const response = await fetch("/sunday-service-report", { cache: "no-store" });
    const report = await response.json();
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `restoration-sunday-service-report-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    els.controlFeedback.textContent = "Sunday Service Report exported.";
  } catch (error) {
    els.controlFeedback.textContent = `Sunday Service Report export failed: ${error.message}`;
  }
}

async function sendVmixCommand(button) {
  const requiresConfirm = button.dataset.vmixConfirm === "true";
  const name = button.dataset.vmixName;
  if (requiresConfirm && !window.confirm(`Confirm vMix action:\n\n${name}\n\nNo automatic stream stopping, scene switching, or muting is allowed without this approval.`)) {
    els.controlFeedback.textContent = `${name} cancelled.`;
    return;
  }

  button.disabled = true;
  try {
    const response = await fetch(button.dataset.vmixCommand, {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        operatorConfirmed: requiresConfirm,
        confirmation: button.dataset.vmixId
      })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.command?.message || `${name} sent.`;
    renderCommandLog(payload.commandLog || []);
  } catch (error) {
    els.controlFeedback.textContent = `${name} failed: ${error.message}`;
  } finally {
    button.disabled = false;
    refreshStatus();
  }
}

async function setServiceMode() {
  try {
    await fetch("/service-mode", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode: els.serviceMode.value })
    });
    els.controlFeedback.textContent = `Service mode set to ${els.serviceMode.value}.`;
    refreshStatus();
  } catch (error) {
    els.controlFeedback.textContent = `Service mode failed: ${error.message}`;
  }
}

async function runQuickAction(button) {
  try {
    const response = await fetch("/quick-action", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: button.dataset.quickAction })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.ok ? `${payload.action} logged.` : payload.error;
    refreshStatus();
  } catch (error) {
    els.controlFeedback.textContent = `Quick action failed: ${error.message}`;
  }
}

function renderLivestream(livestream, summary, alerts) {
  if (!livestream) {
    return;
  }

  renderSynchronizedSummary(summary || {});
  setIndicator(els.liveIndicator, livestream.status.live ? "LIVE" : "Offline", livestream.status.live ? "normal" : "critical");
  setIndicator(els.recordingIndicator, livestream.status.recording ? "Recording" : "Stopped", livestream.status.recording ? "normal" : "unknown");
  setIndicator(els.streamHealthIndicator, statusText(livestream.status.streamHealth), livestream.status.streamHealth);
  setIndicator(els.streamAudioIndicator, statusText(livestream.status.audioHealth), livestream.status.audioHealth);
  setIndicator(els.networkHealthIndicator, statusText(livestream.status.networkHealth), livestream.status.networkHealth);

  els.vmixStatus.innerHTML = `
    <div><strong>API</strong><span>${livestream.vmix.connected ? "connected" : "unknown"}</span></div>
    <p><b>Preset:</b> ${escapeHtml(livestream.vmix.activePreset || "Unavailable")}</p>
    <p><b>Active input:</b> ${escapeHtml(livestream.vmix.activeInput?.title || "Unavailable")}</p>
    <p><b>Active audio bus:</b> ${escapeHtml(livestream.vmix.activeAudioBus || "Unavailable")}</p>
    <p><b>CPU:</b> ${escapeHtml(livestream.vmix.cpuUsagePercent ?? "--")}% · <b>Dropped:</b> ${escapeHtml(livestream.vmix.droppedFrames ?? "--")} · <b>Bitrate:</b> ${escapeHtml(livestream.vmix.bitrateKbps ?? "--")} kbps</p>
    <p><b>Duration:</b> ${escapeHtml(livestream.vmix.streamDuration || "Unavailable")}</p>
  `;

  const diagnostics = [...(livestream.diagnostics || []), ...(livestream.issues || []).map((issue) => issue.message)];
  els.streamDiagnostics.innerHTML = diagnostics.length
    ? diagnostics.map((item) => `<article class="diagnostic-card warning"><p>${escapeHtml(item)}</p></article>`).join("")
    : `<p class="empty-log">No stream diagnostics active.</p>`;

  renderServiceModes(livestream.serviceModes || [], livestream.serviceMode);
  renderQuickActions(livestream.quickActions || {});
  renderCriticalAlerts(alerts);
  renderProductionTimeline(livestream.timeline || []);
}

function renderSynchronizedSummary(summary) {
  els.syncSummary.innerHTML = Object.entries(summary).map(([key, value]) => `
    <article class="panel summary-card ${escapeHtml(value)}">
      <p class="panel-label">${escapeHtml(key)}</p>
      <h3>${escapeHtml(statusText(value))}</h3>
    </article>
  `).join("");
}

function setIndicator(element, text, state) {
  element.textContent = text;
  element.parentElement.className = `panel indicator-card ${escapeHtml(state || "unknown")}`;
}

function renderServiceModes(modes, selected) {
  if (!els.serviceMode.options.length) {
    els.serviceMode.innerHTML = modes.map((mode) => `<option value="${escapeHtml(mode)}">${escapeHtml(mode)}</option>`).join("");
  }
  els.serviceMode.value = selected || modes[0] || "";
}

function renderQuickActions(actions) {
  els.quickActions.innerHTML = Object.entries(actions).map(([id, label]) => `
    <button type="button" data-quick-action="${escapeHtml(id)}">${escapeHtml(label)}</button>
  `).join("");
}

function renderCriticalAlerts(alerts) {
  const critical = alerts.filter((alert) => alert.severity === "critical");
  els.criticalAlerts.innerHTML = critical.length
    ? critical.map((alert) => `<article class="diagnostic-card critical"><strong>${escapeHtml(alert.message)}</strong></article>`).join("")
    : `<p class="empty-log">No critical alerts.</p>`;
}

function renderProductionTimeline(items) {
  els.productionTimeline.innerHTML = items.length
    ? items.map((item) => `<div class="timeline-entry"><span>${escapeHtml(new Date(item.timestamp).toLocaleTimeString())}</span><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.detail)}</p></div>`).join("")
    : `<p class="empty-log">No production events yet.</p>`;
}

function renderSignalChain(signalChain) {
  if (!signalChain) {
    return;
  }

  const profile = signalChain.x32?.profile || {};
  const channels = (profile.channels || []).map((channel) => `${channel.number}: ${channel.name}`).join(", ");
  const buses = (profile.buses || []).map((bus) => `${bus.numbers.join("/")}: ${bus.name}`).join(", ");
  els.x32Profile.innerHTML = `
    <div><strong>${escapeHtml(profile.name || "X32 profile")}</strong><span>${signalChain.x32?.status || "unknown"}</span></div>
    <p>${escapeHtml(profile.workflow || "X32 production workflow")}</p>
    <p><b>Channels:</b> ${escapeHtml(channels)}</p>
    <p><b>Buses:</b> ${escapeHtml(buses)}</p>
    <p><b>Dante card:</b> ${profile.danteCardConnected ? "Connected in profile" : "Not configured"}</p>
  `;

  els.signalChainChecks.innerHTML = (signalChain.checks || []).map((check) => `
    <div class="chain-check ${escapeHtml(check.status)}">
      <div>
        <strong>${escapeHtml(check.label)}</strong>
        <span>${escapeHtml(statusText(check.status))}</span>
      </div>
      <p>${escapeHtml(check.detail)}</p>
    </div>
  `).join("");
}

function statusText(status) {
  if (status === "connected") {
    return "Connected";
  }
  if (status === "warning") {
    return "Warning";
  }
  if (status === "critical") {
    return "Critical";
  }
  return "Unknown";
}

function renderDiagnostics(diagnostics) {
  if (!diagnostics) {
    return;
  }
  renderDiagnosticIssues(diagnostics.issues || []);
  renderAiSuggestions(diagnostics.suggestions || []);
  renderIssueHistory(diagnostics.history || []);
  renderTimeline(diagnostics.timeline || []);
}

function renderDiagnosticIssues(issues) {
  if (!issues.length) {
    els.diagnosticIssues.innerHTML = `<article class="diagnostic-card info"><div><strong>No active diagnostic issues</strong><span>INFO</span></div><p>Continue monitoring and document operator observations as needed.</p></article>`;
    return;
  }

  els.diagnosticIssues.innerHTML = issues.map((issue) => `
    <article class="diagnostic-card ${escapeHtml(issue.severity.toLowerCase())}">
      <div>
        <strong>${escapeHtml(issue.issueDetected)}</strong>
        <span>${escapeHtml(issue.severity)}</span>
      </div>
      <p>${escapeHtml(issue.source)} · ${escapeHtml(issue.group)}</p>
      <p><b>Likely cause:</b> ${escapeHtml(issue.probableCause)}</p>
      <ul>${(issue.recommendedSteps || []).map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderAiSuggestions(suggestions) {
  els.aiSuggestions.innerHTML = suggestions.map((suggestion) => `<p>${escapeHtml(suggestion)}</p>`).join("");
}

function renderIssueHistory(items) {
  if (!items.length) {
    els.issueHistory.innerHTML = `<p class="empty-log">No issue history yet.</p>`;
    return;
  }
  els.issueHistory.innerHTML = items.map((item) => `
    <div class="history-entry">
      <strong>${escapeHtml(item.group)} · ${escapeHtml(item.issueDetected)}</strong>
      <span>${escapeHtml(item.severity)} · ${escapeHtml(item.occurrences)}x</span>
      <p>${escapeHtml(item.source)} · ${escapeHtml(item.probableCause)}</p>
    </div>
  `).join("");
}

function renderTimeline(items) {
  if (!items.length) {
    els.incidentTimeline.innerHTML = `<p class="empty-log">No timeline events yet.</p>`;
    return;
  }
  els.incidentTimeline.innerHTML = items.map((item) => `
    <div class="timeline-entry">
      <span>${escapeHtml(new Date(item.timestamp).toLocaleTimeString())}</span>
      <strong>${escapeHtml(item.title)}</strong>
      <p>${escapeHtml(item.detail || "")}</p>
    </div>
  `).join("");
}

async function saveOperatorNote() {
  const text = els.operatorNote.value.trim();
  if (!text) {
    els.controlFeedback.textContent = "Operator note is empty.";
    return;
  }
  els.saveOperatorNote.disabled = true;
  try {
    const response = await fetch("/operator-notes", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.ok ? "Operator note saved." : payload.error || "Operator note failed.";
    if (payload.ok) {
      els.operatorNote.value = "";
    }
  } catch (error) {
    els.controlFeedback.textContent = `Operator note failed: ${error.message}`;
  } finally {
    els.saveOperatorNote.disabled = false;
    refreshStatus();
  }
}

async function searchIssues() {
  try {
    const response = await fetch(`/issues/search?q=${encodeURIComponent(els.issueSearch.value)}`, { cache: "no-store" });
    const payload = await response.json();
    renderIssueHistory(payload.items || []);
  } catch (error) {
    els.issueHistory.innerHTML = `<p class="empty-log">${escapeHtml(error.message)}</p>`;
  }
}

async function exportServiceReport() {
  try {
    const response = await fetch("/service-report", { cache: "no-store" });
    const report = await response.json();
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `restoration-service-report-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    els.controlFeedback.textContent = "Service report exported.";
  } catch (error) {
    els.controlFeedback.textContent = `Service report export failed: ${error.message}`;
  }
}

async function toggleAutoSafe() {
  const enabling = els.autoSafeToggle.dataset.nextMode === "active";
  let confirmed = true;

  if (enabling) {
    confirmed = window.confirm("Enable Auto-Safe Mode?\n\nOnly clipping protection is allowed.\nMaximum automatic adjustment is -1 dB per action and -3 dB per 60 seconds.\nNo EQ, compression, plugins, sends, routing, automation, playback, or Waves changes will be made.");
  }

  if (!confirmed) {
    els.controlFeedback.textContent = "Auto-Safe was not enabled. Operator confirmation was cancelled.";
    return;
  }

  els.autoSafeToggle.disabled = true;
  try {
    const response = await fetch("/auto-safe/mode", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        enabled: enabling,
        operatorConfirmed: enabling,
        confirmation: enabling ? "enable-auto-safe" : "disable-auto-safe"
      })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.error || `Auto-Safe ${enabling ? "enabled" : "disabled"}.`;
  } catch (error) {
    els.controlFeedback.textContent = `Auto-Safe mode change failed: ${error.message}`;
  } finally {
    els.autoSafeToggle.disabled = false;
    refreshStatus();
  }
}

async function saveAutoSafeConfig() {
  els.saveAutoSafeConfig.disabled = true;
  try {
    const response = await fetch("/auto-safe/config", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        clippingThresholdDbfs: Number(els.clippingThreshold.value),
        cooldownMs: Number(els.cooldownSeconds.value) * 1000,
        maxAdjustments: Number(els.maxAdjustments.value)
      })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.ok ? "Auto-Safe thresholds saved." : "Auto-Safe threshold update failed.";
  } catch (error) {
    els.controlFeedback.textContent = `Auto-Safe threshold update failed: ${error.message}`;
  } finally {
    els.saveAutoSafeConfig.disabled = false;
    refreshStatus();
  }
}

async function emergencyRestore() {
  const confirmed = window.confirm("Emergency Restore Auto-Safe changes?\n\nThis is operator-confirmed and will only restore tracked Auto-Safe volume corrections. It will not change plugins, EQ, compression, sends, routing, playback, or Waves plugins.");
  if (!confirmed) {
    els.controlFeedback.textContent = "Emergency Restore cancelled.";
    return;
  }

  els.emergencyRestore.disabled = true;
  try {
    const response = await fetch("/auto-safe/emergency-restore", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        operatorConfirmed: true,
        confirmation: "emergency-restore"
      })
    });
    const payload = await response.json();
    els.controlFeedback.textContent = payload.action?.message || "Emergency Restore requested.";
    renderCommandLog(payload.commandLog || []);
  } catch (error) {
    els.controlFeedback.textContent = `Emergency Restore failed: ${error.message}`;
  } finally {
    els.emergencyRestore.disabled = false;
    refreshStatus();
  }
}

function renderAutoSafe(autoSafe) {
  if (!autoSafe) {
    return;
  }

  const modeLabel = autoSafe.mode === "active" ? "Auto-Safe ACTIVE" : autoSafe.mode === "locked" ? "Auto-Safe LOCKED" : "Auto-Safe OFF";
  els.autoSafeMode.textContent = modeLabel;
  els.autoSafeBadge.textContent = autoSafe.mode.toUpperCase();
  els.autoSafeBadge.className = `status-pill auto-safe-badge ${escapeHtml(autoSafe.mode)}`;
  els.autoSafeToggle.textContent = autoSafe.mode === "active" ? "Disable Auto-Safe" : "Enable Auto-Safe";
  els.autoSafeToggle.dataset.nextMode = autoSafe.mode === "active" ? "off" : "active";
  els.autoSafeToggle.disabled = autoSafe.mode === "locked";
  els.autoSafeDetail.textContent = autoSafe.mode === "locked"
    ? autoSafe.lockedReason || "Auto-Safe is locked. Operator intervention required."
    : "Only clipping can trigger tiny protected volume corrections.";
  els.autoSafeCooldown.textContent = `${Math.ceil((autoSafe.cooldownRemainingMs || 0) / 1000)}s`;

  els.clippingThreshold.value = autoSafe.config.clippingThresholdDbfs;
  els.cooldownSeconds.value = Math.round(autoSafe.config.cooldownMs / 1000);
  els.maxAdjustments.value = autoSafe.config.maxAdjustments;

  renderAutoSafeSources(autoSafe.sources || []);
  renderAutoActionHistory(autoSafe.actionHistory || []);
}

function renderAutoSafeSources(sources) {
  if (!sources.length) {
    els.autoSafeSources.innerHTML = "";
    return;
  }

  els.autoSafeSources.innerHTML = sources.map((source) => {
    const level = typeof source.levelDbfs === "number" ? `${source.levelDbfs.toFixed(1)} dBFS` : "-- dBFS";
    const state = source.clipping ? "critical" : "normal";
    return `
      <article class="panel source-card ${state}">
        <div class="source-head">
          <div>
            <p class="panel-label">${escapeHtml(source.label)}</p>
            <h3>${source.clipping ? "Clipping" : "Protected"}</h3>
          </div>
          <span class="status-pill">${source.clipping ? "Critical" : "Normal"}</span>
        </div>
        <div class="level-row">
          <span>${escapeHtml(level)}</span>
          <span>${escapeHtml(`${source.adjustmentsInWindow} / 3 in window`)}</span>
        </div>
        <div class="meter audio-meter">
          <span style="width: ${Math.max(0, Math.min(100, source.levelPercent || 0))}%"></span>
        </div>
        <p class="activity-time">Tracked change: ${escapeHtml(source.adjustmentTotalDb)} dB</p>
      </article>
    `;
  }).join("");
}

function renderAutoActionHistory(entries) {
  if (!entries.length) {
    els.autoActionHistory.innerHTML = `<p class="empty-log">No Auto-Safe actions yet.</p>`;
    return;
  }

  els.autoActionHistory.innerHTML = entries.map((entry) => {
    return `
      <div class="log-entry ${entry.success ? "success" : "failure"}">
        <div>
          <strong>${escapeHtml(entry.source)}</strong>
          <span>${escapeHtml(new Date(entry.timestamp).toLocaleTimeString())}</span>
        </div>
        <div>
          <span>${escapeHtml(entry.reason)}</span>
          <span>${escapeHtml(`${entry.adjustmentDb} dB`)}</span>
        </div>
        <p>${escapeHtml(entry.message || "")}</p>
      </div>
    `;
  }).join("");
}

async function sendLogicCommand(button) {
  const commandName = button.dataset.commandName;
  const commandId = button.dataset.commandId;
  const endpoint = button.dataset.command;
  const confirmed = window.confirm(`Confirm manual Logic command:\n\n${commandName}\n\nNo automatic changes will run.`);

  if (!confirmed) {
    els.controlFeedback.textContent = `${commandName} was not sent. Operator confirmation was cancelled.`;
    return;
  }

  button.disabled = true;
  els.controlFeedback.textContent = `Sending confirmed command: ${commandName}`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({
        operatorConfirmed: true,
        confirmation: commandId,
        commandName
      })
    });
    const payload = await response.json();

    els.controlFeedback.textContent = payload.command?.message || `${commandName} completed.`;
    renderCommandLog(payload.commandLog || []);
  } catch (error) {
    els.controlFeedback.textContent = `${commandName} failed to send: ${error.message}`;
  } finally {
    button.disabled = false;
    refreshStatus();
  }
}

async function approveRecommendation(button) {
  const recommendation = recommendationFromButton(button);
  const confirmed = window.confirm(`Approve recommended fix:\n\n${recommendation.suggestedAction}\n\nAuto changes are OFF. Operator approval is required.`);

  if (!confirmed) {
    els.controlFeedback.textContent = `Recommendation was not approved: ${recommendation.suggestedAction}`;
    return;
  }

  button.disabled = true;

  try {
    if (recommendation.approveEndpoint) {
      const response = await fetch(recommendation.approveEndpoint, {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          operatorConfirmed: true,
          confirmation: recommendation.confirmation,
          commandName: recommendation.approvalCommandName,
          repetitions: recommendation.approvalRepetitions,
          recommendation
        })
      });
      const payload = await response.json();
      els.controlFeedback.textContent = payload.command?.message || `Approved: ${recommendation.suggestedAction}`;
      renderCommandLog(payload.commandLog || []);
    } else {
      const response = await fetch("/recommendations/approve", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          ...recommendation,
          operatorConfirmed: true
        })
      });
      const payload = await response.json();
      els.controlFeedback.textContent = `Approved advisory fix: ${recommendation.suggestedAction}`;
      renderCommandLog(payload.commandLog || []);
    }
  } catch (error) {
    els.controlFeedback.textContent = `Recommendation approval failed: ${error.message}`;
  } finally {
    button.disabled = false;
    refreshStatus();
  }
}

async function dismissRecommendation(button) {
  const recommendation = recommendationFromButton(button);
  button.disabled = true;

  try {
    const response = await fetch("/recommendations/dismiss", {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(recommendation)
    });
    const payload = await response.json();
    els.controlFeedback.textContent = `Dismissed recommendation: ${recommendation.suggestedAction}`;
    renderCommandLog(payload.commandLog || []);
  } catch (error) {
    els.controlFeedback.textContent = `Dismiss failed: ${error.message}`;
  } finally {
    button.disabled = false;
    refreshStatus();
  }
}

function recommendationFromButton(button) {
  return JSON.parse(button.closest("[data-recommendation]").dataset.recommendation);
}

function renderRecommendations(items) {
  if (!items.length) {
    els.recommendations.innerHTML = `<article class="panel recommendation-card empty-recommendation"><p class="panel-label">Recommended Fixes</p><h3>No active recommendations</h3><p class="muted">The assistant will suggest operator-approved fixes when issues are detected.</p></article>`;
    return;
  }

  els.recommendations.innerHTML = items.map((item) => {
    const json = escapeHtml(JSON.stringify(item));
    return `
      <article class="panel recommendation-card ${escapeHtml(item.severity)}" data-recommendation="${json}">
        <div class="recommendation-head">
          <div>
            <p class="panel-label">${escapeHtml(item.issueDetected)}</p>
            <h3>${escapeHtml(item.suggestedAction)}</h3>
          </div>
          <span class="status-pill">${escapeHtml(item.severity)}</span>
        </div>
        <dl class="recommendation-meta">
          <div><dt>Source</dt><dd>${escapeHtml(item.source)}</dd></div>
          <div><dt>Timestamp</dt><dd>${escapeHtml(new Date(item.timestamp).toLocaleTimeString())}</dd></div>
        </dl>
        <div class="recommendation-actions">
          <button type="button" data-approve-recommendation>Approve Fix</button>
          <button type="button" data-dismiss-recommendation>Dismiss</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderCommandLog(entries) {
  if (!entries.length) {
    els.commandLog.innerHTML = `<p class="empty-log">No commands sent yet.</p>`;
    return;
  }

  els.commandLog.innerHTML = entries.map((entry) => {
    const result = entry.success ? "Success" : "Failure";
    const confirmed = entry.operatorConfirmed ? "Confirmed" : "Not confirmed";
    const recommendation = entry.recommendation
      ? `<p class="log-recommendation">${escapeHtml(entry.recommendation.operatorAction || "recommendation")}: ${escapeHtml(entry.recommendation.suggestedAction || entry.recommendation.id)}</p>`
      : "";
    return `
      <div class="log-entry ${entry.success ? "success" : "failure"}">
        <div>
          <strong>${escapeHtml(entry.commandName)}</strong>
          <span>${escapeHtml(new Date(entry.timeSent).toLocaleTimeString())}</span>
        </div>
        <div>
          <span>${escapeHtml(result)}</span>
          <span>${escapeHtml(confirmed)}</span>
        </div>
        <p>${escapeHtml(entry.message || "")}</p>
        ${recommendation}
      </div>
    `;
  }).join("");
}

function renderAudioSources(sources) {
  if (!sources.length) {
    els.audioSources.innerHTML = `<article class="panel source-card unavailable"><p class="panel-label">No audio sources</p><h3>Unavailable</h3></article>`;
    return;
  }

  els.audioSources.innerHTML = sources.map((source) => {
    const level = typeof source.levelDbfs === "number" ? `${source.levelDbfs.toFixed(1)} dBFS` : "-- dBFS";
    const peak = typeof source.peakDbfs === "number" && Number.isFinite(source.peakDbfs)
      ? `${source.peakDbfs.toFixed(1)} dBFS peak`
      : "No peak yet";
    const lastActivity = source.lastActivityAt
      ? `Last activity ${new Date(source.lastActivityAt).toLocaleTimeString()}`
      : "No activity detected";
    const issue = source.issue || "Signal is inside the safe monitoring range.";

    return `
      <article class="panel source-card ${escapeHtml(source.state)}">
        <div class="source-head">
          <div>
            <p class="panel-label">${escapeHtml(source.label)}</p>
            <h3>${escapeHtml(source.status)}</h3>
          </div>
          <span class="status-pill">${escapeHtml(statusLabel(source.state))}</span>
        </div>
        <div class="level-row">
          <span>${escapeHtml(level)}</span>
          <span>${escapeHtml(peak)}</span>
        </div>
        <div class="meter audio-meter">
          <span style="width: ${Math.max(0, Math.min(100, source.levelPercent || 0))}%"></span>
        </div>
        <p class="muted">${escapeHtml(issue)}</p>
        <p class="activity-time">${escapeHtml(lastActivity)}</p>
      </article>
    `;
  }).join("");
}

function statusLabel(state) {
  if (state === "critical") {
    return "Critical";
  }
  if (state === "warning") {
    return "Warning";
  }
  if (state === "unavailable") {
    return "Unavailable";
  }
  return "Normal";
}

function setMeter(label, bar, value, hotThreshold) {
  label.textContent = `${value.toFixed(1)}%`;
  bar.style.width = `${Math.min(100, Math.max(0, value))}%`;
  bar.classList.toggle("hot", value > hotThreshold);
}

function renderAlerts(alerts) {
  if (!alerts.length) {
    els.alerts.innerHTML = "";
    return;
  }

  const adaptive = latestStatus ? buildAdaptiveIntelligence(latestStatus) : null;
  const alertItems = adaptive?.incidents?.length ? adaptive.incidents : alerts.map((alert) => ({
    title: alert.message,
    severity: alert.severity,
    rootCause: alert.id,
    suppressedCount: 0
  }));
  const critical = alertItems.filter((alert) => alert.severity === "critical");
  const warning = alertItems.filter((alert) => alert.severity === "warning");
  els.alerts.innerHTML = `
    <details class="global-alert-group critical" ${critical.length ? "open" : ""}>
      <summary>Critical parent incidents <span>${critical.length}</span></summary>
      ${critical.map((alert) => `<div class="alert critical">${escapeHtml(alert.title)}${alert.suppressedCount ? ` · ${alert.suppressedCount} downstream grouped` : ""}</div>`).join("") || `<p class="empty-log">None</p>`}
    </details>
    <details class="global-alert-group warning" ${!critical.length && warning.length ? "open" : ""}>
      <summary>Warning parent incidents <span>${warning.length}</span></summary>
      ${warning.map((alert) => `<div class="alert warning">${escapeHtml(alert.title)}${alert.suppressedCount ? ` · ${alert.suppressedCount} downstream grouped` : ""}</div>`).join("") || `<p class="empty-log">None</p>`}
    </details>
  `;
}

function renderDevices(container, devices) {
  if (!devices.length) {
    container.innerHTML = `<li>No devices reported</li>`;
    return;
  }

  container.innerHTML = devices.map((device) => `<li>${escapeHtml(device)}</li>`).join("");
}

function formatBytes(bytes) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let value = bytes;
  let index = 0;

  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }

  return `${value.toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#039;"
    }[char];
  });
}

initializeWorkspaces();
realTimeState.setWorkspaceSubscription(activeWorkspace);
realTimeState.start();
updateClockAndTimer();
restoreSession();
setInterval(updateClockAndTimer, 1000);

window.addEventListener("hashchange", () => {
  activeWorkspace = workspaceFromHash();
  renderWorkspaceNavigation();
  applyWorkspaceVisibility();
  realTimeState.setWorkspaceSubscription(activeWorkspace);
  if (latestStatus) renderActiveWorkspace(latestStatus);
});

document.addEventListener("visibilitychange", () => realTimeState.requestRefresh());

els.workspaceNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-workspace-target]");
  if (button) setWorkspace(button.dataset.workspaceTarget);
});

els.mobileWorkspaceSelect.addEventListener("change", () => setWorkspace(els.mobileWorkspaceSelect.value));
els.liveModeToggle.addEventListener("click", () => {
  liveModeEnabled = !liveModeEnabled;
  localStorage.setItem("rpsLiveMode", String(liveModeEnabled));
  document.body.classList.toggle("live-mode", liveModeEnabled);
  els.liveModeToggle.classList.toggle("active", liveModeEnabled);
});

document.querySelectorAll("[data-command]").forEach((button) => {
  button.addEventListener("click", () => sendLogicCommand(button));
});

els.autoSafeToggle.addEventListener("click", toggleAutoSafe);
els.saveAutoSafeConfig.addEventListener("click", saveAutoSafeConfig);
els.emergencyRestore.addEventListener("click", emergencyRestore);
els.saveOperatorNote.addEventListener("click", saveOperatorNote);
els.issueSearch.addEventListener("input", searchIssues);
els.exportServiceReport.addEventListener("click", exportServiceReport);
els.exportSundayReport.addEventListener("click", exportSundayReport);
els.exportBackup.addEventListener("click", () => exportJsonEndpoint("/backup/export", "restoration-backup", "Backup exported."));
els.exportDiagnostics.addEventListener("click", () => exportJsonEndpoint("/diagnostics-package", "restoration-diagnostics-package", "Diagnostics package exported."));
els.exportDocs.addEventListener("click", () => exportJsonEndpoint("/docs", "restoration-docs", "Documentation JSON exported."));
els.exportReview.addEventListener("click", () => exportJsonEndpoint("/end-of-service-review", "restoration-end-of-service-review", "End-of-Service Review exported."));
els.exportSundayReadiness.addEventListener("click", () => exportJsonEndpoint("/sunday-readiness-report", "restoration-sunday-readiness-report", "Sunday Readiness Report exported."));
els.exportAnalyticsReport.addEventListener("click", () => exportJsonEndpoint("/analytics/report", "restoration-production-analytics", "Analytics report exported."));
els.proposeChange.addEventListener("click", proposeGovernanceChange);
els.approveLatestChange.addEventListener("click", approveLatestGovernanceChange);
els.approveProductionDeployment.addEventListener("click", approveProductionDeployment);
els.scheduleMaintenance.addEventListener("click", scheduleMaintenanceWindow);
els.runRollback.addEventListener("click", runGovernanceRollback);
els.openIncident.addEventListener("click", openGovernanceIncident);
els.reviewLatestIncident.addEventListener("click", reviewLatestIncident);
els.acknowledgePolicy.addEventListener("click", acknowledgeGovernancePolicy);
els.applyRolloutStage.addEventListener("click", applyRolloutStage);
els.sendRolloutCommunication.addEventListener("click", sendRolloutCommunication);
els.saveRolloutReview.addEventListener("click", saveRolloutReview);
els.addImprovement.addEventListener("click", addRolloutImprovement);
els.generateReleaseNotes.addEventListener("click", generateSustainabilityReleaseNotes);
els.registerModule.addEventListener("click", registerSustainabilityModule);
els.saveChurchProfile.addEventListener("click", saveSustainabilityChurchProfile);
els.reportSupportIssue.addEventListener("click", reportSustainabilityIssue);
els.addKbEntry.addEventListener("click", addSustainabilityKbEntry);
els.askCopilot.addEventListener("click", () => askCopilot());
els.copilotMemorySearch.addEventListener("input", searchCopilotMemory);
els.trainingRole.addEventListener("change", renderTrainingGuide);
els.quickStartGuide.addEventListener("change", renderQuickStartGuide);
els.troubleshootingGuide.addEventListener("change", renderTroubleshootingGuide);
els.saveTrainingCheckoff.addEventListener("click", saveTrainingCheckoff);
els.toggleValidationMode.addEventListener("click", toggleValidationMode);
els.runValidation.addEventListener("click", runValidationWorkflow);
els.applyDeploymentProfile.addEventListener("click", applyDeploymentProfile);
els.toggleProductionLock.addEventListener("click", toggleProductionLock);
els.saveProductionNote.addEventListener("click", saveProductionNote);
els.archiveService.addEventListener("click", archiveService);
els.toggleSafeStartup.addEventListener("click", setSafeStartupMode);
els.toggleTrainingDemo.addEventListener("click", setTrainingDemoMode);
els.toggleTheme.addEventListener("click", setThemeMode);
els.toggleRehearsal.addEventListener("click", toggleRehearsalMode);
els.saveHandoffNote.addEventListener("click", saveHandoffNote);
els.serviceMode.addEventListener("change", setServiceMode);
els.loginButton.addEventListener("click", loginOperator);
els.operatorRole.addEventListener("change", () => {
  renderWorkspaceNavigation();
  applyWorkspaceVisibility();
});
els.deploymentMode.addEventListener("change", setDeploymentMode);
setInterval(() => heartbeat(false), 30000);

document.querySelectorAll("[data-vmix-command]").forEach((button) => {
  button.addEventListener("click", () => sendVmixCommand(button));
});

document.addEventListener("click", (event) => {
  const ackButton = event.target.closest("[data-ack-alert]");
  if (ackButton) {
    acknowledgeAlert(JSON.parse(ackButton.closest("[data-alert]").dataset.alert));
    return;
  }

  const quickActionButton = event.target.closest("[data-quick-action]");
  if (quickActionButton) {
    runQuickAction(quickActionButton);
    return;
  }

  const simulationButton = event.target.closest("[data-simulation-type]");
  if (simulationButton) {
    postSimpleToggle("/simulation/event", { type: simulationButton.dataset.simulationType }, "Simulation event injected.");
    return;
  }

  const trainingEventButton = event.target.closest("[data-training-event]");
  if (trainingEventButton) {
    postSimpleToggle("/training/event", {
      type: trainingEventButton.dataset.trainingEvent,
      volunteerName: els.volunteerName.value || "Training volunteer"
    }, "Training simulation added.");
    return;
  }

  const trainingExportButton = event.target.closest("[data-training-export]");
  if (trainingExportButton) {
    exportJsonEndpoint(`/training/export?type=${encodeURIComponent(trainingExportButton.dataset.trainingExport)}`, `restoration-${trainingExportButton.dataset.trainingExport}`, "Training SOP exported.");
    return;
  }

  const copilotPromptButton = event.target.closest("[data-copilot-prompt]");
  if (copilotPromptButton) {
    askCopilot(copilotPromptButton.dataset.copilotPrompt);
    return;
  }

  const copilotReportButton = event.target.closest("[data-copilot-report]");
  if (copilotReportButton) {
    askCopilot(`Generate ${copilotReportButton.dataset.copilotReport}`);
    return;
  }

  const fallbackButton = event.target.closest("[data-fallback-workflow]");
  if (fallbackButton) {
    postSimpleToggle("/fallback-workflow", { id: fallbackButton.dataset.fallbackWorkflow }, "Fallback workflow logged.");
    return;
  }

  const runbookPresetButton = event.target.closest("[data-runbook-preset]");
  if (runbookPresetButton) {
    runWorkflowPreset(runbookPresetButton);
    return;
  }

  const stageButton = event.target.closest("[data-stage-id]");
  if (stageButton) {
    updateRunbookStage(stageButton);
    return;
  }

  const approveButton = event.target.closest("[data-approve-recommendation]");
  if (approveButton) {
    approveRecommendation(approveButton);
    return;
  }

  const dismissButton = event.target.closest("[data-dismiss-recommendation]");
  if (dismissButton) {
    dismissRecommendation(dismissButton);
  }
});
