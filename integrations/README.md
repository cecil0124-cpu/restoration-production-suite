# Integrations

Integration adapters belong here when they are ready to leave `src/server.js`.

Standards:

- Prefer read-only monitoring APIs.
- Critical or live-affecting commands must require operator confirmation.
- Expose a health check for each adapter.
- Return standard status values: `normal`, `warning`, `critical`, `unknown`, or `unavailable`.
- Log all command attempts with operator, device, timestamp, and result.
- Never add automatic routing, mute, plugin, EQ, compression, stream stop, or scene switching behavior.

Future adapters:

- Logic command bridge
- X32 OSC status bridge
- Dante read-only inventory bridge
- vMix API bridge
- Castr, YouTube, Facebook Live health bridges
- Companion, ProPresenter, PTZ, and lighting placeholders
