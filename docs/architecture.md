# Restoration Production Suite Architecture

## Platform Mode

Platform mode preserves the existing single-process Node service while adding clear monorepo boundaries for future extraction.

Current runtime:

```text
Dashboard browser
  -> public/index.html, public/app.js, public/styles.css
  -> Node HTTP service in src/server.js
  -> data/runtime logs, cache, settings
  -> optional local integrations: Logic, CoreAudio, vMix, X32, Dante placeholders
```

Workspace boundaries:

- `apps/frontend`: dashboard boundary
- `apps/backend`: API and orchestration boundary
- `packages/shared-types`: common response, event, log, and status contracts
- `integrations`: future adapters for Logic, X32, Dante, vMix, stream platforms, and Companion
- `services/monitoring`: future watchdogs, telemetry collectors, validation, and observability services
- `docs`: architecture, deployment, release, reports, and plugin standards

## Standard Contracts

Use `packages/shared-types/contracts.json` for:

- REST response shape
- websocket event envelope
- structured log record
- status values
- safety principles

## Integration Flow

```text
MainStage Mac -> X32 Ch 17/18 -> X32/Dante -> Logic -> vMix -> Castr/stream platforms
                                    |             |
                                    |             -> dashboard diagnostics
                                    -> monitoring and readiness checks
```

## Observability Flow

```text
runtime events -> audit/error JSONL logs -> readiness/validation/status endpoints -> dashboard panels -> report exports
```

## Safety Boundary

The suite assists operators. It must not replace them.

- Auto-Safe is off by default.
- Manual and critical controls require confirmation.
- Advisory recommendations do not execute automatically.
- No automatic EQ, compression, plugin, send, routing, bus, mute, scene, stream stop, project save, or Waves plugin changes are allowed.
