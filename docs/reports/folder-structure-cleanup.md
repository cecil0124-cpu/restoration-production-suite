# Recommended Folder Structure Cleanup

The current structure is acceptable for a private GitHub deployment. No cleanup is required before transfer.

## Current Structure

- `src/`: Node helper service and API runtime.
- `public/`: browser dashboard.
- `apps/backend`: future backend workspace boundary.
- `apps/frontend`: future frontend workspace boundary.
- `packages/shared-types`: shared contracts.
- `integrations`: integration adapter standards.
- `services/monitoring`: future monitoring-service boundary.
- `config`: non-secret deployment profile templates.
- `scripts`: validation, smoke test, backup, release, deployment, and startup helpers.
- `docs`: architecture, observability, deployment, readiness, and cleanup reports.
- `data/knowledge-base.json`: safe seed knowledge base.

## Keep Out Of Git

- `data/runtime/`
- `data/backups/`
- `.env`
- credentials and service account files
- logs
- build artifacts
- `node_modules/`

## Future Cleanup

- Extract `src/server.js` into route, service, integration, and state modules.
- Move dashboard workspace renderers out of `public/app.js` as the frontend grows.
- Add a formal process manager profile, such as launchd or pm2, after rehearsal validation.
- Add migration scripts before changing runtime data formats.
