# Restoration Logic Live Assistant — Engineering Audit

**Audit date:** 2026-07-15  
**Auditor scope:** Read-only (no source changes, no hardware/bridge starts, no commits)  
**Working tree audited:** `/Users/macmini/Desktop/Restoration Logic Live Assistant`  
**Code basis:** Working tree as of audit (includes uncommitted edits to `src/server.js`, `public/app.js`, `.env.example`, `.gitignore`, `package.json`)

---

## 1. Executive Summary

This repository is a **local-first Node.js church production assistant** packaged as `restoration-logic-live-assistant@0.25.0`, marketed and remoted as **Restoration Production Suite**. The live runtime is a single monolith (`src/server.js` ~6330 lines + `public/app.js` ~3107 lines). Workspace folders (`apps/*`, `integrations`, `services/monitoring`) are **boundaries only**, not separate running services.

**Overall classification: WARNING — not yet trustworthy as a sole live-service control plane.**

Strengths verified in code:

- Default bind `127.0.0.1:5055`
- Auto-Safe defaults **OFF** and cannot activate without confirmation
- Logic control handlers are placeholders that refuse real changes
- Auto-Safe volume correction is a placeholder (no physical level moves)
- X32/Dante status APIs are explicit placeholders (`connected: false`)
- Advisory diagnostics/copilot do not execute hardware commands
- Uncommitted auth work adds HttpOnly session cookies, write auth, and role gates

Critical/high risks before Sunday trust:

1. **Privilege-free operator roles** — non-Admin login needs no PIN/secret
2. **vMix start/stop-recording/start-stream can run without confirmation** when authorized
3. **False-critical audio/stream alerts** when telemetry/vMix streaming is absent
4. **Weak default Admin PIN** (`change-me`) is only a warning, not a production start block
5. **Monolith + no behavioral tests** — regressions are easy; CI absent
6. **Uncommitted auth hardening** is local-only; last pushed commit lacks it

Safe local validation run during audit: `lint`, `typecheck`, `validate:env`, `release:check`, `npm test` — all passed (with PIN warning). Smoke tests were **not** run (would require starting the service).

---

## 2. Verified Application Identity

| Item | Verified value | Evidence |
| --- | --- | --- |
| Exact application name (API/UI) | **Restoration Logic Live Assistant** | `src/server.js` ~5340; `README.md` title |
| Suite name | **Restoration Production Suite** | `src/server.js` ~5341; README |
| Package name | `restoration-logic-live-assistant` | `package.json` L2 |
| Current version | **0.25.0** | `package.json` L3 |
| Engines | Node `>=20` (working tree); committed HEAD still `>=18` until local change is committed | `package.json` L37–39; `git diff` |
| Current branch | `development` | `git status` |
| Repository remote | `https://github.com/cecil0124-cpu/restoration-production-suite.git` | `git remote -v` |
| Startup command | `npm start` → `node src/server.js` (also `start:dev` / `start:prod`) | `package.json` L13–16 |
| Local dashboard URL | `http://localhost:5055/` | `src/server.js` L6288–6290; README |
| Status API URL | `http://localhost:5055/status` | same |
| Electron | **Not present** | repo search |
| Phase claimed | 15 | `buildStatus()` L5342 |

---

## 3. Git and Source-of-Truth Status

### Commands executed

```
pwd
→ /Users/macmini/Desktop/Restoration Logic Live Assistant

git status --short --branch
→ ## development...origin/development
   M .env.example .gitignore package.json public/app.js src/server.js
   A CHANGELOG.md
   ?? SUMMARY.txt docs/reports/current-status.md

git remote -v
→ origin …/restoration-production-suite.git (fetch/push)

git branch --all
→ * development, main, remotes/origin/development, remotes/origin/main

git log --oneline --decorate -15
→ 12ea810 (HEAD, tag: v1.0-rehearsal, origin/main, origin/development, main)
   Initial Restoration Production Suite build
→ c6822ac Add .gitignore

node --version → v24.14.0
npm --version  → 11.9.0
```

### Confirmations

| # | Question | Answer |
| --- | --- | --- |
| 1 | Exact application name | Restoration Logic Live Assistant (suite: Restoration Production Suite) |
| 2 | Current version | 0.25.0 |
| 3 | Current branch | `development` |
| 4 | Repository remote | `cecil0124-cpu/restoration-production-suite.git` |
| 5 | Startup command | `npm start` / `npm run start:prod` |
| 6 | Local dashboard URL | `http://localhost:5055/` |
| 7 | Status API URL | `http://localhost:5055/status` |
| 8 | Separate from Restoration Production Suite? | **No.** Same git remote and suite branding; Live Assistant is the package/app name inside the suite repo |
| 9 | Local commits not pushed? | **No unpushed commits** (`origin/development...HEAD` = 0/0). **Yes: substantial uncommitted local changes** (~480 lines in `server.js`, ~111 in `app.js`) |
| 10 | Generated files / secrets tracked? | **Runtime/logs/backups/`.env` are gitignored and not tracked.** Present on disk but ignored: `data/runtime/`, `data/backups/`. Untracked: `firebase-debug.log`, `SUMMARY.txt`, `docs/reports/current-status.md`. No `.env` file present. Tracked intentionally: `data/knowledge-base.json`, `.env.example` |

### Known-good tag

- Tag `v1.0-rehearsal` points at `12ea810` (same as `main` / `origin/development`).
- That tag **does not include** the uncommitted auth/session cookie work.

### Baseline checklist vs code

| Expected baseline | Verified? |
| --- | --- |
| Package `restoration-logic-live-assistant` | Yes |
| Version ~0.25.0 | Yes (exact 0.25.0) |
| Dashboard `:5055/` | Yes |
| Status `:5055/status` | Yes |
| Local-first Mac assistant | Yes (macOS probes: `pgrep`, `system_profiler`) |
| Critical actions need confirmation | **Partial** — Logic always; vMix stop/fade/mute yes; **start-stream / start-recording / stop-recording no** |
| Auto-Safe default OFF | Yes (`mode: "off"`, L765–767) |
| Advisory systems do not change live systems | Yes for diagnostics/copilot; recommendations that call Logic still hit placeholders |
| Readiness/reliability/validation/analytics/training/reports/diagnostics/backup/logs | Surfaces exist in monolith |
| `RPS_ADMIN_PIN` / `RPS_API_TOKEN` | Yes |
| X32/Dante/CoreAudio/vMix/Logic/MainStage placeholders | Yes (mixed: Logic process probe real; X32/Dante placeholder; vMix real HTTP API; CoreAudio real read-only) |

---

## 4. Architecture Diagram

```mermaid
flowchart TB
  subgraph Operators
    Browser["Browser dashboard\npublic/index.html + app.js"]
  end

  subgraph Runtime["Single Node process — src/server.js"]
    HTTP["http.createServer\nHOST 127.0.0.1:5055"]
    Auth["Session cookie / API token\nrole gates / rate limit"]
    Status["buildStatus / getCachedStatus\n4s cache"]
    Watchdog["setInterval watchdog 10s"]
    Persist["data/runtime cache + logs"]
  end

  subgraph Probes["Real local probes"]
    LogicP["pgrep Logic Pro / MainStage"]
    CoreAudio["system_profiler SPAudioDataType"]
    CPUMem["os.cpus / os.freemem"]
  end

  subgraph External["External / optional"]
    VMix["VMIX_API_URL HTTP XML API"]
    Meter["Passive POST /audio-levels bridge\nNOT shipped"]
  end

  subgraph Placeholders["Explicit placeholders"]
    X32["x32Status connected:false"]
    Dante["danteStatus connected:false"]
    LogicCmd["executeSafeLogicPlaceholder"]
    AutoSafeAct["executeAutoSafeVolumeCorrection"]
  end

  subgraph FutureOnly["Workspace stubs — not runtime"]
    Apps["apps/backend, apps/frontend"]
    Integ["integrations/"]
    Mon["services/monitoring/"]
  end

  Browser -->|poll GET /status ~5s| HTTP
  Browser -->|POST controls| Auth
  Auth --> Status
  Status --> LogicP
  Status --> CoreAudio
  Status --> CPUMem
  Status --> VMix
  Status --> X32
  Status --> Dante
  Meter --> HTTP
  Auth --> LogicCmd
  Auth --> AutoSafeAct
  Auth --> VMix
  Watchdog --> Persist
  HTTP --> Persist
```

**Data path for dashboard:** Browser poll → `GET /status` → `getCachedStatus()` (≤4s stale reuse) → `buildStatus()` → probes + placeholders → JSON → `public/app.js` state manager → Command Center / workspaces.

**Not used:** Vercel Workflow DevKit, DurableAgent, Vercel Sandbox, Electron, GitHub Actions, real WebSockets.

---

## 5. Current Feature Inventory

| Area | Implementation state |
| --- | --- |
| Logic process detection | **Real** (`pgrep -x "Logic Pro"`) |
| CoreAudio device list / sample rate | **Real read-only** (`system_profiler`) |
| Buffer size | **Unavailable** by design |
| Passive dBFS meters | **Inlet only** — no meter bridge in repo |
| Manual Logic controls | **Guarded API + placeholder executor** |
| Auto-Safe policy/lockout | **Implemented**; physical action **placeholder** |
| Recommended fixes | **Advisory**; clipping approve routes to Logic placeholder |
| AI diagnostics / Copilot | **Local rule-based advisory** |
| X32 / Dante status | **Placeholder** |
| vMix status/control | **Real HTTP** to `VMIX_API_URL` |
| Runbook / training / analytics / governance / rollout | **In-process state + UI** |
| Reliability / readiness / validation | **Mostly derived/heuristic** |
| Backup export/import | **Implemented** (import restores config/runbooks only; claims no control execution) |
| Diagnostics package | **Implemented** (auth-gated GET) |
| Cloud dashboard / multi-church | **Placeholder / future** |
| Workspace packages | **Stubs pointing at `src/` / `public/`** |

---

## 6. Live-System Data Flow

| Displayed status | Source type | Notes |
| --- | --- | --- |
| Logic running | Real probe | `isLogicRunning()` L1115+ |
| CPU / memory | Real OS | L1076–1109 |
| Audio device names / sample rate | Real CoreAudio dump | Cached; buffer size null |
| Logic/MainStage/livestream levels | Cached telemetry or inferred silence | No bridge → **Silence/dropout critical** after 5s for required sources (L5191–5196) |
| Auto-Safe sources | Same telemetry map | Clipping only if fresh telemetry |
| vMix live/recording/CPU/frames | Real HTTP XML parse | On failure: `connected: false` |
| Stream health | **Inferred** from vMix + stream-output telemetry | Offline stream → critical even pre-service (L3746–3758) |
| X32 connected | Placeholder false/unknown | Profile still hardcodes `danteCardConnected: true` (L184) |
| Dante connected | Placeholder false | CoreAudio name heuristic in readiness only |
| Watchdog modules | Local timers | Heartbeat age warning at 15s (L1893–1897) |
| Status timestamp | Measurement time of `buildStatus` | Cached up to **4 seconds** (L5405–5408) without separate `measuredAt` vs `servedAt` distinction for consumers |

**Partial outage behavior (code-level):**

- vMix down → disconnected status; controls return 503; no auto stream changes
- Logic down → critical alert; Logic commands blocked (L5108–5124)
- X32/Dante always “unknown” — cannot falsely report live mixer API health as connected via `x32Status()`/`danteStatus()`
- Network loss on dashboard → frontend `state:error` / Offline (app.js L497–499)
- Restart → Auto-Safe resets OFF; runtime cache restores notes/logs/locks via OR semantics

---

## 7. Safety Assessment

### Action inventory (can change live systems)

| Action | Path | Confirmation | Real effect today |
| --- | --- | --- | --- |
| Logic volume/mute/play/stop/save | `POST /logic/*` | Required (`operatorConfirmed` + matching `confirmation`) | **No** — placeholder L5149–5157 |
| Auto-Safe enable | `POST /auto-safe/mode` | Required for enable | Mode only; corrections placeholder L4326–4334 |
| Auto-Safe emergency restore | `POST /auto-safe/emergency-restore` | Required | Clears tracking only L4419–4455 |
| vMix StartStreaming | `POST /vmix/start-stream` | **Not required** L645–649 | **Yes — real HTTP** L3804–3805 |
| vMix StopStreaming | `POST /vmix/stop-stream` | Required | Real HTTP |
| vMix StartRecording | `POST /vmix/start-recording` | **Not required** | Real HTTP |
| vMix StopRecording | `POST /vmix/stop-recording` | **Not required** | Real HTTP |
| vMix FadeToBlack / AudioMaster mute | respective routes | Required | Real HTTP |
| Quick actions / runbook presets | POST | N/A / logged | **No live changes** (logged workflow) |
| Recommendations (advisory) | approve/dismiss | Confirm in UI | No hardware unless Logic endpoint (still placeholder) |
| Diagnostics / Copilot | GET/POST query | N/A | Advisory only |

### Auto-Safe

- Default: `mode: "off"`, `enabled: false` (L765–767) — **verified**
- Enable requires `operatorConfirmed === true` and `confirmation === "enable-auto-safe"` (L4338–4346)
- Hard limits forced in config update (L4401–4403)
- Cannot silently activate from runtime cache (autoSafe object created after restore, always off)
- Physical bridge absent → fails closed with message (L4331–4333)

### Allowlists

- Logic commands: fixed `LOGIC_COMMANDS` map (L1016–1052)
- vMix commands: fixed `VMIX_COMMANDS` + `functionName` allowlist (L644–681)
- Audio source IDs: `getKnownSource` allowlist (L4210–4213, L6006–6008)
- No arbitrary OSC address / shell / URL command endpoints found
- `VMIX_API_URL` is env-configured; server fetches it directly (**SSRF risk if HOST/env compromised**)

### Gaps

- No command idempotency keys / stale-command TTL beyond session expiry
- Live Production Lock omits start-stream/start-recording/stop-recording from `isCriticalLiveAction` (L1727–1735)
- API-token auth bypasses role checks (`checkRouteAuthorization` L1655–1656)

---

## 8. Security Assessment

| Control | Status | Evidence |
| --- | --- | --- |
| Default HOST | `127.0.0.1` | L9 |
| Admin PIN default | `change-me` | L11 |
| PIN hashing | scrypt + timing-safe compare (working tree) | L71–72, L1456–1467 |
| Non-Admin login secret | **None** | `createSession` only checks PIN for Admin (L1778–1780) |
| Write auth | Session cookie **or** API token required (working tree) | L1616–1640 |
| Sensitive GETs | Auth required for backup/diagnostics/sessions/reports | L34–49, L1598–1613 |
| Public GET `/status` | **Unauthenticated** (by design for local dashboard) | L6265+ |
| Rate limit | Per IP, default 240/min | L1548–1566 |
| Security headers | nosniff, DENY frame, CSP self, referrer | L1693–1697 |
| CORS | No `Access-Control-Allow-Origin` (same-origin default) | Not set |
| Static path traversal | Blocked via `startsWith(PUBLIC_DIR)` | L5503–5511 |
| Production weak-secret block | **Warn only** in `validate-env.js` L58–64; `start-production.sh` does not hard-fail on `change-me` |
| Secrets in diagnostics | PIN/token values not exported; flags only | `secureEnvironmentSummary` L4055–4068 |
| Dependency CVEs | **Not verified** — no `package-lock` dependencies beyond workspaces; intentional zero runtime deps | `package.json` |
| `.env` | Absent locally; example committed | audit shell |

**Highest security finding:** any client that can reach the HTTP port can `POST /auth/login` as `FOH Audio` / `Stream Director` without a PIN, then (with current working-tree auth) use role-permitted controls including **unguarded vMix start-stream**.

---

## 9. Reliability Assessment

| Topic | Assessment |
| --- | --- |
| Status freshness | 4s cache; poll 5s (10s when tab hidden) |
| Stale telemetry | 5s silence window; no distinct “Stale” severity in alerts — maps to Silence/dropout critical |
| Optimistic hardware | X32 profile `danteCardConnected: true` hardcoded; chain edges map audio “normal” → label `"connected"` (L4517–4526) |
| Retry storms | vMix fetch per status build; no exponential backoff storm beyond poll interval |
| Unhandled promises | Watchdog/status use `.catch` to error log; process handlers log uncaught (L6324–6329) without exit |
| Memory growth | Logs/arrays capped (commandLog 100, issueHistory 200, etc.); rate-limit map cleaned |
| Log rotation | Size/day retention L987–1013 |
| Runtime cache corruption | JSON parse failure → null / defaults (L810–816) |
| Graceful shutdown | Flush queued writes on SIGINT/SIGTERM (L6306–6321); server.close not awaited |
| Sticky OR locks | `liveProductionLock` / `safeStartupMode` restored with `=== true \|\| existing` (L833–834) — can stick ON across restarts until explicitly persisted false |

---

## 10. UX Assessment

| Criterion | Verdict |
| --- | --- |
| Readiness in ≤5s | **Partial** — Command Center + ops bar exist; alert noise from missing telemetry/stream-offline hurts trust |
| Severity distinctness | Critical/warning CSS tokens exist; **Stale / Not Configured / Unknown** not first-class alert semantics |
| Alert explains what/affected/action/safe-during-service | Adaptive incidents add actions (app.js ~734+); many raw alerts are one-line only (`buildStatus` L5273+) |
| Downstream grouping | Adaptive parent grouping present |
| Navigation density | Many workspaces (command-center, topology, audio, stream, logic, analytics, training, governance, etc.) — high cognitive load for volunteers |
| Accidental clicks | `window.confirm` on many destructive UI paths; vMix start lacks confirm requirement server-side |
| Keyboard / Stream Deck / touch | Mobile workspace select present; **no Stream Deck / global shortcuts** found |
| Service timer | Auto-starts from `localStorage` on first visit (app.js L269–270); reset only observed on archive path (~1604) — easy to misread as “service already running” |
| Accessibility | Some `aria-live` / labels; contrast depends on CSS variables — not formally audited |

---

## 11. Testing and CI Assessment

### Existing tests / checks

| Command | What it does | Result this audit |
| --- | --- | --- |
| `npm run lint` | `node --check` + lightweight format scan | PASS |
| `npm run typecheck` | Syntax check server + app | PASS |
| `npm run validate:env` | Profile/ports/env shape | PASS + PIN warning |
| `npm test` | lint + validate:env | PASS |
| `npm run release:check` | env + lint | PASS |
| `npm run test:smoke` | HTTP GETs against running server | **Not run** (service start forbidden by audit rules) |

### Gaps (no automated coverage found)

Status normalization, heartbeat expiry, incident grouping, severity recovery, authZ matrix, confirmation enforcement, allowlists, stale-command rejection, diagnostics redaction, backup/restore, per-integration failure, total network loss, restart mid-service, corrupt cache, long-run stability — **all uncovered**.

### CI

- **No `.github/workflows`**
- Validation endpoint itself marks CI as placeholder (`cicd-placeholder`)

---

## 12. Deployment and Recovery Assessment

**Intended production sequence** (`scripts/start-production.sh`):

1. Require `.env`
2. Source `.env`
3. Default `RPS_PROFILE=Church Local`, `HOST=127.0.0.1`, `PORT=5055`
4. `npm run validate:env`
5. `npm run release:check`
6. `node src/server.js`

**Required / important env vars:** `RPS_ADMIN_PIN`, `RPS_API_TOKEN` (prod writes/headless), `HOST`, `PORT`, `VMIX_API_URL`, `RPS_PROFILE`, optional `RPS_SAFE_STARTUP_MODE`, rate-limit/session/log knobs.

**Backups:** `npm run backup` / `GET /backup/export`; on-disk sample exists under ignored `data/backups/`.

**Rollback:** Tag `v1.0-rehearsal` = initial commit only; **no staged release history**. Fast rollback before service = git checkout of tag + restore `.env` + known backup JSON — feasible but untested in this audit.

**Prod vs dev isolation:** Profile strings + scripts; same binary. Cloud Dashboard explicitly future/unsafe without gateway.

---

## 13. Documentation Drift

| Doc claim | Code reality |
| --- | --- |
| Node 18+ (README Requirements) | Working `package.json` engines `>=20`; README still says 18 |
| “Critical controls require operator confirmation” (production-readiness.md) | Overstated for vMix start/record |
| Phase 13 “automated health tests / integration tests / stress checks” | Mostly **in-process validation builders**, not a real test suite |
| Workspace layout as production platform | Stubs only; runtime still `src/` + `public/` |
| Session Bearer token in older README snippets | Working tree moved to **HttpOnly cookie** (uncommitted); docs partially stale |
| Separate Live Assistant vs Suite | Naming split causes confusion; **one repo** |

---

## 14. Findings Table

| ID | Severity | Category | Evidence | Current behavior | Operational impact | Recommended correction | Effort | Dependencies | Safe without hardware? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F-01 | Critical | Security | `createSession` L1772–1780 | Any role except Admin logs in with no shared secret | LAN/exposed host → full operator impersonation | Require operator password/PIN or device pairing for all control roles; keep View Only open if desired | Medium | Auth UX | Yes |
| F-02 | High | Safety | `VMIX_COMMANDS` L645–668; `runVmixCommand` L3787–3818 | Start stream / start+stop recording without confirmation | Accidental go-live or stop recording | Set `requiresConfirmation: true` for all stream/record mutations; expand `isCriticalLiveAction` | Small | UI confirm already partially exists | Yes (code-only) |
| F-03 | High | Reliability/UX | `classifyAudioSource` L5191–5196; alerts L5297–5303 | Missing meter bridge → Logic I/O **critical Silence/dropout** | Alert fatigue; ignored real faults | Distinct `Not Configured` / `No Telemetry` state until first reading | Medium | Dashboard CSS/copy | Yes |
| F-04 | High | Reliability/UX | `buildLivestreamHealth` L3746–3758 | Non-streaming vMix → stream-offline **critical** + silence critical without telemetry | Pre-service dashboard looks “on fire” | Gate stream-offline severity by service mode / runbook stage | Medium | Runbook mode | Yes |
| F-05 | High | Security | `validate-env.js` L58–64; `ADMIN_PIN` L11 | `change-me` allowed in Church Local/Production with warning only | Trivial Admin takeover if exposed | Fail `start:prod` / Church Production profile when PIN weak or token empty | Small | start-production.sh | Yes |
| F-06 | High | Process | `git status`; diff ~480 lines server | Auth hardening uncommitted; remote still initial commit | Sunday machine may run older insecure auth | Commit/review/push auth cookie + write-auth work; tag a known-good build | Small | Git review | Yes |
| F-07 | Medium | Safety | `checkRouteAuthorization` L1655–1656 | API token bypasses role matrix | Stolen token = Admin-equivalent writes | Scope tokens by role or still require session for control paths | Medium | Clients | Yes |
| F-08 | Medium | Reliability | `X32_PROFILE` L184 | `danteCardConnected: true` hardcoded | Operators may trust profile as live truth | Set false/`unknown` until probed | Small | Docs | Yes |
| F-09 | Medium | Safety | `isCriticalLiveAction` L1727–1735 | Live Production Lock skips start-stream/recording | Lock does not cover go-live path | Include start-stream and recording start/stop | Small | F-02 | Yes |
| F-10 | Medium | Security | `fetchTextWithTimeout` L3611–3631 + env URL | Server fetches arbitrary `VMIX_API_URL` | SSRF if env poisoned | Allowlist host/IP private ranges; reject file:// | Medium | Network policy | Yes |
| F-11 | Medium | Architecture | `src/server.js` 6330 LOC; tech-debt.md | Monolith owns all domains | High regression risk | Extract adapters (vMix, status, auth) behind contracts | Large | shared-types | Yes |
| F-12 | Medium | Testing | `package.json` scripts; no test/ | No unit/integration tests | Silent breakage of safety gates | Add fixture tests for confirm/auth/auto-safe/status classify | Medium | None | Yes |
| F-13 | Medium | UX | app.js L269–270, L1018–1022 | Service timer auto-starts | Misleading “service elapsed” | Explicit Start/Stop/Reset; default stopped | Small | UI | Yes |
| F-14 | Medium | Reliability | `getCachedStatus` L5405–5425 | Serves up-to-4s-old status while refresh pending | Brief stale critical/healthy flicker | Expose `cacheAgeMs`; optional bypass for readiness | Small | Frontend | Yes |
| F-15 | Medium | Docs | README L79 vs package engines | Docs say Node 18; engines ≥20 | Install confusion | Align README/INSTALL | Small | None | Yes |
| F-16 | Low | Security | Public `/status` | Unauthenticated full status on localhost | Acceptable local-first; bad if HOST=0.0.0.0 | Document; optionally bind-token for LAN mode | Medium | Product decision | Yes |
| F-17 | Low | Reliability | Shutdown L6306–6321 | Does not `server.close()` | In-flight requests may drop | Close server then flush | Small | None | Yes |
| F-18 | Low | UX | Many workspaces in index.html | Volunteer overload | Prefer role-filtered nav defaults already partial | Tighten Volunteer default to Command Center only | Medium | Roles | Yes |
| F-19 | Low | Safety | Logic `implemented: false` L5368 but UI still offers buttons | Operators believe controls work | Training risk | Banner “Logic bridge not configured” when placeholder | Small | UI | Yes |
| F-20 | Polish | Maintainability | Workspace packages empty | False sense of modularity | Roadmap OK if labeled | Keep stubs; stop claiming extraction complete | Small | Docs | Yes |
| F-21 | Polish | Observability | No CI workflows | Drift accumulates | Add GitHub Action: lint/typecheck/validate-env | Small | GitHub | Yes |
| F-22 | Medium | Reliability | Frontend topology L945–949 | Castr/platforms critical when stream not normal | False criticals on topology | Mark Castr as Not Configured until real health API | Small | Placeholders | Yes |
| F-23 | Low | Security | `serveStatic` L5508 | `startsWith(PUBLIC_DIR)` without path separator edge cases | Low risk on macOS absolute paths | Use `path.relative` rejection pattern | Small | None | Yes |
| F-24 | Medium | Process | Tag `v1.0-rehearsal` = initial only | No rehearsed release artifact with current code | Cannot roll back to audited working tree | Tag after committing hardened build | Small | F-06 | Yes |

---

## 15. Prioritized Improvement Roadmap

### P0 — required before trusting during a live service

1. **F-06** Ship/commit session-cookie write-auth (or verify production Mac already has it).
2. **F-05** Block production start on weak PIN / missing token.
3. **F-01** Secret-gate all control roles (not only Admin).
4. **F-02 + F-09** Confirm every vMix mutation; include in Live Production Lock.
5. **F-03 + F-04** Stop false-critical silence/stream-offline when not configured / not in live stage.
6. Keep Auto-Safe OFF; treat Logic/X32/Dante controls as non-operational until bridges exist (**already true for Logic/Auto-Safe/X32/Dante**).
7. Bind `HOST=127.0.0.1` unless VPN/trusted LAN documented.

### P1 — major operator and reliability improvements

- F-08, F-19, F-22 clear “placeholder vs live” labeling in UI
- F-13 service timer control
- F-12 safety regression tests (auth, confirm, classify, auto-safe defaults)
- F-07 scoped API tokens
- Rehearse vMix reachability + Logic detection on church Mac (manual; not done this audit)

### P2 — maintainability, reporting, workflow

- F-11 modularize server (vMix adapter, auth, status builder)
- F-14 cache age transparency
- F-15/F-20 documentation alignment
- Backup/restore drill with redaction checklist
- Wire `packages/shared-types` into actual responses

### P3 — future enhancements

- Real read-only X32 OSC / Dante status bridges
- Tested Logic control bridge (Shortcuts/MIDI/OSC) behind same confirmation gates
- WebSocket fanout replacing poll
- CI (F-21), multi-church, cloud gateway
- Stream Deck / keyboard shortcut map
- Durable workflow orchestration only if long-running multi-step recovery is productized (not needed for current request/response monitor)

---

## 16. Recommended First Implementation Phase

**Goal:** Make Sunday monitoring honest and LAN-safe without wiring new hardware bridges.

**Scope (code-only, no hardware access required):**

1. Commit and review the existing uncommitted auth/session work (F-06).
2. Fail production startup when `RPS_ADMIN_PIN` is missing/`change-me` or when Church Local/Production lacks `RPS_API_TOKEN` (F-05).
3. Require a shared operator PIN (or Admin-issued invite) for any `canUseControls` role (F-01).
4. Force confirmation + live-lock coverage for all vMix Function calls (F-02, F-09).
5. Introduce telemetry states: `not_configured` / `stale` vs `silence` (F-03); stage-aware stream alerts (F-04).
6. Add UI banners: “Logic/X32/Dante bridge not configured” (F-19, F-08).
7. Add automated tests for: Auto-Safe default off, confirmation rejection, role denial, audio classify without telemetry, vMix confirm flags (F-12).
8. Tag `v0.25.1-rehearsal-hardened` after green lint/typecheck/validate-env (F-24).

**Explicitly defer:** OSC/X32 writes, Dante Controller automation, Logic keystroke bridges, starting bridges, dependency upgrades (none required for this phase — project is dependency-free).

---

## Appendix A — Safe commands run

| Command | Result |
| --- | --- |
| `npm run lint` | PASS |
| `npm run typecheck` | PASS |
| `npm run validate:env` | PASS (warning: development PIN) |
| `npm run release:check` | PASS |
| `npm test` | PASS |
| `npm run test:smoke` | **Not run** (requires live server) |
| `npm start` / bridges / OSC / hardware | **Not run** (audit safety rules) |

## Appendix B — Could not verify

- Live Logic Pro / MainStage / Dante / X32 / vMix Production PC behavior on church network
- Whether church Mac currently runs committed `12ea810` or the uncommitted working tree
- End-to-end Sunday operator rehearsal
- npm advisory database / supply chain (no lockfile dependencies)
- Accessibility contrast WCAG scores
- Long-running memory profile over a full service

## Appendix C — Dependency install note

No dependency install or upgrade was performed or required for this audit. The application intentionally has **no runtime npm dependencies** in the root `package.json`. Any future install should be justified (e.g., adding a test runner) before execution.
