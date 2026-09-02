# Changelog

All notable changes to Restoration Production Suite will be documented here.

This project follows semantic versioning:

- `MAJOR`: breaking architecture, deployment, or workflow changes.
- `MINOR`: new capabilities that preserve existing workflows and safety protections.
- `PATCH`: fixes, documentation updates, and maintenance changes.

## [0.25.0] - 2026-05-08

### Added

- Prepared the project for private GitHub deployment and Church Mac mini transfer.
- Added `.gitignore` rules for dependencies, environment files, credentials, logs, runtime data, backups, and build artifacts.
- Added `.env.example` with safe local configuration placeholders.
- Added deployment documentation:
  - `INSTALL.md`
  - `DEPLOYMENT.md`
  - `ENVIRONMENT_SETUP.md`
- Added startup scripts:
  - `scripts/start-development.sh`
  - `scripts/start-production.sh`
- Added npm startup aliases:
  - `npm run start:dev`
  - `npm run start:prod`
- Added folder structure cleanup report for long-term maintainability planning.
- Added Adaptive Operational Intelligence Layer:
  - stage-aware dashboard behavior
  - role-aware layouts
  - parent incident grouping
  - downstream alert suppression
  - likely-root-cause prioritization
  - contextual recommended actions
  - critical-path monitoring
  - simplified volunteer mode
  - relevance scoring
  - fatigue-reducing live focus behavior

### Changed

- Updated dashboard identity from phase-specific language toward long-term Restoration Production Suite platform language.
- Updated README with GitHub deployment and Mac mini handoff guidance.
- Kept runtime behavior local-first and safety-preserving.

### Safety

- No new automatic production actions were added.
- Existing manual confirmations, Live Production Lock, Safe Startup Mode, and Auto-Safe restrictions remain intact.
- Auto-Safe remains limited to operator-enabled, tiny clipping protection only.

### Validation

- Passed `npm run lint`.
- Passed `npm run typecheck`.
- Passed `npm test`.
- Passed `npm run release:check`.
- Passed `npm run test:smoke` against the local service.

## [0.24.0] - 2026-05-08

### Added

- Added Operational Visualization Layer.
- Added Topology View workspace.
- Added visual production flow:
  MainStage -> X32 -> Logic -> vMix -> Castr -> Streaming Platforms.
- Added route health diagnostics, device status indicators, fault highlighting, and operator-friendly topology explanations.
- Added future placeholders for PTZ cameras, lighting systems, ProPresenter, and NDI video routing.

### Safety

- Topology and signal-chain awareness remain monitoring-only.
- No automatic Dante, X32, routing, scene, mute, plugin, or stream changes were added.

## [0.23.0] - 2026-05-08

### Added

- Refined Command Center UI for live operational usability.
- Added persistent operational status bar.
- Added compact severity-grouped alerts.
- Added focused Live Mode behavior.
- Improved service timer, clock visibility, card hierarchy, and mobile behavior.

## [0.22.0] - 2026-05-08

### Added

- Added centralized real-time state management.
- Added single polling transport manager and shared event bus.
- Added route-aware workspace subscriptions, stale-state detection, local critical-state caching, throttled rendering, and developer diagnostics.

## [0.21.0] - 2026-05-08

### Added

- Refactored the dashboard into workspace-based navigation.
- Added dedicated workspaces for Command Center, Audio, Stream, Logic/MainStage, X32/Dante, Alerts, Analytics, Training, Runbooks, Reports, Administration, and Settings.
- Added role-aware navigation visibility and lazy rendering for non-live workspaces.

## [0.20.0] - 2026-05-08

### Added

- Added Restoration Production Copilot.
- Added advisory natural-language operational queries, alert explanation, guided troubleshooting, report generation, role-aware responses, and searchable operational memory.

## [0.19.0] - 2026-05-08

### Added

- Added Platform Sustainability & Expansion Framework.
- Added platform identity, release notes workflow, update management placeholders, plugin/module registration, church profiles, support tools, knowledge base management, feature flags, API portal planning, and long-term maintenance planning.

## [0.18.0] - 2026-05-08

### Added

- Added real-world deployment and rollout strategy.
- Added staged rollout planning, go/no-go checks, adoption metrics, confidence scoring, rollback guidance, and phased feature enablement.

## [0.17.0] - 2026-05-08

### Added

- Added Operational Governance & Production Standards.
- Added role governance, permissions matrix, change management, deployment approval, maintenance windows, production lock policies, rollback workflows, incident management, audit review, accountability tracking, and compliance checklist.

## [0.16.0] - 2026-05-08

### Added

- Transitioned the app toward long-term production platform mode.
- Added monorepo-style workspace boundaries, standardized contracts, developer tooling, observability docs, configuration profiles, backup/deployment helpers, architecture documentation, technical debt reporting, and production readiness reporting.

## [0.15.0] - 2026-05-08

### Added

- Added Production Analytics dashboard.
- Added historical metrics, trend analysis, AI operational insights, service comparisons, reliability scoring over time, predictive warnings, maintenance recommendations, issue heatmaps, and exportable analytics reports.

## [0.14.0] - 2026-05-08

### Added

- Added Training Center.
- Added role-based guides, quick-start checklists, troubleshooting guides, interactive training mode, volunteer quizzes/checkoffs, SOP export placeholders, onboarding workflow, certification status, and training history.

## [0.13.0] - 2026-05-08

### Added

- Added testing, validation, and reliability framework.
- Added Production Validation Mode, one-click validation, incident simulation, stress testing, reliability scoring, uptime tracking, recovery validation, backup validation, audit validation, mobile validation, and Sunday Readiness Report.

## [0.12.0] - 2026-05-08

### Added

- Added controlled live deployment tooling.
- Added deployment profiles, environment configuration manager, live production lock protections, rehearsal simulations, production confidence score, production mode banner, fallback workflows, production notes, service archive, historical analytics, and End of Service Review workflow.

## [0.11.0] - 2026-05-08

### Added

- Added production reliability hardening.
- Added centralized error handling, watchdog status, startup validation checks, Production Readiness Check, local caching, backup/export and restore/import support, audit logging, log cleanup, rate limiting, API auth middleware placeholders, Safe Startup Mode, demo/training mode, diagnostics package export, and documentation generator.

## [0.10.0] - 2026-05-08

### Added

- Added Sunday Service Runbook.
- Added service workflow stages, stage checklists, workflow presets, Sunday Service Report export, recurring issue detection, volunteer handoff notes, rehearsal mode, production calendar placeholders, and future module placeholders.

## [0.9.0] - 2026-05-08

### Added

- Renamed dashboard identity to Restoration Production Suite.
- Added multi-device remote operations, centralized system status, remote session management, role-based permissions, authentication/session tracking, mobile-responsive dashboard layout, Command Center mode, push-style alerts, remote acknowledgment workflow, emergency controls, local network discovery placeholders, offline fallback, and deployment modes.

## [0.8.0] - 2026-05-08

### Added

- Added vMix and livestream monitoring.
- Added vMix API placeholders, stream health monitoring, visual stream indicators, guarded vMix control endpoints, stream diagnostics, production timeline events, Service Mode presets, quick actions, future Castr/YouTube/Facebook/OBS placeholders, synchronized status summary, and critical alerts dashboard.

## [0.7.0] - 2026-05-08

### Added

- Added Dante and Behringer X32 awareness.
- Added X32 church configuration profile, signal-chain checks, X32 status endpoints, Dante placeholder endpoints, diagnostics rules, visual signal-flow diagram, and status indicators.

## [0.6.0] - 2026-05-08

### Added

- Added AI Diagnostics Assistant.
- Added issue analysis, likely causes, guided troubleshooting cards, operator notes, searchable issue history, issue grouping, AI suggestions, incident timeline, service report export, knowledge base JSON structure, and future integration placeholders.

## [0.5.0] - 2026-05-08

### Added

- Added limited Auto-Safe Mode.
- Added operator-enabled clipping protection, source tracking, cooldowns, maximum adjustment limits, lockout behavior, configurable thresholds, auto-action history, and Emergency Restore.

### Safety

- Auto-Safe is OFF by default.
- Only tiny volume corrections are allowed.
- No automatic EQ, compression, plugin, send, routing, mute, stream, save, playback, or Waves changes are allowed.

## [0.4.0] - 2026-05-08

### Added

- Added Recommended Fixes panel.
- Added advisory recommendations for clipping, silence/dropout, and high CPU.
- Added Approve Fix and Dismiss actions that use existing manual approval flows.

### Safety

- Recommendations do not execute automatically.
- Operator approval remains required.

## [0.3.0] - 2026-05-08

### Added

- Added Manual Logic Controls.
- Added selected-track volume, mute/unmute, playback, and save command endpoints.
- Added operator confirmation and command logging.

### Safety

- No command runs without operator confirmation.
- Direct Logic control can remain placeholder-based when safe direct control is unavailable.

## [0.2.0] - 2026-05-08

### Added

- Added live audio health monitoring.
- Added signal cards, level indicators, silence/dropout detection, clipping detection, low/high signal warnings, source status colors, and last activity timestamps.

### Safety

- Monitoring only.
- No automatic audio changes.

## [0.1.0] - 2026-05-08

### Added

- Added local Node.js helper service.
- Added Logic Pro running/not-running status.
- Added system CPU and memory monitoring.
- Added CoreAudio input/output device reporting when available.
- Added sample rate and buffer size reporting when accessible.
- Added REST API at `http://localhost:5055/status`.
- Added simple burgundy and gray local dashboard.
- Added alerts for Logic not running, CPU over 80%, and memory over 85%.

### Safety

- Monitoring only.
- No automatic Logic, audio, stream, routing, plugin, or system changes.
