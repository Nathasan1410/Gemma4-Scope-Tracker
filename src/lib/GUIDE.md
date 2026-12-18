# `src/lib/` — Data & Persistence Guide

This folder owns all static board data, TypeScript schemas, and client storage helpers.

## File Map
| File | Role | Edit When… |
|---|---|---|
| `scope-data.ts` | **Roadmap** sections (`SECTIONS`) + shared `Task`, `Section`, `Priority`, `TaskStatus` types | Updating Oddbranch / TweetCleaner roadmap milestones (see `docs/guides/ROADMAP_GUIDE.md`) |
| `todo-data.ts` | **Founder To-Do** buckets (`TODO_SECTIONS`) | Updating Nathanael's personal checklist (see `docs/guides/TODO_GUIDE.md`) |
| `storage.ts` | `localStorage` persistence (`scope-tracker:v1`) + `CustomTodo` type & sanitizer | Changing persisted browser state schema (keep backwards-compatible!) |
| `reports.ts` | `Report` TypeScript model for the Reports tab | Extending report metadata |
| `task-brief.ts` | Fallback markdown generator when a task has no custom `briefMd` | Tweaking default task brief formatting |

## Guardrails
- **Never change `STORAGE_KEY` (`"scope-tracker:v1"`)** unless deliberately migrating existing data.
- **Never duplicate `task.id`** across `scope-data.ts` and `todo-data.ts`.
- Keep this folder 100% framework-agnostic pure TypeScript (no React JSX).
