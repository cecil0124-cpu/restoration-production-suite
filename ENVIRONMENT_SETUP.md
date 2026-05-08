# Environment Setup

Configuration is local to each deployment machine. Keep secrets out of GitHub.

## Files

- `.env.example`: safe template committed to GitHub.
- `.env`: local machine values, ignored by git.
- `config/default.json`: non-secret defaults.
- `config/church-local.json`: non-secret church-local profile defaults.
- `data/runtime`: generated local cache, logs, and settings, ignored by git.
- `data/backups`: generated backup exports, ignored by git.

## Required Variables

| Name | Purpose | Example |
|---|---|---|
| `RPS_PROFILE` | Runtime profile | `"Church Local"` |
| `HOST` | Bind address | `127.0.0.1` |
| `PORT` | Dashboard/API port | `5055` |
| `RPS_ADMIN_PIN` | Admin login PIN | local secret |
| `RPS_API_TOKEN` | Token for production write requests | local secret |
| `VMIX_API_URL` | vMix API endpoint | `http://192.168.1.50:8088/api` |
| `RPS_SAFE_STARTUP_MODE` | Monitoring-only startup protection | `false` |

## Recommended Church Mac Mini Values

```bash
RPS_PROFILE="Church Local"
HOST=127.0.0.1
PORT=5055
RPS_SAFE_STARTUP_MODE=false
RPS_HTTPS_ENABLED=false
RPS_SESSION_TIMEOUT_MS=28800000
RPS_RATE_LIMIT_WINDOW_MS=60000
RPS_RATE_LIMIT_MAX_REQUESTS=240
RPS_LOG_RETENTION_DAYS=30
```

Set `RPS_ADMIN_PIN` and `RPS_API_TOKEN` manually on the Mac mini. Use values that are not shared in chat, email, screenshots, or GitHub.

## Validation

```bash
npm run validate:env
```

Expected before production:

- No failures.
- No warning about `RPS_ADMIN_PIN=change-me`.
- No warning about missing `RPS_API_TOKEN` for Church Local or Production.

## Secret Handling Rules

- Never commit `.env`.
- Never commit service account keys.
- Never commit credentials folders.
- Never commit runtime logs, backups, or cache files.
- Rotate `RPS_API_TOKEN` if it is shared accidentally.
