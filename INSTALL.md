# Installation Guide

This guide prepares Restoration Production Suite on a Mac for local church production use.

## Requirements

- macOS on the Church Mac mini or development Mac.
- Node.js 18 or newer.
- Logic Pro, MainStage, Dante/X32 tools, and vMix available as needed for the production workflow.
- Access to the private GitHub repository.

## Install

```bash
git clone <private-github-repository-url>
cd "Restoration Logic Live Assistant"
npm install
cp .env.example .env
npm run validate:env
```

Edit `.env` locally before production:

- Set a strong `RPS_ADMIN_PIN`.
- Set a strong random `RPS_API_TOKEN`.
- Set `RPS_PROFILE="Church Local"` or `RPS_PROFILE="Church Production"` when ready.
- Set `VMIX_API_URL` to the Production PC vMix API URL if vMix is remote.

Do not commit `.env`, credentials, logs, or runtime data.

## Start Development

```bash
npm run start:dev
```

Then open:

- Dashboard: `http://localhost:5055/`
- Status API: `http://localhost:5055/status`

## Start Production

```bash
npm run start:prod
```

Production startup validates the environment first, then starts the local helper service.

## Verify

```bash
npm run lint
npm run typecheck
npm test
npm run release:check
```

With the service running:

```bash
npm run test:smoke
```
