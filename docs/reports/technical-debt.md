# Technical Debt Report

Generated for platform-mode transition.

## Summary

The application is feature-rich and operationally valuable, but most behavior currently lives in one Node service and one large dashboard script. That was useful for rapid phased development; long-term production work should now prefer smaller modules, documented contracts, and test-backed extraction.

## Findings

- `src/server.js` contains API routing, runtime state, integration placeholders, diagnostics, readiness, validation, logging, and report generation in one file.
- `public/app.js` owns a large number of dashboard sections and direct DOM bindings.
- API responses are mostly functional but not yet wrapped in one standardized response envelope.
- Websocket support is represented as placeholders; the event contract now exists but has not been wired.
- Some monitoring depends on polling and should later move toward shared timers or event fanout.
- Direct X32, Dante, Castr, YouTube, Facebook Live, OBS, Companion, ProPresenter, PTZ, and lighting integrations remain placeholders.
- Manual Logic and vMix control handlers are intentionally guarded and partially placeholder-based, which is safer than incomplete automation but should be labeled during operator training.
- Runtime logs are JSONL and useful, but log query/search tooling is basic.
- No external linting or formatting dependency is installed; current tooling is intentionally dependency-free.

## Recommended Remediation Order

1. Extract shared contracts and response helpers from `src/server.js`.
2. Extract integration adapters one at a time, starting with read-only vMix status.
3. Extract dashboard rendering helpers from `public/app.js`.
4. Add test fixtures for `/status`, `/readiness`, `/validation/status`, and guarded command endpoints.
5. Add websocket fanout only after event structure and rate limits are finalized.
6. Add a log viewer/query utility before increasing production log volume.
7. Keep all command and Auto-Safe safeguards covered by smoke tests.

## Risk Notes

Do not perform a broad folder move immediately before Sunday production. Use the new workspace boundaries as the roadmap, then migrate in small testable slices.
