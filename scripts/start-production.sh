#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [ ! -f ".env" ]; then
  echo "Missing .env. Copy .env.example to .env and set production secrets first." >&2
  exit 1
fi

set -a
# shellcheck disable=SC1091
source ".env"
set +a

export RPS_PROFILE="${RPS_PROFILE:-Church Local}"
export HOST="${HOST:-127.0.0.1}"
export PORT="${PORT:-5055}"

npm run validate:env
npm run release:check
node src/server.js
