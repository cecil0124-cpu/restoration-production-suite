# Deployment Guide

Restoration Production Suite should be deployed as a private, local-first system. Do not expose the dashboard publicly without a secure gateway, VPN, or future cloud architecture review.

## Private GitHub Upload

1. Confirm `.gitignore` is present.
2. Confirm no `.env`, credentials, service accounts, logs, runtime cache, or backups are staged.
3. Run validation:

```bash
npm run release:check
```

4. Review files to be committed:

```bash
git status --short
git add .
git status --short
```

5. Commit and push to a private repository:

```bash
git commit -m "Prepare Restoration Production Suite for deployment"
git branch -M main
git remote add origin <private-github-repository-url>
git push -u origin main
```

## Church Mac Mini Deployment

On the Church Mac mini:

```bash
cd ~/Desktop
git clone <private-github-repository-url>
cd "Restoration Logic Live Assistant"
npm install
cp .env.example .env
```

Edit `.env`:

```bash
RPS_PROFILE="Church Local"
HOST=127.0.0.1
PORT=5055
RPS_ADMIN_PIN=<strong-local-admin-pin>
RPS_API_TOKEN=<strong-random-token>
VMIX_API_URL=http://<production-pc-ip>:8088/api
RPS_SAFE_STARTUP_MODE=false
```

Validate:

```bash
npm run validate:env
npm run release:check
```

Start:

```bash
npm run start:prod
```

Open:

- Local dashboard: `http://localhost:5055/`
- Status API: `http://localhost:5055/status`

## Transfer Without Git

If GitHub is not available yet, zip the project after confirming ignored files are excluded. Do not include:

- `.env`
- `node_modules`
- `data/runtime`
- `data/backups`
- credentials or service account files
- logs

Preferred path remains private GitHub so updates and rollback are traceable.

## Rollback

For private GitHub rollback:

```bash
git fetch origin
git checkout main
git pull
git log --oneline -5
git checkout <known-good-commit>
npm install
npm run release:check
npm run start:prod
```

For normal production operations, use the dashboard rollback and Safe Monitoring Only workflows before changing code during service.
