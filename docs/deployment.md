# Deployment Guide

## Profiles

- Development: local coding and dashboard work.
- Church Local: Sunday production on the Church Mac mini or local production machine.
- Cloud Dashboard: future remote dashboard profile, monitoring-first and token-gated.
- Church Production, Rehearsal, Demo, Safe Monitoring Only: runtime modes exposed by the dashboard.

## Environment

Copy `config/.env.example` into your local environment manager and set:

- `RPS_ADMIN_PIN`
- `RPS_API_TOKEN`
- `RPS_PROFILE`
- `VMIX_API_URL`
- `RPS_SAFE_STARTUP_MODE`

Do not commit real secrets.

## Local Church Deployment

```bash
npm run validate:env
npm run release:check
npm run deploy:church-local
npm start
```

Then verify:

- `http://localhost:5055/status`
- `http://localhost:5055/readiness`
- `http://localhost:5055/reliability/status`
- dashboard loads on the local network

## Backup Deployment

```bash
npm run backup
npm run deploy:backup
```

Backups are written to `data/backups`.

## Cloud Dashboard Placeholder

```bash
npm run deploy:cloud
```

Cloud dashboard mode is future-ready only. Use a secure gateway or VPN before exposing any dashboard externally.
