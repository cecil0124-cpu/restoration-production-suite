# Release Management

## Channels

- Development: daily implementation and local tests.
- Staging: rehearsal validation with fake incidents and smoke tests.
- Production: Sunday service deployment after readiness passes.

## Release Checklist

1. Run `npm run release:check`.
2. Start the service with `npm start`.
3. Run `npm run test:smoke`.
4. Open the dashboard and check mobile layout.
5. Export a backup with `npm run backup`.
6. Confirm `/readiness` has no unresolved critical failures.
7. Confirm all safety controls still require operator confirmation.

## Versioning

Use small version increments for platform hardening work. Do not combine risky integration changes with release tooling changes.

## Rollback

Use the latest `data/backups/platform-backup-*.json` plus the previous known-good project copy. Critical live services should be switched to Safe Monitoring Only while rollback is in progress.
