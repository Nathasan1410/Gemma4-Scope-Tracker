# Studio Brief Guide (`public/brief.md`)

Use this guide whenever updating the **Oddbranch brief** collapsible summary shown at the top of the **Roadmap** tab.

---

## Target File
- `public/brief.md` (fetched at runtime by `src/components/ProjectBriefAccordion.tsx`).

## What Belongs Here (Keep It Ultra-Concise!)
Target **10–20 lines max** so the founder can glance at it in 10 seconds:
1. **Core Identity:** Brand name (`Oddbranch`), email (`hello@oddbranch.xyz`), live domains (`oddbranch.xyz`, `tweetcleaner.oddbranch.xyz`, `oddbranch-board.vercel.app`).
2. **Focus Pillars:** Current active revenue offers (Websites & Booking Flows, Custom Chrome Extensions / CWS Rescues, TweetCleaner LTD).
3. **Current North-Star Milestone:** Active revenue/outreach goal (e.g., First `$1,000` → PC Workstation stages) and critical tax/payout reminders.

## Rules
- Never turn `public/brief.md` into a 500-line wiki — long research lives outside this tracker.
- If referencing an image in `public/`, always use an absolute root path (`![Label](/filename.png)`).
- Never include secret API keys, passwords, or private tokens in `public/brief.md` (anything in `public/` is publicly accessible on Vercel!).
