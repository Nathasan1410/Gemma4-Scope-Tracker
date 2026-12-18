# `src/app/api/` — API & Sync Guide

Server-side Route Handlers powering shared cross-device persistence and changelog loading.

## Route Map
| Route | Method(s) | Purpose |
|---|---|---|
| `/api/tracker-state` (`tracker-state/route.ts`) | `GET`, `POST` | Reads/writes latest JSON snapshot (`taskStatusById`, `customTodos`, `reports`, `updatedAt`) to **Vercel Blob** under prefix `scope-tracker/tracker-state/`. Falls back cleanly to `{ mode: "local", state: null }` when `BLOB_READ_WRITE_TOKEN` is unset. |
| `/api/tracker-changelog` (`tracker-changelog/route.ts`) | `GET` | Reads `TRACKER_CHANGELOG.md` from repo root and returns raw markdown text for the Changelog tab. |

## Strict Rules
1. **Backwards-Compatible Blob Schema:** Older Vercel Blob snapshots may not contain newer optional arrays (such as `customTodos`). Always sanitize and default missing fields (`?? {}` / `?? []`) when reading in `readCurrentState()`.
2. **Do Not Re-Add `/api/resource`:** The `Resources` tab was intentionally removed.
3. **Zero Secrets in Responses:** Never expose `BLOB_READ_WRITE_TOKEN` or private Blob URLs in JSON responses.
