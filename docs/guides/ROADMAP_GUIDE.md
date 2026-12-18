# Roadmap Guide (`src/lib/scope-data.ts`)

Use this guide whenever the founder asks to add, edit, reorder, complete, or cut **studio/product roadmap items** (Oddbranch website, Tier-1 prototypes, TweetCleaner, outreach/revenue, ops/finance/hardware).

---

## Target File
- `src/lib/scope-data.ts` → `export const SECTIONS: Section[]`

## Exact Schema
```ts
export type Priority = "P0" | "P1" | "P2" | "CUT";
export type TaskStatus = "not_started" | "in_progress" | "done";

export type Task = {
  id: string;                 // IMMUTABLE slug (used as persistence key!)
  title: string;              // Crisp imperative title (4–10 words)
  note: string;               // 1-line plain-English context / acceptance note
  briefMd?: string;           // Optional markdown shown in "Show brief MD"
  defaultStatus?: TaskStatus; // Initial status for fresh browsers ONLY
  priority: Priority;
};
```

## Current Roadmap Sections & ID Prefixes
Keep every new task inside its matching track and follow its ID prefix:

| Section `id` | Domain | ID Prefix Example |
|---|---|---|
| `oddbranch-web` | `oddbranch.xyz` storefront, SEO/AEO, copywriting, `/api/brief` | `ob-web-*` |
| `tier1-prototypes` | Sellable LA/NYC/London industry demos (Dental, Bengkel, Physio, etc.) | `proto-*` |
| `tweetcleaner` | TweetCleaner Chrome MV3 extension, CWS listing, Gumroad payouts, SEO | `tc-*` |
| `outreach-revenue` | Prospecting, Loom audits, proposals, MV3 rescues, revenue targets | `rev-*` |
| `ops-finance-hardware` | Zoho Mail, handles, Wise/Grey payouts, Indonesia tax (NPPN), PC build | `ops-*` |

## Rules When Updating Roadmap
1. **ID Stability:** Never edit an existing `task.id`. To retire a task, set `priority: "CUT"` (it stays hidden from active KPIs without breaking stored state) or remove it only if explicitly asked.
2. **Order Matters:** Tasks render in the **exact array order** inside each status bucket (`Not done yet`, `On progress`, `Completed`). Put highest-leverage tasks first.
3. **Priority Meanings:**
   - `P0` = Revenue or launch blocker (must finish soon; visible in `Focus: P0 only` mode).
   - `P1` = High-leverage growth / hygiene (do right after P0s).
   - `P2` = Nice-to-have / future expansion.
   - `CUT` = Explicitly dropped / out of scope (hidden by default).
4. **`defaultStatus` Caveat:** Updating `defaultStatus` updates fresh browsers/sessions, while existing browsers/Vercel Blob snapshots keep whatever status was already clicked in the UI. Mention this if the founder asks you to mark an existing task `done` in code!
5. **Write Useful `briefMd`:** For complex tasks, include short `### Steps` or `### Acceptance Gate` bullets so the founder can click `Show brief MD` and execute immediately.
6. **Mandatory Follow-Up:** Add a dated bullet in `TRACKER_CHANGELOG.md` summarizing what was added/changed/removed.
