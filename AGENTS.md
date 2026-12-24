# Oddbranch Board — AI Agent Master Guide

Repo root: `C:\Dev\oddbranch-scopetracker\repo` (deployed at `https://oddbranch-board.vercel.app/`).  
Stack: **Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Vercel Blob**.  
Always check `node_modules/next/dist/docs/` before modifying Next.js-specific APIs.

---

## Quick Routing Table (Read the Matching Guide Before Editing)

| What the Founder Asked You to Update | Primary File to Edit | Read This Guide First |
|---|---|---|
| **Roadmap** (tracks, studio/TweetCleaner milestones, priorities, task briefs) | `src/lib/scope-data.ts` (`SECTIONS`) | `docs/guides/ROADMAP_GUIDE.md` |
| **Founder To-Do** (personal daily/weekly checklist buckets & tasks) | `src/lib/todo-data.ts` (`TODO_SECTIONS`) | `docs/guides/TODO_GUIDE.md` |
| **Knowledge Base** (all MD handbooks, research dossiers, transcripts, & source links) | `public/knowledge/**/*.md` + `scripts/build-knowledge-index.mjs` | `docs/guides/KNOWLEDGE_GUIDE.md` |
| **Changelog** (log what changed on the board — required after Roadmap/To-Do edits) | `TRACKER_CHANGELOG.md` | `docs/guides/REPORTS_AND_CHANGELOG_GUIDE.md` |
| **Reports** (markdown progress reports synced via Vercel Blob) | Live UI / `/api/tracker-state` (`reports[]`) | `docs/guides/REPORTS_AND_CHANGELOG_GUIDE.md` |
| **Oddbranch Brief** (top accordion summary on Roadmap tab) | `public/brief.md` | `docs/guides/BRIEF_GUIDE.md` |
| **Data & Persistence Layer** (types, localStorage, custom To-Dos) | `src/lib/*` | `src/lib/GUIDE.md` |
| **UI Components & Layout** (cards, accordions, pills, header) | `src/components/*` & `src/app/page.tsx` | `src/components/GUIDE.md` |
| **API & Vercel Blob Sync** (shared state snapshots, changelog feed) | `src/app/api/*` | `src/app/api/GUIDE.md` |

---

## Non-Negotiable Rules for Every AI Agent

1. **Never rename or reuse existing `task.id` values.** `localStorage` (`scope-tracker:v1`) and Vercel Blob snapshots map task completion statuses by `task.id`. Renaming an ID wipes the founder's saved status.
2. **Never re-add the `Resources` tab or `/api/resource`.** It was intentionally removed to keep the board fast and bloat-free.
3. **Keep 5 tabs only:** `Roadmap` | `To-Do` | `Knowledge` | `Reports` | `Changelog`.
4. **Always update `TRACKER_CHANGELOG.md`** whenever you add, remove, or significantly change tasks/sections in `scope-data.ts` or `todo-data.ts`.
5. **Respect Oddbranch brand consistency:** 1-word brand **`Oddbranch`** (never `Oddbranch Studio` in UI), primary email **`hello@oddbranch.xyz`**, brand badge **`[ob.]`** (`#f2ff37` on `#111111`).
6. **Verify before finishing:** Run `npm run build` and `npm run lint` inside `C:\Dev\oddbranch-scopetracker\repo` after code/data edits.
