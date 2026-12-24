# Knowledge Tab — AI Maintenance Guide

## Where Knowledge Lives
- **Markdown source files (human & AI readable):** `public/knowledge/**/*.md`
- **Auto-generated JSON manifest:** `public/knowledge/index.json` *(never hand-edit! Served lazily when opening Knowledge tab, also directly readable at `/knowledge/index.json`)*
- **Types:** `src/lib/knowledge-types.ts`
- **Indexer & sync script:** `scripts/build-knowledge-index.mjs`
- **UI component:** `src/components/KnowledgeBrowser.tsx`

## How to Add or Update Knowledge Docs
1. Place or edit any `.md` file inside `public/knowledge/` (use root for core playbooks/handbooks, or `public/knowledge/scratch/<topic>/` for raw research & transcripts).
2. Re-run the indexer from the repo root:
   ```powershell
   node scripts/build-knowledge-index.mjs
   ```
   *(Or pass an external brain/research directory as an argument to sync fresh `.md` files and convert `transcripts_full.json` automatically: `node scripts/build-knowledge-index.mjs "<source-dir>"`.)*
3. What the indexer automatically handles:
   - Extracts title, summary, word count, file size, and category (`Master Handbook`, `Reels & X Validations`, `Agencies & Benchmarks`, `Sales, Pricing & Outreach`, `Market & Geo Research`, `Leads & Pre-Builds`, `Handoffs & Transcripts`).
   - Extracts every external `http://` and `https://` reference URL into the doc's **"Referenced Sources & Links"** drawer and the global **"Links"** directory.
   - Rewrites local Windows `file:///` links into clickable in-app `/knowledge/...md` cross-links.
4. Always verify with `npm run lint` and `npm run build`, log the update in `TRACKER_CHANGELOG.md`, commit, and deploy with `vercel --prod --yes`.
