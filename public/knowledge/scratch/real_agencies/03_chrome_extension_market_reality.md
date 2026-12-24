# Chrome Extension Freelance & Agency Market Reality Check (2025–2026)

**Bottom Line Up Front (Zero Copium):**
1. **Manifest V2 → V3 migration is 100% dead as a service in late 2026.** Chrome killed consumer MV2 in July 2025 (Chrome 138), ended the enterprise policy in Chrome 139, silently purged 44,158 abandoned MV2 listings in October 2025, and completed the final Chrome Web Store wipe on August 31, 2026. Pitching "MV3 migration" in late 2026 makes a studio look 18–24 months out of date.
2. **Pure-play "Chrome Extension Agencies" barely exist.** Even the names people assume are extension agencies either aren't agencies (`BrowserJet` is a cloud browser SaaS) or don't exist (`ExtensionCraft` is a Minecraft modpack). Almost everyone actually making serious money building extensions positions them as **one capability inside a broader Full-Stack, SaaS, AI, or Custom Browser Engineering studio**.
3. **The freelance extension market is a tiny micro-niche (~100x smaller than websites) whose low end was hollowed out by vibe coding.** Upwork averages only ~30–100 active Chrome extension postings globally at any given time, with compressed median rates ($25–$41/hr). Real budgets ($6k–$35k+) go to **B2B SaaS companion extensions, AI workflow sidebars, and CRM/data overlays**—all of which require full-stack backend/OAuth/API engineering and carry ugly ongoing DOM-breakage liability.
4. **Verdict for Oddbranch:** Keep **Websites** as the single, crystal-clear flagship offer. Position Chrome extensions strictly as a **secondary capability ("we also build custom browser tools on request")** and use `TweetCleaner` as *proof of engineering depth* rather than a standalone agency vertical.

---

## 1. Is MV2 → MV3 Migration Dead by Late 2026?

**Yes. Completely dead.** The founder's instinct is 100% right.

### Verified Chrome Manifest V2 Shutdown Timeline

| Date / Version | Milestone | Source |
|---|---|---|
| **Jan 2022** | Chrome Web Store stopped accepting new public MV2 extensions. | [Chrome for Developers](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline) |
| **June 2024** | Pre-stable channels (Canary/Dev/Beta) began showing MV2 deprecation warnings; MV2 extensions lost "Featured" badges. Google reported **>85% of actively maintained CWS extensions** had already migrated to MV3. | [Chrome for Developers](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline) / [Google Blog](https://blog.google) |
| **Oct 2024** | Gradual disabling of MV2 extensions began in Chrome Stable (with a temporary user re-enable toggle). | [Chrome for Developers](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline) |
| **Mar 31, 2025** | MV2 extensions disabled by default across all channels. | [Chrome for Developers](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline) |
| **Jul 24, 2025 (Chrome 138)** | MV2 permanently disabled everywhere for consumer users; manual re-enable toggle stripped out. | [Chrome for Developers](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline) / [9to5Google](https://9to5google.com) |
| **Chrome 139 (Mid/Late 2025)** | Enterprise grace policy (`ExtensionManifestV2Availability`) removed—ending official MV2 support for managed Chrome enterprise fleets. | [Chrome for Developers](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline) |
| **Oct 9–10, 2025** | **The Silent Mass Purge:** Analytics tracker **Exstats** recorded Google removing **44,158 MV2 listings** (~25.4% of the store, ~92.3M cumulative users) in a 48-hour window. **~92.5% of those removed hadn't been updated since 2021 or earlier**—meaning they were abandoned hobby/zombie projects, not paying clients. | [Exstats — The MV2 Purge in Numbers](https://exstats.com) |
| **Mid-2026 (Chrome 150–151)** | Google scrubbed remaining internal legacy flags and code paths (`AllowLegacyMV2Extensions`). | [Chrome / Chromium Release Tracking](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline) |
| **Aug 31, 2026** | Final formal purge of all remaining MV2 extensions from the Chrome Web Store. Active CWS catalog is now **100% Manifest V3**. | [Chrome for Developers](https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline) / [9to5Google](https://9to5google.com) |

### What About Microsoft Edge & Mozilla Firefox? (No Copium Check)
- **Microsoft Edge:** Began consumer MV2 warnings in August 2026 and will retire its enterprise `ExtensionManifestV2Availability` policy between **January and April 2027** ([Windows / Microsoft Message Center](https://windows.com), [Merill.net](https://merill.net)). However, Exstats tracked only **~3,339 live MV2 listings** on the Edge store—almost all either abandoned or internal corporate IT extensions handled by existing enterprise vendors. That is not a freelance lead-gen engine.
- **Mozilla Firefox:** Officially **continues supporting MV2** (including blocking `webRequest`) with **no deprecation plans** and a standing commitment to give at least 12 months' notice if that ever changes ([Mozilla](https://mozilla.org), [BleepingComputer](https://bleepingcomputer.com)). Zero buyer urgency.

**Conclusion on MV3 Migration:** Anyone with revenue or active users who cared about their Chrome extension migrated in 2024 or H1 2025. The 44,158 extensions deleted in Oct 2025 were 92.5% dead pre-2021 abandonware. **Never pitch MV2 → MV3 migration in late 2026.**

---

## 2. How Big (or Small) Is the Custom Chrome Extension Market in 2026?

### Market Volume: Micro-Niche vs. Macro-Market

| Metric | Chrome Extension Development | Website / Web Development |
|---|---|---|
| **Active Upwork Job Volume** | **~30 to ~100 open listings globally** at any given time (~700 Project Catalog items) | **Thousands of concurrent live listings** (tens of thousands monthly) |
| **Relative Buyer Pool** | **~1% of businesses** ever need a custom extension | **~100% of businesses** need a website |
| **Upwork Benchmark Hourly Rate** | **$25 – $41/hr** median (Offshore $15–$30; Mid $35–$70; Chromium/AI Expert $70–$130+) | Highly bifurcated ($15/hr commodity up to $150–$250+/hr boutique studios & productized retainers) |
| **Vibe Coding Impact (2025–2026)** | **Hollowed out the $300–$2,000 tier.** Non-technical founders generate simple popups/DOM scripts in Cursor, Claude Code, Bolt, or `PlugThis` in an afternoon. | Low-end brochure sites squeezed too, but businesses still pay $2k–$15k+ for design craft, brand trust, conversion copy, SEO/AEO, and turnkey ownership. |
| **Post-Launch Fragility** | **High.** Third-party sites (X, LinkedIn, Amazon, Salesforce) break your DOM scripts constantly; Google CWS reviews can suspend accounts overnight. | **Low.** You control the host codebase and domain. |

*Sources: [Upwork Chrome Extension Marketplace](https://www.upwork.com), [FreelancingStats](https://freelancingstats.com), [GigRadar](https://gigradar.io), [PlugThis](https://plugthis.ai).*

### What Buyers ACTUALLY Pay For in 2026

The simple utility extension market ($500–$1,500) is largely dead or offshored to $15–$25/hr devs. Real budgets in 2026 cluster into **four specific buyer categories**:

1. **B2B SaaS Companion Extensions ($6,000 – $15,000 mid-tier; $15,000 – $35,000+ advanced)**
   - SaaS companies extending their existing web app into Gmail, LinkedIn, HubSpot, Salesforce, or ChatGPT/Claude.
   - Requires shared auth (OAuth/JWT token handshakes across domain + MV3 service worker), backend API syncing, multi-tenant workspace state, Stripe billing, and often cross-browser builds (Chrome + Edge + Firefox/Safari).
   - *Reality check:* Most SaaS startups either build these in-house or hire full-stack agencies / vetted senior engineers with deep SaaS portfolios.
2. **AI-Powered Browser Copilots & Workflow Sidebars ($3,000 – $15,000+)**
   - Contextual LLM side panels (OpenAI/Claude/Gemini) that read page context, draft replies, summarize leads, or automate internal ops.
   - Buyers pay for proper backend proxying (Node/Cloudflare Workers/Supabase) so API keys aren't leaked, streaming UX, and token/credit billing.
3. **Sales Prospecting, CRM Overlays & E-Commerce Tools ($3,000 – $15,000)**
   - LinkedIn/Crunchbase enrichment, Amazon FBA / Walmart seller calculators, internal ops tools pushing scraped/parsed page data to HubSpot, Airtable, or Google Sheets.
   - *Hidden trap:* Fragile third-party DOMs + anti-bot countermeasures = guaranteed ongoing maintenance headaches.
4. **"Vibe-Code Rescue" & Chrome Web Store Rejection Fixes ($500 – $3,000)**
   - A real 2025–2026 sub-niche: non-technical founders build an extension with Cursor/Claude, then get hit with Google's automated rejection codes—e.g. **Blue Argon** (remotely hosted code violations), **Purple Potassium** (unused/overbroad permissions like `<all_urls>`), CORS/OAuth failures, or privacy disclosure mismatches ([Chrome Web Store Program Policies](https://developer.chrome.com), [Duskel](https://duskel.com), [ExtensionRadar](https://extensionradar.com)).
   - *Reality check:* Decent quick-turnaround freelance gigs, but low ticket size and high client stress ("Google banned my account, fix it ASAP!").

---

## 3. Who Actually Makes Money Building Chrome Extensions as a Service?

### First, a Major Reality Check on "Pure Chrome Extension Agencies"
When we investigated the supposed examples of pure-play Chrome extension agencies:
- **"BrowserJet" (`browserjet.com`)** is **not** a Chrome extension dev agency—it is a cloud/remote browser isolation SaaS product.
- **"ExtensionCraft"** does not exist as a notable Chrome extension agency—the name belongs to a Minecraft modpack on CurseForge.
- Even **Plasmo** (`plasmo.com`), the flagship "Next.js for browser extensions" startup/framework, saw its open-source release cadence stall after `v0.90.5` in May 2025, with developers migrating to Vite-based **WXT** ([ExtensionLaunch](https://extensionlaunch.com)).

**That absence is the single biggest market signal:** pure-play "Chrome Extension Only" agencies struggle to survive on standalone inbound demand.

### 5 Real Studios & Freelancers Actually Making Money Here (and How They Position It)

| Provider | Positioning | Pricing / Model | Standalone or Side Capability? |
|---|---|---|---|
| **Browser Developers** ([browserdevelopers.com](https://browserdevelopers.com)) | Deep browser engineering shop: custom Chromium/Firefox forks, Electron/Tauri desktop wrappers, enterprise rollouts, and complex MV3 cross-browser extensions. | Custom milestone quotes after paid technical scoping (no flat menu). | **Broad Browser Engineering** — doesn't rely on simple Chrome extensions alone; goes deep into custom browser builds & enterprise contracts. |
| **Curiosive** ([curiosive.com](https://curiosive.com)) | AI-native software studio (Ankara / US-registered) building web apps, AI workflows, and Chrome/Safari/Firefox extensions. | Monthly capacity retainers starting at **$2,000/month** (pitching ongoing maintenance because host DOMs change). | **Side capability inside an AI/software studio.** |
| **Compute** ([compute.scot](https://compute.scot)) | Scottish custom software development agency. Builds bespoke Chrome extensions, internal browser productivity tools, and SaaS workflow plugins. | Custom agency project quotes ($5k–$35k+ range typical for UK/EU agencies). | **One service vertical** inside a full custom software agency. |
| **Zawn Technologies** ([zawntechnologies.com](https://zawntechnologies.com)) & **Veld Systems** ([veldsystems.com](https://veldsystems.com)) | Full-stack web, cloud, and AI engineering agencies offering custom Chrome extensions & SaaS companions. | Tiered fixed sprints / T&M: **$5k–$15k** mid-tier, **$15k–$50k+** complex SaaS/AI ecosystems. | **Secondary service line** attached to full-stack/SaaS backend builds. |
| **Solo Specialists** — e.g. **Andrej Gajdos** ([andrejgajdos.com](https://andrejgajdos.com)), **Harjot Rana** ([harjotrana.com](https://harjotrana.com)), **Muhammad Shehzad** ([muhammad-shehzad.com](https://muhammad-shehzad.com)), & **Top-Rated Upwork Devs ($100k+ lifetime)** | Independent full-stack, SaaS, automation, and Chrome extension engineers (often using WXT/React/TypeScript + Node/Supabase). | **$300–$2,000** simple utilities; **$3k–$10k** API/AI extensions; **$50–$100+/hr** senior freelance/retainers. | **Bundled into Full-Stack / SaaS / Automation freelancing** — virtually zero high-earning solo devs rely exclusively on Chrome extensions. |

**Pattern across all 5:** Nobody at healthy revenue levels markets themselves solely as "a Chrome extension shop" (unless they also build custom Chromium forks for enterprises). Every profitable boutique studio and solo dev sells extensions **as part of a broader web/SaaS/software capability**—and mostly wins extension work via **cold outreach to SaaS startups** or upselling existing web/software clients, not passive inbound search.

---

## 4. Brutally Honest Verdict for Oddbranch

**Context:** Solo studio (`Oddbranch`) with **1 live Chrome extension (`TweetCleaner`)**, deciding whether Chrome extensions should be a main offer or strictly a secondary capability alongside **Websites** as the core simple product.

### Verdict: **NO — Do NOT make Chrome Extensions a main product/offer.** Keep Websites as the #1 offer, and demote Chrome Extensions to an understated secondary capability + engineering proof point.

### 4 Hard Reasons Why

1. **You'd be shrinking your addressable market by ~100x.**
   - Every local business, agency, consultant, creator, and startup understands why they need a better website—and buys one without needing to be educated.
   - Almost no small business wakes up looking to hire a Chrome extension agency. Trying to build top-of-funnel demand for custom extensions as a solo studio forces you into grueling B2B SaaS cold outreach against established full-stack shops.
2. **1 live extension (`TweetCleaner`) is strong engineering proof, NOT enough to anchor a specialist agency.**
   - Buyers spending $8k–$30k on a B2B SaaS companion extension expect a portfolio of 10–50+ extensions, complex OAuth/CRM integrations, and multi-browser compliance track records.
   - By contrast, for a **website buyer**, seeing that the founder built and shipped a real live Chrome extension (`TweetCleaner`) is a **massive credibility flex**—it immediately separates Oddbranch from no-code/template flippers ("this studio actually writes real software").
3. **Extension client work has terrible solo-founder economics.**
   - Simple extensions ($500–$2,000) are being eaten alive by vibe coding and $20/hr Upwork bidders.
   - Mid-tier scraping/overlay extensions ($3k–$8k) create a **permanent maintenance liability**: the moment X, LinkedIn, or Amazon changes a CSS selector, the client emails you furious that their extension broke.
   - Chrome Web Store review rejections are arbitrary and burn unbillable hours.
4. **Two equal flagship offers confuse buyers.**
   - "We build websites AND Chrome extensions" reads like an unfocused freelancer's resume, not a sharp studio.
   - "We build fast, high-converting websites — and because we're real software engineers, we can also build custom browser tools when your workflow needs one" reads like a confident, high-craft studio.

### Exact Recommended Positioning for Oddbranch
- **Hero & Main Offer:** 100% focused on **Websites** (simple, tangible, clear pricing/outcomes).
- **Portfolio / Proof:** Feature **`TweetCleaner`** in the Labs / Proof / Projects section as evidence of real engineering craft (TypeScript/React, shipping real products to real users).
- **Secondary Mention (FAQ / Capabilities / Footer — NOT a main pricing tier):** One clean line:
  > *"Need a custom Chrome extension or internal browser tool to pair with your site or SaaS? We build custom MV3 extensions on request."*
- **Zero mention of "MV2 → MV3 migration."** Kill that idea permanently.

---

## Key Sources

- Google Chrome for Developers — Manifest V2 Deprecation Timeline: https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline
- Exstats — *The MV2 Purge in Numbers: 44,158 Extensions, 92 Million Users, and What Edge Faces Next*: https://exstats.com
- 9to5Google — Chrome 138 / August 31, 2026 Manifest V2 Removal Coverage: https://9to5google.com
- Mozilla — Ongoing Manifest V2 Support Statement: https://mozilla.org / https://bleepingcomputer.com
- Microsoft Edge MV2 Enterprise Timeline (Jan–Apr 2027): https://windows.com / https://merill.net
- Chrome Web Store Rejection & Policy Compliance Context (Blue Argon / Purple Potassium): https://duskel.com / https://extensionradar.com
- Upwork Chrome Extension Rates & Market Volume Benchmarks: https://www.upwork.com / https://freelancingstats.com / https://gigradar.io
- Plasmo vs. WXT Ecosystem Maintenance Status (2025–2026): https://extensionlaunch.com
- Real Agencies & Solo Specialists Reviewed:
  - Browser Developers: https://browserdevelopers.com
  - Curiosive: https://curiosive.com
  - Compute: https://compute.scot
  - Zawn Technologies: https://zawntechnologies.com
  - Veld Systems: https://veldsystems.com
  - Andrej Gajdos: https://andrejgajdos.com
  - Harjot Rana: https://harjotrana.com
  - Muhammad Shehzad: https://muhammad-shehzad.com
