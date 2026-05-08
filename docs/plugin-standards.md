# Module and Plugin Standards

Future modules must follow these rules.

## Required Files

- `README.md`
- health check description
- configuration keys
- safety impact statement
- test or validation notes

## Required Runtime Behavior

- expose read-only status when possible
- fail closed for write/control actions
- require operator confirmation for guarded commands
- log every critical action attempt
- use standard status values
- avoid excessive polling
- publish websocket events with the shared event envelope when websockets are added

## Naming

- endpoints: lowercase kebab paths, for example `/vmix/start-stream`
- JavaScript variables: camelCase
- constants: UPPER_SNAKE_CASE only for immutable environment-level values
- statuses: lowercase strings for machine values
- severities: `INFO`, `WARNING`, `CRITICAL`

## Safety Restrictions

Modules may not add automatic EQ, compression, plugin, send, routing, mute, bus, stream stop, scene switch, project save, or Waves plugin changes.
