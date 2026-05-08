# Restoration Logic Live Assistant

**Restoration Production Suite** is now a local-first adaptive operational intelligence platform for Restoration Ministries production. It keeps all existing safety protections while adding calmer role/stage-aware focus, parent incident grouping, critical-path monitoring, trend analysis, reliability scoring, predictive warnings, and exportable reports.

Platform mode begins the long-term production transition. The current live app remains in `src/` and `public/` for stability, while workspace boundaries, shared contracts, developer tooling, deployment scripts, backup automation, observability docs, and readiness reports now live around it.

## Production Platform Layout

- `src/`: current Node helper service and API runtime.
- `public/`: current browser dashboard.
- `apps/backend`: backend workspace boundary for future route/service extraction.
- `apps/frontend`: frontend workspace boundary for future dashboard extraction.
- `packages/shared-types`: standard API, websocket, log, status, and safety contracts.
- `integrations`: future integration adapter standards.
- `services/monitoring`: future monitoring-service and watchdog boundary.
- `config`: local, church, and cloud profile templates.
- `scripts`: validation, smoke test, backup, release, and deployment helpers.
- `docs`: architecture, deployment, release, module standards, debt, and readiness reports.

## Features

- Detects whether Logic Pro is running.
- Exposes a local REST API at `http://localhost:5055/status`.
- Serves a simple local dashboard at `http://localhost:5055/`.
- Shows system CPU and memory usage.
- Reports CoreAudio device names from macOS system information when available.
- Reports sample rate when macOS exposes it for a listed audio device.
- Reports buffer size as unavailable unless a safe source is added later.
- Tracks live audio health for:
  - Logic input
  - Logic output
  - MainStage input, when available
  - Livestream output, when available
- Shows signal status, level meters, last activity timestamps, and normal/warning/critical states.
- Adds Manual Logic Controls dashboard buttons for selected-track, transport, and project commands.
- Requires explicit operator confirmation before any manual command is accepted.
- Keeps a command log with command name, time sent, success/failure, and confirmation status.
- Adds a Recommended Fixes panel with approve/dismiss actions.
- Adds Auto-Safe Mode, which is OFF by default and must be manually enabled.
- Tracks Auto-Safe sources: Lead vocal, BGV bus, Main output, and Stream output.
- Limits Auto-Safe to tiny clipping protection only:
  - `-1 dB` per action
  - `-3 dB` maximum within 60 seconds
  - 5 second cooldown before another action
  - lockout after 3 correction attempts
- Adds Emergency Restore for tracked Auto-Safe volume changes.
- Adds an advisory AI Diagnostics Assistant with likely causes, troubleshooting steps, operator notes, issue history, incident timeline, and service report export.
- Adds Dante / X32 Signal Chain awareness for the Restoration Ministries production layout.
- Adds Livestream Control & Health for vMix and stream diagnostics.
- Adds secure multi-device operations for Production PC, Church Mac mini, FOH laptop, iPad dashboard, and mobile web dashboard.
- Adds role-based session tracking: Admin, Audio Engineer, Stream Operator, Volunteer, View Only.
- Adds push-alert style acknowledgments and synchronized event logging.
- Adds a Sunday Service Runbook with workflow stages, one-click presets, rehearsal mode, volunteer handoff notes, recurring issue hints, production calendar placeholders, and a Sunday Service Report export.
- Adds Phase 11 reliability hardening: centralized error handling, watchdog status, Production Readiness Check, runtime cache, backups, restore/import, audit/error logs, rate limiting, optional API token middleware, Safe Startup Mode, Training/Demo Mode, and diagnostics package export.
- Adds Phase 12 controlled deployment tooling: Church Production, Rehearsal, Demo, and Safe Monitoring Only profiles; live production locks; fake rehearsal incidents; confidence score; emergency fallback workflows; shared production notes; archive/review; and historical analytics.
- Adds Phase 13 validation: automated health tests, integration tests, production incident tests, stress checks, recovery/backup/audit/mobile validation, operator simulation, deployment checklist, documentation validation, CI/CD placeholders, and Sunday Readiness Report.
- Adds Phase 14 Training Center: role-based guides, quick-start checklists, troubleshooting guides, fake training alerts, volunteer quizzes/checkoffs, SOP exports, video placeholders, onboarding workflow, certification tracking, and training history.
- Adds Phase 15 Production Analytics: historical metrics, trend analysis, AI operational insights, service comparison summaries, reliability scoring, predictive warnings, maintenance recommendations, lifecycle placeholders, heatmaps, admin insights, and analytics report export.
- Adds Operational Governance & Production Standards: role governance, permissions matrix, change management, deployment approval, maintenance windows, production lock policy, critical action policy, rollback workflows, incident management, post-incident reviews, audit review, accountability tracking, policy acknowledgments, compliance checklist, and future multi-campus governance placeholders.
- Adds Deployment Rollout Strategy: Lab Testing, Rehearsal Monitoring, Limited Live Monitoring, Assisted Live Operations, and Full Production Usage stages with success criteria, rollback plans, readiness checklists, volunteer onboarding, confidence/risk scoring, adoption metrics, go/no-go checks, rollout communications, post-service review, continuous improvement, and future church templates.
- Adds Platform Sustainability & Expansion Framework: platform identity, semantic versioning workflow, release notes generation, update management, module registration, church profiles, deployment templates, support tools, knowledge base management, roadmap placeholders, feature flags, cloud sync architecture, licensing placeholders, API portal planning, contributor standards, integration certification, mobile placeholders, and long-term maintenance planning.
- Adds Restoration Production Copilot: a local advisory conversational operations assistant with live context awareness, role-aware responses, guided troubleshooting, report generation, operational memory search, alert explanations, next-check workflows, and future voice assistant placeholders.
- Refactors the dashboard into workspace-based navigation with a lightweight Sunday Live Command Center, route-based workspace state, role-aware navigation visibility, lazy rendering for non-live workspaces, mobile workspace selection, and clearer separation between live operations, configuration, analytics, training, administration, reports, and settings.
- Adds centralized real-time state management with a single transport manager, shared event bus, route-aware subscriptions, stale-state detection, local critical-state caching, throttled rendering, state-change logging, and a developer diagnostics view for subscriptions, transport status, event throughput, and stale listeners.
- Refines Command Center live usability with a persistent operational status bar, compact severity-grouped alerts, collapsible alert sections, service clock/timer, focused Live Mode, denser cards, and improved mobile behavior.
- Adds Operational Visualization Layer with a Topology View workspace, live production flow map, status indicators, fault highlighting, route health diagnostics, alert overlays, expandable explanations, and future placeholders for PTZ, lighting, ProPresenter, and NDI routing.
- Adds Adaptive Operational Intelligence Layer with stage-aware views, role-aware layouts, parent incident grouping, downstream alert suppression, likely-root-cause prioritization, contextual recommended actions, critical-path monitoring, volunteer simplification, relevance scoring, and fatigue-reducing live focus behavior.
- Shows alerts for:
  - Logic Pro not running
  - CPU usage over 80%
  - Memory usage over 85%
  - Silence/dropout for 5 seconds
  - Clipping near 0 dBFS
  - Low signal below safe livestream level
  - High signal approaching clipping

## Requirements

- macOS
- Node.js 18 or newer
- Logic Pro, for live status detection

## Run

```bash
npm start
```

Then open:

- Dashboard: `http://localhost:5055/`
- API: `http://localhost:5055/status`

## GitHub And Mac Mini Deployment

This project is prepared for a private GitHub repository. Runtime files, logs, backups, local `.env` files, credentials, service account keys, and `node_modules` are excluded by `.gitignore`.

Deployment docs:

- `INSTALL.md`: install and local startup.
- `DEPLOYMENT.md`: private GitHub upload and Church Mac mini rollout.
- `ENVIRONMENT_SETUP.md`: safe `.env` setup and secret handling.
- `.env.example`: committed template only; copy to `.env` locally.
- `docs/reports/folder-structure-cleanup.md`: current structure review and future cleanup recommendations.

Startup helpers:

```bash
npm run start:dev
npm run start:prod
```

## Developer Workflow

```bash
npm run validate:env
npm run lint
npm run typecheck
npm test
npm run release:check
```

With the service running, validate live endpoints:

```bash
npm run test:smoke
```

Create a local platform backup:

```bash
npm run backup
```

Deployment helpers:

```bash
npm run deploy:church-local
npm run deploy:backup
npm run deploy:cloud
```

Key platform docs:

- [Architecture](docs/architecture.md)
- [Observability](docs/observability.md)
- [Deployment Guide](docs/deployment.md)
- [Release Management](docs/release-management.md)
- [Module and Plugin Standards](docs/plugin-standards.md)
- [Technical Debt Report](docs/reports/technical-debt.md)
- [Production Readiness Report](docs/reports/production-readiness.md)

## Manual Logic Controls

Phase 3 exposes these endpoints:

- `POST /logic/selected-track/volume-down`
- `POST /logic/selected-track/volume-up`
- `POST /logic/selected-track/mute`
- `POST /logic/selected-track/unmute`
- `POST /logic/play`
- `POST /logic/stop`
- `POST /logic/save`

Every endpoint requires operator confirmation in the request body:

```bash
curl -X POST http://localhost:5055/logic/save \
  -H "content-type: application/json" \
  -d '{"operatorConfirmed":true,"confirmation":"logic-save"}'
```

Requests without confirmation are blocked and logged as failures. Current handlers are safe placeholders with TODO comments in `src/server.js`; they do not send keystrokes, change Logic, adjust mixer levels, trigger plugins, or alter audio settings. A future phase can replace them with a tested AppleScript, Shortcuts, MIDI, or OSC bridge.

## Auto-Safe Mode

Auto-Safe is OFF by default. Enabling it requires operator confirmation from the dashboard or this endpoint:

```bash
curl -X POST http://localhost:5055/auto-safe/mode \
  -H "content-type: application/json" \
  -d '{"enabled":true,"operatorConfirmed":true,"confirmation":"enable-auto-safe"}'
```

Auto-Safe monitors these passive telemetry source IDs:

- `lead-vocal`
- `bgv-bus`
- `main-output`
- `stream-output`

Example telemetry:

```bash
curl -X POST http://localhost:5055/audio-levels \
  -H "content-type: application/json" \
  -d '{"id":"lead-vocal","levelDbfs":-0.5}'
```

Configurable settings:

- clipping threshold
- cooldown duration
- max adjustments, capped at 3

Hard limits cannot be loosened by configuration: Auto-Safe never exceeds `-1 dB` per action or `-3 dB` in 60 seconds, and it never mutes, changes plugins, EQ, compression, sends, routing, playback, automation, project saving, or Waves plugin settings.

Current Auto-Safe volume actions use safe placeholder handlers until a tested source-specific Logic/OSC/MIDI/Shortcuts bridge is configured. The protection policy, lockout, cooldown, and logging are implemented now; physical volume movement remains intentionally gated.

## AI Diagnostics Assistant

Phase 6 adds a local rule-based diagnostics engine backed by `data/knowledge-base.json`. It evaluates clipping, silence/dropouts, CPU overload, memory pressure, repeated Auto-Safe corrections, inactive sources, disconnected devices, and stream output problems.

Diagnostics are advisory only. They may suggest actions such as checking Dante routing, MainStage outputs, X32 stream sends, livestream bus compression, or Logic overload, but they do not execute changes.

Endpoints:

- `POST /operator-notes`
- `GET /issues/search?q=stream`
- `GET /service-report`

The service report includes alerts, corrections, operator actions, issue history, operator notes, and timestamps.

## Dante / X32 Signal Chain

Phase 7 adds the church-specific X32 profile:

- Channels 17-18: MainStage Mac
- Bus 3-4: vMix livestream
- Bus 9-10: Vocal bus
- Bus 11-12: Band mix
- Dante card connected in the production layout
- X32 feeds Logic / vMix production workflow

Read-only endpoints:

- `GET /x32/status`
- `GET /x32/channels`
- `GET /x32/buses`
- `GET /x32/routing`
- `POST /x32/ping`
- `GET /dante/status`
- `GET /dante/devices`
- `GET /dante/routes`

Direct X32 and Dante Controller integrations are placeholders until safe read-only APIs are configured. The assistant must not automatically change Dante routing, X32 routing, mutes, buses, or subscriptions.

## Livestream Control & Health

Phase 8 attempts to read vMix status from `VMIX_API_URL`, defaulting to `http://127.0.0.1:8088/api`.

vMix control endpoints:

- `POST /vmix/start-stream`
- `POST /vmix/stop-stream`
- `POST /vmix/start-recording`
- `POST /vmix/stop-recording`
- `POST /vmix/fade-black`
- `POST /vmix/audio-master-mute`

Stopping stream, fade to black, and master audio mute require operator confirmation. The assistant never automatically stops a stream, switches scenes, or mutes stream audio.

Additional workflow endpoints:

- `GET /vmix/status`
- `POST /service-mode`
- `POST /quick-action`

Future placeholders are included for Castr API, YouTube stream status, Facebook Live health, and OBS compatibility.

## Remote Operations

Phase 9 adds:

- `POST /auth/login`
- `POST /auth/logout`
- `POST /session/heartbeat`
- `GET /sessions`
- `POST /alerts/acknowledge`
- `POST /deployment-mode`
- `GET /discovery/status`

Admin login uses `RPS_ADMIN_PIN`; if unset, the development default is `change-me`. Deployments should set a strong local secret. Offline fallback remains local: dashboard, alerts, and guarded local controls continue without internet.

## Service Runbook

Phase 10 adds a guided Sunday workflow:

- Pre-Service Setup
- Sound Check
- Countdown
- Worship
- Offering
- Sermon
- Altar Call
- Closing
- Post-Service Shutdown

Each stage shows a checklist, assigned operator, required systems, recommended actions, status, and notes. Workflow presets prepare stage-specific suggestions for vMix, Logic, X32, MainStage, Dante, Castr, and recording, but they do not execute live-critical or destructive actions.

Runbook endpoints:

- `POST /runbook/preset`
- `POST /runbook/stage`
- `POST /runbook/rehearsal-mode`
- `POST /handoff-notes`
- `GET /sunday-service-report`

Rehearsal Mode labels workflow testing so volunteers can practice without affecting live systems. Future-ready placeholders are included for PTZ Camera Control, Lighting Control, ProPresenter, Lower Thirds Automation, Sermon Clip Generator, and AI Service Recap.

## Reliability Hardening

Phase 11 adds operational safety surfaces for real Sunday production:

- Production Readiness Check: `PASS`, `WARNING`, or `FAIL`
- Startup validation for Logic, vMix, X32 placeholder, Dante/CoreAudio, port, network, watchdog, and Safe Startup Mode
- Watchdog state for status API, passive audio monitor, vMix API, X32, Dante, and future websocket channel
- Runtime cache in `data/runtime/cache.json`
- Settings cache in `data/runtime/settings.json`
- Audit and error logs in `data/runtime/logs`
- Log rotation and cleanup
- Production-safe rate limiting
- Optional write-token middleware with `RPS_API_TOKEN`
- HTTPS support placeholder through `RPS_HTTPS_ENABLED`
- Deployment profiles: `Development`, `Church Local`, `Cloud Dashboard`
- Installer/setup wizard status placeholder
- Future-ready plugin/module architecture

Reliability endpoints:

- `GET /readiness`
- `GET /reliability/status`
- `POST /safe-startup-mode`
- `POST /training-demo-mode`
- `POST /settings/theme`
- `GET /backup/export`
- `POST /backup/import`
- `GET /diagnostics-package`
- `GET /docs`
- `GET /setup/status`

Safe Startup Mode is monitoring-only and blocks control endpoints. It does not change Logic, vMix, X32, Dante, routing, plugins, buses, mutes, scenes, or stream state.

## Controlled Live Deployment

Phase 12 prepares the suite for live deployment inside Restoration Ministries:

- Deployment profiles:
  - `Church Production`
  - `Rehearsal`
  - `Demo`
  - `Safe Monitoring Only`
- Environment configuration manager for Church Mac mini, Production PC, backup systems, and mobile dashboard devices
- Live Production Lock for critical actions
- Operator roles: FOH Audio, Stream Director, Media Team, Volunteer Viewer, Admin
- Rehearsal simulations for clipping, stream failure, Dante disconnect, and CPU overload
- Production confidence score based on system health, stream health, audio stability, network quality, and active alerts
- Production mode banner: LIVE, REHEARSAL, SAFE MODE, or DEMO
- Emergency fallback workflows
- Shared live production notes
- Service archive and End-of-Service Review export
- Historical analytics for recurring issues, stream trends, audio incidents, and response timing
- Future support for multiple churches, multi-campus mode, and centralized cloud dashboards

Phase 12 endpoints:

- `POST /deployment-profile`
- `POST /production-lock`
- `POST /simulation/event`
- `POST /production-notes`
- `POST /fallback-workflow`
- `POST /service-archive`
- `GET /service-archive`
- `GET /analytics`
- `GET /end-of-service-review`

## Production Validation

Phase 13 adds a comprehensive validation framework for operational trust:

- Automated health tests for Logic, vMix, X32, Dante, websocket placeholders, API, and local helper services
- Integration tests for stream workflow, audio monitoring, Auto-Safe, role permissions, and dashboard synchronization
- Simulated production incident tests for clipping, stream disconnect, no audio, Dante disconnect, high CPU, and helper failure
- Production Validation Mode
- One-click validation workflow
- Stress checks for dashboards, update flow, logging volume, and simultaneous alerts
- Reliability scoring for integration, stream, audio, network, and operator response timing
- Uptime tracking
- Recovery, backup, audit, mobile, and documentation validation
- Production deployment checklist
- Sunday Readiness Report
- Future-ready CI/CD placeholders

Phase 13 endpoints:

- `GET /validation/status`
- `POST /validation/mode`
- `POST /validation/run`
- `GET /sunday-readiness-report`

## Training Center

Phase 14 adds volunteer-friendly documentation and training:

- Role guides for Admin, FOH Audio, Stream Director, Media Team, and Volunteer Viewer
- Quick-start checklists for Sunday morning setup, sound check, livestream start, service monitoring, end service, and report export
- Troubleshooting SOPs for no audio, clipping, stream offline, dropped frames, Dante disconnect, Logic overload, vMix audio issue, and X32 unreachable
- Interactive training events for fake alerts, fake stream failure, fake audio clipping, and fake operator acknowledgment
- Volunteer checkoffs for alert acknowledgment, severity identification, runbook following, and Admin escalation
- Certification statuses: Not Started, In Training, Cleared for View Only, Cleared for Operator, Cleared for Admin
- Training history and notes
- Printable SOP exports as print-ready JSON for operator guide, Sunday checklist, emergency recovery guide, and volunteer quick sheet
- Future placeholders for tutorial videos, screen recordings, and setup walkthroughs

Phase 14 endpoints:

- `GET /training/status`
- `POST /training/event`
- `POST /training/checkoff`
- `GET /training/export?type=operator-guide`

## Production Analytics

Phase 15 adds read-only operational intelligence for leadership and operators:

- Historical metrics for stream uptime, audio incidents, clipping, dropped frames, CPU overloads, operator response, and Auto-Safe interventions
- Trend analysis for recurring weekly issues, service-stage problems, unstable devices, Dante failures, and stream instability
- AI operational insights and predictive warnings
- Service comparison summaries for Sundays, rehearsals, operators, and stream quality
- Reliability scoring over time for production health, stream stability, audio stability, and volunteer efficiency
- Maintenance recommendations and equipment lifecycle placeholders
- Issue heatmaps by time of service, workflow stage, and affected system
- Admin insights for common alerts, unresolved recurring issues, and reliability trends
- Future-ready placeholders for anomaly detection, workflow optimization, predictive stream health scoring, and rehearsal analysis

Phase 15 endpoints:

- `GET /analytics/production`
- `GET /analytics/report`

## Operational Governance

Governance is the long-term discipline layer for live production. It is advisory and administrative except where it strengthens existing safeguards, such as requiring an active Admin deployment approval before switching to `Church Production`.

Governance endpoints:

- `GET /governance/status`
- `POST /governance/change`
- `POST /governance/change/approve`
- `POST /governance/deployment/approve`
- `POST /governance/maintenance-window`
- `POST /governance/incident`
- `POST /governance/incident/review`
- `POST /governance/policy-ack`
- `POST /governance/rollback`
- `GET /governance/audit-review`

Governance preserves the suite safety rules: no unsafe automation, no unlogged critical actions, no silent failures, and no production updates during service.

## Deployment Rollout Strategy

The rollout system helps Restoration Ministries adopt the suite gradually:

- Lab Testing
- Rehearsal Monitoring
- Limited Live Monitoring
- Assisted Live Operations
- Full Production Usage

Rollout endpoints:

- `GET /rollout/status`
- `POST /rollout/stage`
- `POST /rollout/communication`
- `POST /rollout/post-service-review`
- `POST /rollout/improvement`

The recommended enablement path remains conservative: Week 1 monitoring only, Week 2 diagnostics, Week 3 confirmed manual controls, Week 4 limited operator-enabled Auto-Safe.

## Platform Sustainability

Sustainability endpoints:

- `GET /sustainability/status`
- `POST /sustainability/release-notes`
- `GET /sustainability/support-package`
- `POST /sustainability/module/register`
- `POST /sustainability/church-profile`
- `POST /sustainability/support-issue`
- `POST /sustainability/feature-flag`
- `POST /sustainability/knowledge-base`

This framework is for long-term support, multi-church readiness, and maintainability. It does not add aggressive automation or weaken live-service safeguards.

## Restoration Production Copilot

Copilot endpoints:

- `GET /copilot/status`
- `POST /copilot/query`
- `GET /copilot/memory`
- `GET /copilot/report?type=sunday-report`

The Copilot is advisory only. It can explain alerts, suggest what to check next, generate reports, search operational memory, and tailor explanations for volunteers, operators, or Admins. It does not execute commands or replace human production authority.

## Workspace Dashboard

The dashboard now uses workspace routes:

- `#/command-center`
- `#/audio`
- `#/stream`
- `#/logic`
- `#/signal-chain`
- `#/alerts`
- `#/analytics`
- `#/training`
- `#/runbooks`
- `#/reports`
- `#/administration`
- `#/settings`

The Command Center is intentionally lightweight for Sunday service. Non-live workspaces render only when active to reduce dashboard work and keep live operations clear.

Useful environment variables:

- `RPS_ADMIN_PIN`: Admin login PIN. The development default is `change-me`.
- `RPS_API_TOKEN`: Optional token required for production write requests via `x-rps-api-token`.
- `RPS_SAFE_STARTUP_MODE=true`: Start in monitoring-only mode.
- `RPS_PROFILE`: `Development`, `Church Local`, or `Cloud Dashboard`.
- `RPS_HTTPS_ENABLED=true`: Marks HTTPS mode for future certificate/reverse-proxy deployment wiring.
- `RPS_SESSION_TIMEOUT_MS`, `RPS_RATE_LIMIT_WINDOW_MS`, `RPS_RATE_LIMIT_MAX_REQUESTS`, `RPS_LOG_RETENTION_DAYS`: operational tuning.

## Recommended Fixes

Phase 4 creates recommendations from current health status:

- Clipping:
  - Lower selected/assigned track -1 dB
  - Lower selected/assigned track -2 dB
- Silence/dropout:
  - Check input source
  - Check Dante routing
  - Check Logic input monitoring
  - Check muted track/bus
- High CPU:
  - Freeze/bypass heavy plugins
  - Increase buffer size after service
  - Close unused apps

Each recommendation includes the issue detected, suggested action, severity, source, timestamp, an Approve Fix button, and a Dismiss button. Clipping approvals route through the existing Phase 3 manual volume-down endpoint and still require operator confirmation. Advisory approvals, such as checking Dante routing, are logged as approved operator actions and do not touch Logic.

## Passive Audio Level Telemetry

Node.js and macOS do not provide safe built-in per-app dBFS meters for Logic Pro, MainStage, or livestream applications. Phase 2 therefore exposes a read-only telemetry inlet that a passive meter bridge can feed. This keeps the assistant honest and avoids controlling Logic or CoreAudio.

Send readings to:

```bash
curl -X POST http://localhost:5055/audio-levels \
  -H "content-type: application/json" \
  -d '{"id":"logic-output","levelDbfs":-18.4}'
```

Batch readings are also supported:

```bash
curl -X POST http://localhost:5055/audio-levels \
  -H "content-type: application/json" \
  -d '{"sources":[{"id":"logic-input","levelDbfs":-24.2},{"id":"logic-output","levelDbfs":-16.8}]}'
```

Valid source IDs:

- `logic-input`
- `logic-output`
- `mainstage-input`
- `livestream-output`

## API Shape

```json
{
  "app": "Restoration Logic Live Assistant",
  "suiteName": "Restoration Production Suite",
  "phase": 15,
  "safeMonitoringOnly": true,
  "manualControlsOnly": true,
  "autoChangesEnabled": false,
  "logic": {
    "running": false,
    "processName": "Logic Pro"
  },
  "system": {
    "cpu": {
      "usagePercent": 12.3
    },
    "memory": {
      "usagePercent": 64.1,
      "totalBytes": 17179869184,
      "freeBytes": 6174019584,
      "usedBytes": 11005849600
    }
  },
  "audio": {
    "available": true,
    "inputDevices": [],
    "outputDevices": [],
    "sampleRateHz": null,
    "bufferSizeFrames": null,
    "bufferSizeAvailable": false
  },
  "audioHealth": {
    "monitoringOnly": true,
    "telemetryMode": "passive",
    "thresholds": {
      "silenceDbfs": -60,
      "lowDbfs": -35,
      "highDbfs": -6,
      "clippingDbfs": -1,
      "silenceAfterMs": 5000
    },
    "sources": []
  },
  "controls": {
    "phase": 5,
    "manualOnly": true,
    "requiresOperatorConfirmation": true,
    "automaticChangesEnabled": false,
    "availableCommands": [],
    "commandLog": []
  },
  "autoSafe": {
    "phase": 5,
    "mode": "off",
    "enabled": false,
    "config": {
      "clippingThresholdDbfs": -1,
      "cooldownMs": 5000,
      "maxAdjustments": 3
    },
    "sources": [],
    "actionHistory": []
  },
  "diagnostics": {
    "phase": 7,
    "advisoryOnly": true,
    "directChangesAllowed": false,
    "issues": [],
    "suggestions": [],
    "history": [],
    "timeline": []
  },
  "signalChain": {
    "phase": 7,
    "readOnly": true,
    "flow": ["MainStage Mac", "X32", "Logic", "vMix", "Castr"],
    "checks": []
  },
  "livestream": {
    "phase": 8,
    "serviceMode": "Pre-Service",
    "status": {
      "live": false,
      "recording": false,
      "streamHealth": "critical",
      "audioHealth": "critical",
      "networkHealth": "normal"
    }
  },
  "remoteOps": {
    "phase": 9,
    "deploymentMode": "Local Church Mode",
    "sessions": [],
    "pushAlerts": [],
    "commandCenter": {}
  },
  "runbook": {
    "phase": 10,
    "rehearsalMode": false,
    "activeStageId": "pre-service-setup",
    "stages": [],
    "recurringIssues": [],
    "handoffNotes": []
  },
  "reliability": {
    "phase": 13,
    "profile": "Development",
    "safeStartupMode": false,
    "trainingDemoMode": false,
    "readiness": {
      "overall": "WARNING",
      "checks": []
    }
  },
  "validation": {
    "phase": 13,
    "productionValidationMode": false,
    "latest": null,
    "uptime": {}
  },
  "training": {
    "phase": 14,
    "roles": [],
    "quickStartChecklists": {},
    "trainingHistory": []
  },
  "analytics": {
    "phase": 15,
    "historicalMetrics": {},
    "trendAnalysis": {},
    "aiOperationalInsights": []
  },
  "deployment": {
    "phase": 12,
    "activeDeploymentProfile": "Safe Monitoring Only",
    "banner": "SAFE MODE",
    "liveProductionLock": true,
    "confidence": {
      "score": 72,
      "label": "Moderate"
    }
  },
  "recommendations": {
    "phase": 8,
    "autoChangesEnabled": false,
    "requiresOperatorApproval": true,
    "items": []
  },
  "alerts": []
}
```

## Notes

CoreAudio information is gathered with read-only macOS commands. Phase 15 intentionally avoids automatic changes to audio routing, sample rate, buffer size, Logic settings, plugins, EQ, compression, sends, buses, Dante subscriptions, routing, automation, scene switching, stream stopping, stream muting, playback, project saving, Waves plugins, or system settings. Analytics and insights improve decision-making over time; they do not increase automation risk.

Buffer size is usually owned by the audio application or driver and is not exposed by a simple, safe built-in macOS status command. The API returns `null` for buffer size until a future phase adds a reliable read-only source.
