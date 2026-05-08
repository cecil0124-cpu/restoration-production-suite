# Observability

## Centralized Local Logs

Runtime logs are kept under `data/runtime/logs`.

- `audit.jsonl`: operator actions, confirmations, guarded command attempts, acknowledgements, and workflow changes.
- `errors.jsonl`: service errors and failed operations captured by centralized error handling.

Use JSONL so entries can be searched, archived, or shipped later without changing the current local-first deployment model.

## Health Dashboards and Endpoints

- `/status`: full suite status and dashboard source of truth.
- `/readiness`: Production Readiness Check.
- `/reliability/status`: watchdogs, startup validation, runtime health, and hardening status.
- `/validation/status`: production validation, incident tests, stress checks, and reliability scoring.
- `/analytics/production`: long-term metrics, trends, insights, and maintenance recommendations.

## Service Metrics

Current metrics are exposed through the status/readiness/reliability APIs:

- CPU and memory pressure
- Logic running status
- passive audio source health
- Auto-Safe state and action history
- vMix and stream health
- X32/Dante placeholder health
- watchdog status
- validation and deployment checklist state

## Alert Monitoring

Alert-producing domains:

- Logic/system health
- audio silence, low signal, high signal, clipping
- Auto-Safe lockout or repeated corrections
- Dante/X32 signal-chain warnings
- vMix and stream health
- readiness and validation failures

Alert actions must remain advisory unless they call an existing guarded endpoint with operator confirmation.

## Future Improvements

- log search UI
- metrics snapshots for historical trend storage
- websocket alert fanout using `packages/shared-types/contracts.json`
- optional secure export to a cloud dashboard
- dashboard render timing and polling-efficiency metrics
