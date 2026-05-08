# Backend Workspace

The production backend still runs from `src/server.js` to preserve all current endpoints and Sunday workflows.

This workspace is the future extraction target for:

- HTTP API routes
- websocket/event fanout
- authentication and rate limiting
- command confirmation middleware
- observability and readiness surfaces

Current rule: do not move live route handlers until there is a test-backed migration plan. Stability is more important than folder purity.
