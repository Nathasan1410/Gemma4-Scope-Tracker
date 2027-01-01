# Tracker Changelog

This file tracks changes to the Oddbranch Board roadmap, personal To-Do list, and tracker behavior over time.

## 2027-01-01 Batch 2 IG Reels Sync (17 Unique Links Transcribed via InstaBox & Validated Across 163 Sources)

### Added

- Synced **Batch 2: 17 Instagram Reels & Posts** into the live **Knowledge** tab (`Reels & X Validations` + `Module 11 / KB-11` in `oddbranch_master_knowledge_board.md`), including the pinned synthesis `oddbranch_17_ig_reels_batch2_transcripts_and_validated_knowledge.md`, verbatim InstaBox VPS transcripts (`scratch/reels_batch2/raw_17_ig_reels_batch2_transcripts.md`), and 4 empirical Helium validation dossiers (`scratch/reels_batch2/01..04_*.md` totaling **163 verified canonical 2024–2026 sources**).

### Changed

- Updated `scripts/build-knowledge-index.mjs` to auto-convert `scratch/reels_batch2/transcripts_batch2.json` into `raw_17_ig_reels_batch2_transcripts.md` and pin the Batch 2 master synthesis.
- Updated `todo-tc-gumroad-payout` to enable Gumroad's free built-in **24-hour Abandoned Cart workflow** while codifying the strict CWS & FTC `16 CFR § 465.4` ban against review-conditioned Gumroad discounts.

## 2027-01-01 406-Source Agency SEO, Entity, Paid Ads & Backlink Validation Sync

### Added

- Synced the **406-source Master Validation Pack** (`oddbranch_fb_thread_406_source_master_validation.md` pinned under `Master Handbook` + 5 Helium research dossiers `scratch/fb_thread_validation/01..05_*.md` and `scratch/gsc_crawled_not_indexed_diagnosis.md` under `Market & Geo Research`, plus `Module 10 / KB-10` in `oddbranch_master_knowledge_board.md`) into the live **Knowledge** tab.

### Changed

- Updated `todo-aeo-analytics-setup` to include **Google Search Console Platform Properties (`sc-creator-profile:` via OAuth, launched July 2026)** for connecting `@OddbranchXyz`, `@tweetcleanerxyz`, Instagram `@oddbranch.xyz`, and YouTube `@oddbranchxyz` directly inside GSC, alongside completing the final OSS NIB PDF upload in `chatgpt.com/business-hub` Persona KYC (`oddbranch.xyz` HTML domain verification already live).
- Updated `todo-aeo-week1-profiles` to flag the live `oddbranch.xyz` JSON-LD disambiguation fix (`Person.sameAs` → `github.com/Nathasan1410` vs. `Organization.sameAs` → `github.com/oddbranch`) and add **`SourceBottle`** (`$0` AU/NZ earned journalist quotes).
- Updated `todo-tc-dofollow-backlinks` with the live-verified `Dev.to` HTML inspection (`100% dofollow` on article body links vs. `ugc` on profile links) and Google's Sept 2025 `.xyz` TLD trust threshold (`5–15` clean English referring domains; hard pass on ID `SeedBacklink`).

## 2026-12-27 Founder To-Do Sync (GSC Indexing Fix, Dofollow Backlink Sequence & 2026 AI Stack)

### Added

- Added `todo-tc-dofollow-backlinks` (5–8 real `dofollow` backlinks to `tweetcleaner.oddbranch.xyz` sequenced *after* the `<60s` YouTube demo video) and `todo-dev-anti-slop-gate` (`no-ai-design-slop/SKILL.md` + Microsoft Clarity snippet).

### Changed

- Updated `todo-tc-gsc-ar-aeo-baseline` to target the real live root causes of `Crawled - currently not indexed` (100% locale UI translation to fix 41%–66% EN chrome, temporary `noindex` on 12 thin localized subpages, 301 `/tools/archive-inspector` → `/tools/x-archive-inspector`, thickening EN `/alternatives/*`, and verifying `sitemap-index.xml`).
- Upgraded `todo-aeo-analytics-setup` to P0 including **Brave Search** (Claude index), **Microsoft Clarity** (free AI Citations), **GSC BigQuery Export**, and **`chatgpt.com/business-hub`**.
- Updated `todo-record-5-looms`, `todo-bing-ig-x`, `todo-aeo-week1-profiles`, and `todo-aeo-4-articles` to match the simplified 3-offer web studio positioning, Paid-Ad clinic pre-builds + SG/Perth/NZ agency outreach, and claimed Oddbranch/TweetCleaner social bios.
- Marked `todo-dev-anti-slop-gate` as completed (`defaultStatus: "done"`) after installing `agent-skills/ui/no-ai-design-slop/SKILL.md` into `.agents/skills/` & `~/.gemini/skills/` + `AGENTS.md`, wiring env-gated Microsoft Clarity into `oddbranch.xyz` (`NEXT_PUBLIC_CLARITY_PROJECT_ID`) and `tweetcleaner.oddbranch.xyz` (`PUBLIC_CLARITY_PROJECT_ID`), adding SSR in-paragraph contextual links from `/`, `/projects/tweetcleaner`, and `/tweetcleaner/security` to `tweetcleaner.oddbranch.xyz/` & `/tools/x-archive-inspector`, and syncing `Organization.sameAs` (`+x.com/oddbranchxyz`) & `SoftwareApplication.sameAs` (`+x.com/tweetcleanerxyz`) across both domains while removing legacy `"oddbranch studio"` / `"Odd Branch"` / personal Gmail leaks from `tweetcleaner.oddbranch.xyz` JSON-LD.

## 2026-12-24 Dedicated Knowledge Tab (77 MD Docs, Transcripts & 1,300 Source Links)

### Added

- Added the new **Knowledge** tab (`Roadmap | To-Do | Knowledge | Reports | Changelog`) powered by `src/components/KnowledgeBrowser.tsx` and `src/lib/knowledge-index.ts`, importing all **77 Markdown knowledge files** (`public/knowledge/**/*.md`) including the Master Knowledge Board (`KB-01` → `KB-09`), 19 X/Instagram link validations & verbatim InstaBox transcripts (`raw_14_ig_reels_transcripts.md`), 22 real-agency forensic audits, 71 Tier-1 benchmarks, 90 dentist leads, and Top-8 paid-ad pre-build packs.
- Added instant search across all 77 docs, 7 category filter pills, a global **Links** directory of **1,300 deduplicated external reference URLs**, per-document **Referenced Sources & Links** drawer, **Raw MD / Rendered** toggle, **Copy MD**, **Download `.md`**, copyable repo path for AI agents, and clickable in-app cross-links between `.md` files.
- Added reusable indexer `scripts/build-knowledge-index.mjs` and maintenance guide `docs/guides/KNOWLEDGE_GUIDE.md`.

### Changed

- Upgraded `src/components/MarkdownBlock.tsx` with clean GFM table styling, external link attributes, and internal `/knowledge/*.md` navigation callbacks.
- Updated `AGENTS.md` routing table and tab count (5 tabs; `Resources` remains permanently removed).

## 2026-12-21 Oddbranch 5-Second Positioning, 3-Offer Simplification & Verified Top-5 Pricing Rebuild

### Changed

- Rebuilt `#process` and `#pricing` on `oddbranch.xyz` strictly around the 5 forensically verified studio benchmarks (`baked.design/pricing`, `flowout.com/pricing`, `ditta.studio` / `michaelpumo.com`, `finsweet.com`, `alfdesigngroup.com`), purging all Dentifi/Designjoy funnel gimmicks (`Your total time needed` pills, discount strike-throughs, top sales banners) in favor of a calm 3-phase process (`Plan & scope` → `Design & build` → `Review & launch`), separated Two-Track Pricing (`01 · Website builds`: Single Landing Page `From $550` + Custom Website `$950` founding / `$1,800–$2,500` standard; `02 · Ongoing care & search visibility`: Monthly Care `$150/mo` + Google & AI Search `From $750`), 4-tile Studio Standards strip, and calm Flowout-style comparison table below pricing.
- Marked `todo-review-v10` as completed (`defaultStatus: "done"`) after deploying the simplified `oddbranch.xyz` to Vercel Cloud: 5-second service-business website & online booking positioning, ONLY 3 plain-English offers (Custom Website/Redesign `$950` founding / `$1,800–$2,500` regular / `$450–$650` single ad landing page, Monthly Care Plan `$100–$195/mo`, Google & AI Search Visibility `$500–$1,000`), visible 6-step plain-English workflow, demoted Chrome extensions to a 1-line on-request note (removed all outdated MV2→MV3 migration & `$450` rescue pitch copy while keeping all indexed URLs `200 OK`), and fixed all 4 pixel bugs (removed clipped rolling navbar text, removed `"studio."` from `tweetcleaner-real-ui.png`, tightened Swara text + added live `marlow-dental.pages.dev` showcase card, and tuned `MagnetGrid` dots).
- Synced `public/brief.md` and `todo-launch-swarm-v11` to reflect live Marlow Dental v3.2 (`Esri World Street Map`, RTL marquee, 8 calm sections) and the simplified 3-offer studio positioning.

## 2026-12-20 Marlow Dental v2 Live on Cloudflare Pages

### Changed

- Upgraded `proto-harbour-dental` to **Marlow Dental v3.2** live on `https://marlow-dental.pages.dev`: unified typography & palette across Google Reviews (`3-up` clean pagination right after Clinicians, zero half-cut cards) and Studios Map (`Leaflet + CartoDB Voyager` interactive adblocker-proof NYC street map with terracotta pin & smooth SoHo/West Village `flyTo`), sequenced directly below Written Fees + FAQ and right above the single Closing Invitation.
- Updated `todo-launch-swarm-v11` to inspect live Marlow Dental v2 and greenlight Prototype #2 (`APEXWERK Auto` on `apexwerk-auto.pages.dev`).

## 2026-12-19 Web3Forms Live Lead Capture

### Added

- Published full chronological Master Session Report (`report-2026-12-19-master-dev-ops-log`) in `src/lib/reports.ts` covering the Oddbranch cleanup, v10/v11 post-mortem, Commercial Media CLI, Cloudflare MCP/Pages, Marlow Dental + 10-site full-page REA dissection, Zoho Mail DNS/Aliases/MCP, and live Web3Forms lead capture, wired to render cleanly in both local and shared modes in the Reports tab.
- Added `todo-aeo-install-seo-mcps` (`Oddbranch AEO & Entity`) for installing the `$0` multilingual SEO/AEO MCP stack (SerpApi Official MCP + `AminForou/mcp-gsc` + already-ready `check-cws-ranks.mjs`) and updated `todo-aeo-analytics-setup` to explicitly import both `oddbranch.xyz` and `tweetcleaner.oddbranch.xyz` into Bing Webmaster Tools.

### Changed

- Updated `ob-web-api-brief-env` and `todo-web3forms-key` to `in_progress` after wiring `NEXT_PUBLIC_WEB3FORMS_KEY` and `WEB3FORMS_ACCESS_KEY` into Vercel Production, switching `ProjectBriefSection.tsx` to Web3Forms' official browser-side submission (avoiding server-IP 403 blocks), and deploying live to `oddbranch.xyz` (pending founder recipient switch to `hello@oddbranch.xyz` + 1 live Chrome test).
- Added step-by-step `briefMd` Web3Forms verification & recipient-switch guide inside `todo-web3forms-key` (sequenced right after Zoho Mail MX/DNS verification).
- Marked `ops-zoho-dns-finish` and `todo-zoho-dns` as completed (`defaultStatus: "done"`) after verifying 5/5 Zoho DNS records (`MX`, `SPF`, `DKIM`), 1-inbox aliases (`hello@`, `nathanael@`, `support@`), and live incoming Web3Forms email via Zoho Mail MCP.
- Marked `ob-web-api-brief-env` and `todo-web3forms-key` as completed (`defaultStatus: "done"`) after verifying `hello@oddbranch.xyz` in Web3Forms and confirming a live Chrome submission on `oddbranch.xyz/#contact` landed cleanly in Zoho Inbox (all `Do Today (Manual P0)` items complete).

## 2026-12-19 111-Source Sales Truth, Compliance & Payment Rail Calibration

### Changed

- Updated `todo-setup-wise-grey` and `ops-wise-grey-payouts` after verifying Wise Business Indonesia is send-only (switched primary client invoice rails to Grey.co for USD/EUR/GBP + Payoneer for AUD → Bank Jago IDR, with Upwork Direct Contracts optional escrow).
- Calibrated `todo-record-5-looms` to a controlled 14-day split test (10 Independent Dentists via Marlow Dental v2 + 10 Euro/PPF Auto Workshops via APEXWERK) to measure real reply-to-deposit velocity before picking 1 niche.
- Updated `todo-review-v10` with exact pixel-verified visual bugs found on `oddbranch.xyz` & `marlow-dental.pages.dev` (invisible cream-on-white nav links, hero contrast, clipped rolling navbar text, stale `oddbranch studio.` screenshot) and updated `todo-record-5-looms` with the 27 live-verified broken-site AU/NZ/SG hot leads.

### Notes

- Confirmed Chrome Web Store Spam & Abuse policy + US FTC 16 CFR Part 465 (§ 465.4, up to $53,088/violation) strictly prohibit offering a $10 Gumroad discount in exchange for a 5-star review; keep TweetCleaner review prompts strictly neutral and un-gated.
- Confirmed Cloudflare Pages ($0/mo commercial static) beats Vercel Hobby (non-commercial TOS restriction) for client sites, paired with transparent $95–$195/mo Care Plans.

## 2026-12-18 Oddbranch & TweetCleaner Board Setup

### Added

- Populated Roadmap with 5 real Oddbranch tracks: Oddbranch Website, Tier-1 Demo Prototypes (Harbour Dental, APEXWERK Auto, Atlas, Kinetica), TweetCleaner, Outreach & First $1,000, and Ops/Finance/Hardware.
- Replaced legacy Development Phases with Founder To-Do (`src/lib/todo-data.ts`) organized into Do Today (Manual P0), Website & Prototypes, TweetCleaner To-Do, and Outreach & Founder Admin.
- Added inline Quick Add & Delete support for personal custom To-Do items with instant localStorage + Vercel Blob sync.
- Filled `public/brief.md` with Oddbranch's live studio & TweetCleaner command brief and added `[ob.]` brand badge in the header.
- Added per-segment and per-folder AI agent maintenance guides (`AGENTS.md`, `docs/guides/*`, and local `GUIDE.md` signposts in `src/lib`, `src/components`, `src/app/api`, and `public`).
- Added completed TweetCleaner milestone `tc-v261-github-aeo-foundation` (v2.6.0 live, v2.6.1 verified 100-lifetime build, first $19.99 Taiwan sale, Gumroad PPP/PayPal/Stripe, GitHub DR-96 Docs Hub) plus missing execution milestones `tc-video-demo-youtube-7lang` and `tc-manual-prospect-outreach` in `src/lib/scope-data.ts`.
- Added missing unconfirmed TweetCleaner founder To-Dos (`todo-tc-record-demo-video`, `todo-tc-outreach-daily-batch`, `todo-tc-aeo-directories-articles`, `todo-tc-gsc-ar-aeo-baseline`) in `src/lib/todo-data.ts` without duplicating any existing tasks.
- Added Roadmap milestone `ob-web-offsite-aeo` (Off-site AEO & entity disambiguation for Google AI Overview, ChatGPT & Perplexity) and new Founder To-Do bucket `Oddbranch AEO & Entity` (`todo-aeo-authority`) with 5 non-duplicate execution tasks.
- Added deduplicated Roadmap items `ops-cloudflare-media-stack` (Commercial Media CLI Unsplash/Pixabay/Openverse + Wrangler + Cloudflare Antigravity plugin) and `ob-web-portfolio-stories-media` (founder project stories, demo videos & Charity-Tree decision).
- Added deduplicated Founder To-Do items `todo-cf-plugin-signin` (restart agy + sign in to Cloudflare MCP via `/plugin`), `todo-gsc-sitemap-recheck`, and `todo-portfolio-stories`.
- Added default-on Dark Mode (`#0b0b0e` soft charcoal + `[ob.]` `#f2ff37` accents) with header Light/Dark toggle switch persisted in `localStorage` (`oddbranch-board:theme`) and zero white-flash init script.

### Changed

- Marked `ob-web-consumer-copy` as completed (`defaultStatus: "done"`) after Phase 1–4 consumer copywriting overhaul, Yogyakarta (GMT+7) sync, on-site AEO Entity Disambiguation, permanent `oddbranch-copywriting` skill, and green `pnpm build`.
- Marked `ob-web-v10-antislop` and `todo-writing-agent-pass` as completed (`defaultStatus: "done"`) after removing all in-repo `/demos/*` slop, restoring `studio-hero.jpg` + Playtime 60fps & Swara 1080p videos, and verifying live `oddbranch.xyz` HTTP 200.
- Marked `todo-cf-plugin-signin` as completed (`defaultStatus: "done"`) after Cloudflare MCP OAuth sign-in was verified live via `whoami`.
- Pivoted `tier1-prototypes` track and `todo-web-swarm` / `todo-aeo-youtube-demos` from in-repo `/demos/*` routes to standalone Cloudflare Pages (`*.pages.dev`), updating `proto-harbour-dental` and `todo-launch-swarm-v11` to track live `marlow-dental.pages.dev` v1 and its v2 upgrade from the 10-site full-page REA dissection.
- Updated `todo-writing-agent-pass` in place to reflect the remaining founder step: passing the Writing Agent handoff report to Dev Agent and spot-checking live copy after deploy.
- Synced `tweetcleaner` roadmap track focus to live `v2.6.1` (14 languages, 100 free lifetime + $19.99 Early Bird LTD).
- Default priority filter now shows `All (P0–P2)` on load with 1-click toggle to `Focus: P0 only`.
- Preserved exact order of tasks inside each accordion instead of forcing alphabetical re-sorting.
- Updated existing TweetCleaner & Zoho tasks (`tc-cws-url-draft`, `tc-clean-store-assets`, `tc-manifest-title-submit`, `tc-gumroad-bank-jago`, `tc-seo-compare-push`, `todo-zoho-dns`, `todo-zoho-display-name`, `todo-tc-clean-screenshots`, `todo-tc-publish-cws`, `todo-tc-gumroad-payout`) and `public/brief.md` to reflect v2.6.0 live, v2.6.1 ready (`100` free deletions lifetime), ready screenshots/kits on disk, and Zoho 1-inbox alias setup while keeping every existing `task.id` unchanged.

### Removed

- Removed the `Resources` tab and `/api/resource` route to eliminate clutter and bloat.
- Removed unused `src/lib/dev-phases.ts`.
- Deduplicated overlapping Founder To-Do items in `src/lib/todo-data.ts` (merged `todo-zoho-display-name` into `todo-zoho-dns`, `todo-test-brief-inbox` into `todo-web3forms-key`, `todo-gsc-sitemap-recheck` + Bing import into `todo-aeo-analytics-setup`, and `todo-pick-first-20` into `todo-record-5-looms`; clarified `github.com/oddbranch` already claimed and narrowed `todo-portfolio-stories` vs `todo-aeo-youtube-demos`).
