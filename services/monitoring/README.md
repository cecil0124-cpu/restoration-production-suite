# Monitoring Services

Monitoring services will eventually own:

- helper process watchdogs
- device heartbeat checks
- passive audio telemetry collection
- validation and stress checks
- uptime tracking
- service metrics and alert fanout

Current implementation remains embedded in `src/server.js` for simplicity. Future extraction should preserve the current `/status`, `/readiness`, `/reliability/status`, `/validation/status`, and report endpoints.
