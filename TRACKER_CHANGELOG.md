# Tracker Changelog

This file tracks changes to the Oddbranch Board roadmap, personal To-Do list, and tracker behavior over time.

## 2026-12-18 Oddbranch & TweetCleaner Board Setup

### Added

- Populated Roadmap with 5 real Oddbranch tracks: Oddbranch Website, Tier-1 Demo Prototypes (Harbour Dental, APEXWERK Auto, Atlas, Kinetica), TweetCleaner, Outreach & First $1,000, and Ops/Finance/Hardware.
- Replaced legacy Development Phases with Founder To-Do (`src/lib/todo-data.ts`) organized into Do Today (Manual P0), Website & Prototypes, TweetCleaner To-Do, and Outreach & Founder Admin.
- Added inline Quick Add & Delete support for personal custom To-Do items with instant localStorage + Vercel Blob sync.
- Filled `public/brief.md` with Oddbranch's live studio & TweetCleaner command brief and added `[ob.]` brand badge in the header.
- Added per-segment and per-folder AI agent maintenance guides (`AGENTS.md`, `docs/guides/*`, and local `GUIDE.md` signposts in `src/lib`, `src/components`, `src/app/api`, and `public`).

### Changed

- Default priority filter now shows `All (P0–P2)` on load with 1-click toggle to `Focus: P0 only`.
- Preserved exact order of tasks inside each accordion instead of forcing alphabetical re-sorting.

### Removed

- Removed the `Resources` tab and `/api/resource` route to eliminate clutter and bloat.
- Removed unused `src/lib/dev-phases.ts`.
