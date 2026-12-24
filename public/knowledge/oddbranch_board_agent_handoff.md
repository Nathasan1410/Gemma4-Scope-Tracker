# Oddbranch Board (`oddbranch-scopetracker`) — AI Agent Handoff

> **Purpose:** Give this handoff to any AI agent (Antigravity, Claude Code, Codex, or Swarm worker) so it can safely maintain, update, and deploy **Oddbranch Board** (`https://oddbranch-board.vercel.app/`) without breaking persistence, parser formats, or adding bloat.

---

## 0. Copy-Paste Kickoff Prompt (Paste Directly Into Your New Agent)

```text
You are now the dedicated maintainer & ops agent for Oddbranch Board (`C:\Dev\oddbranch-scopetracker\repo`, deployed at `https://oddbranch-board.vercel.app/`).

BEFORE touching any file, read these two files first:
1. Full Handoff: C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\oddbranch_board_agent_handoff.md
2. Repo Master Guide: C:\Dev\oddbranch-scopetracker\repo\AGENTS.md

STRICT RULES:
- Read the matching guide in `docs/guides/` (and local `GUIDE.md`) before editing any segment (`ROADMAP_GUIDE.md`, `TODO_GUIDE.md`, `REPORTS_AND_CHANGELOG_GUIDE.md`, `BRIEF_GUIDE.md`).
- NEVER rename or reuse existing `task.id` values (breaks localStorage `scope-tracker:v1` & Vercel Blob sync).
- NEVER re-add the removed `Resources` tab or `/api/resource`. Keep strictly 4 tabs: `Roadmap | To-Do | Reports | Changelog`.
- ALWAYS log Roadmap/To-Do updates in `TRACKER_CHANGELOG.md` using the exact date/heading syntax required by `parseChangelog()`.
- ALWAYS run `npm run lint` and `npm run build` in `C:\Dev\oddbranch-scopetracker\repo` after any code/data edit, and check `node_modules/next/dist/docs/` before changing Next.js 16 APIs.
- Only `git push` / deploy when the founder asks.

Confirm you have read the handoff and `AGENTS.md`, summarize the current git/deploy status, and ask what the founder wants to update or deploy first.
```

---

## 1. Current State & Ground Truth (As of 2026-12-18)

| Item | Verified Value |
|---|---|
| **Repo Path** | `C:\Dev\oddbranch-scopetracker\repo` *(note: repo lives inside `\repo`, NOT parent folder)* |
| **Live URL** | `https://oddbranch-board.vercel.app/` (Vercel project `oddbranch-board`, `.vercel/project.json` linked) |
| **Git Remote** | `origin` → `https://github.com/Nathasan1410/Gemma4-Scope-Tracker.git` (branch `main`) |
| **Latest Local Commit** | `06b2ff7` — `feat: tailor Oddbranch Board with Roadmap, Founder To-Do, TweetCleaner & AI guides` |
| **Push / Deploy Status** | **Committed locally only (NOT yet pushed to `origin` / Vercel)** — first action when founder says "deploy/push" is `git push origin main` (or `vercel --prod`). |
| **Stack** | Next.js `16.2.4` (App Router + Turbopack), React `19.2.4`, Tailwind CSS `v4`, `@vercel/blob`, `react-markdown` + `remark-gfm` |
| **Build & Lint Status** | Both `npm run lint` (0 errors) and `npm run build` (`~7.3s`, 4 routes) verified green on commit `06b2ff7`. |
| **Persistence** | Browser `localStorage` key `scope-tracker:v1` (`taskStatusById`, `customTodos`, `updatedAt`) + Vercel Blob sync via `/api/tracker-state` when `BLOB_READ_WRITE_TOKEN` is set in Vercel. |

---

## 2. Exact Repo & Guide Map

Always consult the matching guide before editing:

| Area | Source File(s) | Mandatory Guide to Read First |
|---|---|---|
| **Master Index** | `AGENTS.md`, `CLAUDE.md` (`@AGENTS.md`) | `C:\Dev\oddbranch-scopetracker\repo\AGENTS.md` |
| **Tab 1: Roadmap** | `src/lib/scope-data.ts` (`SECTIONS`) | `docs/guides/ROADMAP_GUIDE.md` |
| **Tab 2: Founder To-Do** | `src/lib/todo-data.ts` (`TODO_SECTIONS`) + inline Quick-Add in `src/app/page.tsx` | `docs/guides/TODO_GUIDE.md` |
| **Tab 3: Reports** | Live browser editor → `/api/tracker-state` (`reports[]`) & `src/lib/reports.ts` | `docs/guides/REPORTS_AND_CHANGELOG_GUIDE.md` |
| **Tab 4: Changelog** | `TRACKER_CHANGELOG.md` → `/api/tracker-changelog` | `docs/guides/REPORTS_AND_CHANGELOG_GUIDE.md` |
| **Oddbranch Brief** | `public/brief.md` → `src/components/ProjectBriefAccordion.tsx` | `docs/guides/BRIEF_GUIDE.md` |
| **Data & Persistence** | `src/lib/*` (`scope-data.ts`, `todo-data.ts`, `storage.ts`, `task-brief.ts`, `reports.ts`) | `src/lib/GUIDE.md` |
| **UI Components** | `src/components/*`, `src/app/page.tsx`, `src/app/layout.tsx` | `src/components/GUIDE.md` |
| **API & Blob Sync** | `src/app/api/tracker-state/route.ts`, `src/app/api/tracker-changelog/route.ts` | `src/app/api/GUIDE.md` |
| **Public Assets** | `public/*` | `public/GUIDE.md` |

---

## 3. Current Board Structure (What Is Already Populated)

### Tab 1 — Roadmap (`src/lib/scope-data.ts`, 5 Tracks)
1. **`oddbranch-web`** (`ob-web-*`) — `oddbranch.xyz` brand, SEO/AEO, v10 anti-slop pass, consumer-first copy, `/api/brief` env key, Bing Webmaster Tools.
2. **`tier1-prototypes`** (`proto-*`) — 71-site LA/NYC/London benchmark, Harbour Dental, APEXWERK Auto (Bengkel), Atlas Advisory, Kinetica Clinical, on-demand MedSpa/Trades.
3. **`tweetcleaner`** (`tc-*`) — v2.5.3 MV3 core, CWS Official URL draft, clean screenshots (replace shotgun-bird), `manifest.json` title & CWS publish, Gumroad → Bank Jago payout, SEO compare push, Polar.sh/Dodo/Creem check.
4. **`outreach-revenue`** (`rev-*`) — 633-prospect database, Async-First Loom playbook, outreach scripts + 1-page proposal, first 20 Looms, `$450` CWS Rescue offer, Close Founding Client #1 (`$950–$1,500+`).
5. **`ops-finance-hardware`** (`ops-*`) — 5 social handles, Zoho Mail DNS & display name, Wise/Grey.co setup, X `@oddbranchxyz` + IG bio link, Coretax `AS.04-01 NPPN KLU 62010` (Jan–Mar 2027), PC Build Stages 1–3.

### Tab 2 — Founder To-Do (`src/lib/todo-data.ts`, 4 Buckets + Browser Quick-Add)
1. **`todo-today`** — Immediate ~15-min manual P0 blockers (Zoho DNS, Zoho display name `Oddbranch`, Web3Forms key in Vercel, live inbox test).
2. **`todo-web-swarm`** — Inspect Swarm v10, commit checkpoint in `C:\Dev\New-Project-Init`, launch Swarm v11 (`APEXWERK Auto` + Harbour Dental), review Writing Agent drafts.
3. **`todo-tweetcleaner`** — Capture clean TweetCleaner UI screenshots, update `manifest.json` & publish CWS draft, verify Gumroad → Bank Jago.
4. **`todo-outreach-admin`** — Shortlist first 20 prospects, send first 5 personalized Looms, verify Wise/Grey.co, Bing/IG/X sweep, Jan 2027 Coretax reminder.

---

## 4. Standard Playbooks for Common Founder Requests

### Playbook A — "Update Roadmap / To-Do Status or Add New Tasks"
1. Read `docs/guides/ROADMAP_GUIDE.md` or `docs/guides/TODO_GUIDE.md`.
2. Edit `src/lib/scope-data.ts` or `src/lib/todo-data.ts`:
   - Assign a new unique slug ID matching the track prefix (never duplicate IDs between `scope-data.ts` and `todo-data.ts`, never rename existing IDs).
   - Keep array order intentional (UI preserves array order inside each status accordion).
   - Remember: changing `defaultStatus` only affects fresh browsers or tasks not yet clicked in `localStorage`/Vercel Blob — remind the founder if they already clicked that task in the live app!
3. Append bullets to today's `## YYYY-MM-DD` section in `TRACKER_CHANGELOG.md` (strictly following `### Added`, `### Changed`, `### Removed`, `### Notes` format — never duplicate an existing date heading!).
4. Run `npm run lint && npm run build` inside `C:\Dev\oddbranch-scopetracker\repo`.

### Playbook B — "Sync Progress From Oddbranch Main Repo (`C:\Dev\New-Project-Init`)"
1. Inspect `C:\Dev\New-Project-Init` (read-only) for shipped routes, commits, or completed demos (e.g., `/demos/harbour-dental`, `/demos/apexwerk-auto`, `/api/brief`).
2. Update matching tasks in `src/lib/scope-data.ts` and `src/lib/todo-data.ts`, update `public/brief.md` if strategic milestones shifted, and log the sync in `TRACKER_CHANGELOG.md`.
3. Run `npm run lint && npm run build`.

### Playbook C — "Commit, Push & Deploy to `oddbranch-board.vercel.app`"
1. Verify `git status` is clean of temp artifacts (`.omc/` is already in `.gitignore`).
2. Run `npm run lint && npm run build`.
3. Commit with a clear conventional message (`feat:`, `chore:`, `fix:`).
4. Only when explicitly requested by the founder: run `git push origin main` (triggers Vercel auto-deploy on `oddbranch-board`, or run `vercel --prod` if needed) and verify `https://oddbranch-board.vercel.app/` returns HTTP 200.

---

## 5. Non-Negotiable Guardrails (Zero Regressions)

- **Brand:** Strictly 1-word **`Oddbranch`**, email **`hello@oddbranch.xyz`**, badge **`[ob.]`** (`#f2ff37` on `#111111`).
- **Anti-Bloat:** Keep strictly **4 tabs** (`Roadmap | To-Do | Reports | Changelog`). Do **not** re-add `Resources`, `/api/resource`, drag-and-drop packages, or heavy UI frameworks.
- **Backwards-Compatible Blob Persistence:** When touching `/api/tracker-state/route.ts` or `src/lib/storage.ts`, always default missing optional fields (`taskStatusById ?? {}`, `customTodos ?? []`, `reports ?? []`) so old Vercel Blob snapshots never crash.
- **Public Folder Hygiene:** Never put secrets, API keys, or private credentials in `public/` (served publicly on Vercel).
- **Windows PowerShell 5.1:** Do not use `&&` or `||` in shell commands; use `;` and check `$LASTEXITCODE`.
