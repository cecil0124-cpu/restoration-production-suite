#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [ -f ".env" ]; then
  set -a
  # shellcheck disable=SC1091
  source ".env"
  set +a
fi

export RPS_PROFILE="${RPS_PROFILE:-Development}"
export HOST="${HOST:-127.0.0.1}"
export PORT="${PORT:-5055}"

npm run validate:env
node src/server.js
