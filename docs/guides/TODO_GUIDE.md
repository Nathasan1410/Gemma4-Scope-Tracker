# Founder To-Do Guide (`src/lib/todo-data.ts`)

Use this guide whenever the founder asks to add, edit, clean up, or reorganize their **personal execution To-Do list** (replaces legacy `Phases`).

---

## Target File
- `src/lib/todo-data.ts` → `export const TODO_SECTIONS: Section[]`

## How `To-Do` Differs From `Roadmap`
- **Roadmap (`scope-data.ts`)** = Strategic milestones & deliverables across Oddbranch + TweetCleaner (the big picture).
- **To-Do (`todo-data.ts`)** = Concrete, bite-sized **personal actions for Nathanael** (things only the founder can click, record, review, approve, or send).

## Current Founder To-Do Buckets
| Bucket `id` | What Belongs Here | ID Prefix Example |
|---|---|---|
| `todo-today` | Immediate manual P0 blockers (~5–20 min actions: DNS, keys, inbox tests) | `todo-*` |
| `todo-web-swarm` | Reviewing AI dev/writing swarms, git commits, visual QA checks | `todo-*` |
| `todo-tweetcleaner` | Hands-on TweetCleaner CWS uploads, screenshots, payout checks | `todo-*` |
| `todo-outreach-admin` | Prospect shortlisting, recording Looms, Wise/Grey setup, tax reminders | `todo-*` |
| `todo-aeo-authority` | Off-site AEO & entity disambiguation (GA4 AI channel, 5 directories, 4 articles, 2 YouTube demos, 28-day probe) | `todo-aeo-*` |

## Built-In Tasks vs. Browser Custom To-Dos
- **Built-in tasks** live in `src/lib/todo-data.ts` (version-controlled in Git, always present).
- **Browser custom To-Dos** are created via the inline **Quick Add (`+ Add`)** bar in the `To-Do` tab (`src/app/page.tsx`) and saved under `customTodos[]` in `localStorage` (`scope-tracker:v1`) + Vercel Blob (`/api/tracker-state`).
- **Promotion Rule:** If the founder asks to "make this permanent" or "add to my To-Do list in the repo", add it to `TODO_SECTIONS` in `src/lib/todo-data.ts` with a stable `todo-*` ID.

## Rules When Updating To-Do
1. Keep titles **action-verb first** (`Verify…`, `Record…`, `Send…`, `Commit…`, `Inspect…`) so the founder can execute without thinking.
2. Never duplicate a `task.id` between `scope-data.ts` and `todo-data.ts` — both share the same `statusById` map!
3. Keep buckets lean (3–7 active tasks per bucket). Archive/remove completed noise only when the founder asks for a weekly cleanup.
4. Log structural To-Do updates in `TRACKER_CHANGELOG.md`.
