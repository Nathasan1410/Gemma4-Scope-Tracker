# `src/components/` — UI Component Guide

Minimalist, fast Tailwind v4 components for `Oddbranch Board`. Keep the UI crisp, calm, and bloat-free.

## Component Map
| File | Responsibility |
|---|---|
| `ScopeCard.tsx` | Left-sidebar card showing section title, focus subtitle, and live `done/total` KPI badge |
| `SegmentAccordion.tsx` | Right-panel status group (`Not done yet`, `On progress`, `Completed`) wrapping `TaskRow` items |
| `TaskRow.tsx` | Individual task card: title, `PriorityPill`, optional `Custom` badge + `×` delete button, status `<select>`, and collapsible `Show brief MD` panel |
| `ProjectBriefAccordion.tsx` | Collapsible top banner on the **Roadmap** tab rendering `public/brief.md` |
| `MarkdownBlock.tsx` | Safe `react-markdown` + `remark-gfm` renderer used for briefs, reports, and task notes |
| `PriorityPill.tsx` | Compact visual badge for `P0`, `P1`, `P2`, `CUT` |
| `StatusPill.tsx` | Compact visual badge for `not_started`, `in_progress`, `done` |

## Visual & Scope Guardrails
1. **No Bloat:** Do not add drag-and-drop libraries, heavy icon packs, modals, or extra tabs unless explicitly requested by the founder.
2. **Preserve Brand Accent:** Header uses `[ob.]` acid-yellow `#f2ff37` with `#111111` ink; keep the rest of the board clean monochrome `zinc-50` / `zinc-200` / `zinc-900` so priorities and statuses pop immediately.
3. **Preserve Instant Auto-Save:** Every status change or custom To-Do action saves immediately with zero "Save" button friction.
