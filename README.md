# Oddbranch Board

Single-page internal tracker for **Oddbranch** and **TweetCleaner**: Roadmap, personal Founder To-Do (with inline quick-add), Reports, and Changelog — with instant local + Vercel Blob persistence.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit Data

- Roadmap: `src/lib/scope-data.ts` (`SECTIONS`)
- Founder To-Do: `src/lib/todo-data.ts` (`TODO_SECTIONS`) — or add custom to-dos directly in the browser UI
- Studio brief: `public/brief.md`
- Changelog: `TRACKER_CHANGELOG.md`

See `AGENTS.md` and `docs/guides/` for per-segment AI agent update guides (`ROADMAP_GUIDE.md`, `TODO_GUIDE.md`, `REPORTS_AND_CHANGELOG_GUIDE.md`, `BRIEF_GUIDE.md`).

## Persistence

Task statuses and custom To-Do items are stored in `localStorage` (`scope-tracker:v1`). With `BLOB_READ_WRITE_TOKEN` set in Vercel, `/api/tracker-state` syncs statuses, custom To-Dos, and Reports across devices via Vercel Blob.
