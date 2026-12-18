# Reports & Changelog Guide

Use this guide whenever logging board changes (`TRACKER_CHANGELOG.md`) or working with the **Reports** tab.

---

## 1. Changelog (`TRACKER_CHANGELOG.md`)

The **Changelog** tab fetches `/api/tracker-changelog`, which reads `TRACKER_CHANGELOG.md` from the repo root and parses it using `parseChangelog()` in `src/app/page.tsx`.

### Exact Required Markdown Syntax (Do Not Break the Parser!)
```markdown
## YYYY-MM-DD Short Optional Title

### Added

- New item description here

### Changed

- Updated item description here

### Removed

- Removed item description here

### Notes

- Optional context or reminder
```

### Strict Parser Rules
1. Date heading **MUST** match `^## (\d{4}-\d{2}-\d{2})(?:\s+(.*))?$` (e.g., `## 2026-12-19 Weekly Outreach Update`).
2. Subheadings **MUST** be `### Added`, `### Changed`, `### Removed`, or `### Notes`.
3. Entries **MUST** be single-line `- ` bullets under those headings (no nested sub-bullets, or they flatten into the same list).
4. Place the **newest date at the top** (the parser also sorts descending by `YYYY-MM-DD`).
5. **Avoid duplicate dates** (`id` = `YYYY-MM-DD`). If making a second update on the same day, append bullets to today's existing `## YYYY-MM-DD` section!

---

## 2. Reports Tab (`src/lib/reports.ts` & `/api/tracker-state`)

- **Purpose:** Ad-hoc markdown scratchpad / weekly founder progress logs edited live in the browser (`Write` + live `Preview` split view).
- **Schema (`src/lib/reports.ts`):**
  ```ts
  export type Report = {
    id: string;
    title: string;
    md: string;
    createdAt: string; // ISO
    updatedAt: string; // ISO
  };
  ```
- **Persistence:** Synced automatically to Vercel Blob when `BLOB_READ_WRITE_TOKEN` is configured on Vercel. Do **not** hardcode static files for Reports unless the founder explicitly requests a seeded template.
