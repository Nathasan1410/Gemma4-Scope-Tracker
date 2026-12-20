export type Priority = "P0" | "P1" | "P2" | "CUT";

export type TaskStatus = "not_started" | "in_progress" | "done";

export type Task = {
  id: string; // must be stable; used as localStorage & Blob key
  title: string;
  note: string;
  briefMd?: string; // optional markdown shown in per-task accordion
  defaultStatus?: TaskStatus; // optional initial status for a fresh browser
  priority: Priority;
};

export type Section = {
  id: string; // must be stable; used for left-side selection
  title: string;
  focus: string;
  tasks: Task[];
};

// Oddbranch master roadmap across Website, Prototypes, TweetCleaner, Outreach, and Ops.
export const SECTIONS: Section[] = [
  {
    id: "oddbranch-web",
    title: "Oddbranch Website",
    focus: "oddbranch.xyz — conversion-first studio storefront, SEO/AEO & live async intake",
    tasks: [
      {
        id: "ob-web-brand-identity",
        title: "Lock 1-word Oddbranch brand & [ob.] icon pack",
        note: "Acid yellow (#f2ff37) + ink (#111111) vector logo pack; keep 'Oddbranch Studio' only in JSON-LD alternateName.",
        priority: "P0",
        defaultStatus: "done",
        briefMd: `### Done\n- Standardized on **Oddbranch** (1 word) across UI, titles, and handles to avoid colliding with the legacy Steam studio.\n- Generated crisp vector SVGs & 1024px PNGs for \`[ob.]\` and \`ob.\` in \`public/brand/\`.`,
      },
      {
        id: "ob-web-seo-aeo-core",
        title: "Technical SEO, AEO crawlers & GSC verification",
        note: "18-URL sitemap, robots.ts AI crawler access, llms.txt, IndexNow key, JSON-LD @graph, and sc-domain:oddbranch.xyz verified.",
        priority: "P0",
        defaultStatus: "done",
        briefMd: `### Done\n- DNS TXT verified in NamesLink & Google Search Console.\n- Sitemap submitted + top 4 URLs requested for indexing.\n- 12 SEO/AEO pages + free MV3 Permission Auditor live.`,
      },
      {
        id: "ob-web-v10-antislop",
        title: "Clean oddbranch.xyz production (light-only, real products & restored videos)",
        note: "Removed all sloppy /demos/* routes, restored travertine studio-hero.jpg, restored Playtime 60fps & Swara 1080p autoplay videos, synced TweetCleaner v2.6.1 live.",
        priority: "P0",
        defaultStatus: "done",
        briefMd: `### Shipped Live on oddbranch.xyz\n- Light-only mode + spacious 1580px 3-column bento live.\n- All in-repo \`/demos/*\` slop & mismatched thumbnails removed (0 dead links in sitemap).\n- Restored favorite travertine \`studio-hero.jpg\`, Playtime Tracker 60fps homepage loop (\`playtime-demo.mp4\`), and Swara 1080p overview loop (\`swara-overview-preview.mp4\`).\n- Verified live HTTP 200 across \`/\`, \`/projects\`, \`/sitemap.xml\`, and all video/poster assets.`,
      },
      {
        id: "ob-web-consumer-copy",
        title: "Consumer-first copywriting overhaul (zero dev jargon)",
        note: "Applied Grade 6–8 plain-English copy, Yogyakarta (GMT+7) sync, Entity Disambiguation, tight SERP meta, and permanent oddbranch-copywriting skill (pnpm build PASS).",
        priority: "P0",
        defaultStatus: "done",
        briefMd: `### Done (Phase 1–4 Complete)\n- Harvested 300 verified copywriting sources & saved reusable skill at \`.agents/skills/oddbranch-copywriting/SKILL.md\`.\n- Rewrote homepage, pricing, 8 FAQs, case studies, MV3 auditor CTA, OG images, \`llms.txt\`, and \`Organization.disambiguatingDescription\`.\n- Synced **Yogyakarta, Indonesia (GMT+7)** and **TweetCleaner v2.6.1 (14 languages, 100 free lifetime)** with 0 AI-slop, 0 dev jargon on \`/\`, and green \`pnpm build\`.`,
      },
      {
        id: "ob-web-api-brief-env",
        title: "Wire oddbranch.xyz/#contact to hello@oddbranch.xyz via Web3Forms",
        note: "NEXT_PUBLIC_WEB3FORMS_KEY + WEB3FORMS_ACCESS_KEY live on oddbranch.xyz, hello@oddbranch.xyz verified in Web3Forms, and live Chrome test landed cleanly in Zoho Inbox.",
        priority: "P0",
        defaultStatus: "done",
        briefMd: `### Verified Live End-to-End\n- \`NEXT_PUBLIC_WEB3FORMS_KEY\` + \`WEB3FORMS_ACCESS_KEY\` configured in Vercel Production.\n- \`ProjectBriefSection.tsx\` wired to Web3Forms official browser-side POST (with \`/api/brief\` fallback).\n- Verified \`hello@oddbranch.xyz\` in Web3Forms, switched form recipient, and confirmed live test submission (\`[Oddbranch brief] Founding sprint ($450 – $950)\`) delivered straight into Zoho Inbox (not Spam).`,
      },
      {
        id: "ob-web-bing-webmaster",
        title: "Import GSC into Bing Webmaster Tools",
        note: "Unlocks ChatGPT Search, Copilot indexing & IndexNow auto-ping (key file already live).",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "ob-web-offsite-aeo",
        title: "Off-site AEO & entity disambiguation (Google AI + ChatGPT)",
        note: "Claim Crunchbase Org, GitHub Org, Trustpilot, GoodFirms & StackShare with exact Yogyakarta bio, publish 4 non-paywalled AEO articles + 2 short YouTube demos.",
        priority: "P1",
        defaultStatus: "not_started",
        briefMd: `### Why P1\n- \`oddbranch.xyz\` already ranks **#4 organically** for \`oddbranch\`, but Google AI Overview currently conflates it with unrelated Dhaka/Steam/decor brands.\n### 4-Week Sequence\n- **Week 1:** Claim Crunchbase Org, GitHub Org, Trustpilot, GoodFirms.co & StackShare via \`hello@oddbranch.xyz\` → add all 5 URLs to \`Organization.sameAs\`.\n- **Week 2–3:** Publish 4 non-paywalled articles (Dev.to, Hashnode, Medium non-paywalled, Substack) + optional GitHub MV3 checklist repo (20 topics).\n- **Week 3–4:** Record 2 YouTube walkthroughs (<2 min) with \`.srt\` captions + \`VideoObject\` schema.\n- **Every 28 days:** Track GSC AI clicks, Bing AI Performance Grounding Queries CSV, GA4 \`AI Search\`, and 10 incognito AI probes.`,
      },
      {
        id: "ob-web-portfolio-stories-media",
        title: "Add personal project stories, demo videos & Charity-Tree decision",
        note: "Add founder stories + crisp walkthrough videos for TweetCleaner, Swara & Playtime Tracker, and decide whether to revive or archive C:\\Dev\\Charity-Tree.",
        priority: "P2",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "tier1-prototypes",
    title: "Tier-1 Demo Prototypes",
    focus: "Standalone Cloudflare Pages (*.pages.dev) demos built 1-at-a-time via full-page REA dissection + real Unsplash/Pixabay media",
    tasks: [
      {
        id: "proto-tier1-research",
        title: "71-site LA/NYC/London benchmark + 10-site full-page Dental REA teardown",
        note: "Completed 71-site playbook plus full 0%–100% visual/motion dissection of Wally, dntlbar, Rüh, Apa, Maison BE, Les Belles, Bespoke Smile, Chelsea & E11even.",
        priority: "P0",
        defaultStatus: "done",
        briefMd: `### Key Outputs\n- Master playbook with 71 verified live benchmark sites + full-page (0%→100%) contact sheets & motion/video telemetry across top NYC/LA/London dental clinics.\n- Core rule: **Never host demos inside oddbranch.xyz/demos/*. Build standalone repos on Cloudflare Pages (*.pages.dev) using 100% real commercial photography/video.**`,
      },
      {
        id: "proto-harbour-dental",
        title: "Prototype #1: Marlow Dental (marlow-dental.pages.dev)",
        note: "v3.2 LIVE on classic Cloudflare Pages: 100% consistent Marlow typography & palette, 3-up paginated Google Reviews right after Clinicians, Written Fees + FAQ, then adblocker-proof Leaflet CartoDB Voyager interactive NYC Map (SoHo/West Village flyTo) + Access & Hours right below FAQ.",
        priority: "P0",
        defaultStatus: "done",
        briefMd: `### Status — Marlow Dental v3.2 (Consistent Typography + Interactive Leaflet Map) Live\n- **Live URL:** \`https://marlow-dental.pages.dev\` (standalone Vite + React + Tailwind v4 repo at \`C:\\Dev\\marlow-dental\`).\n- **Shipped in v3.2:** Unified Google Reviews & Studio Map sections to Marlow's exact bold + italic-serif typography & \`#FAF8F4\`/\`white\` tokens, switched Google Reviews to clean 3-up paginated cards (zero half-cut overflow), moved Interactive Map + Parking/Subway/Accessibility/Opening Times **directly below FAQ & above Closing Invitation** (matching Sixth Ave / Maison BE conversion rhythm), and replaced adblocker-blocked Google Maps iframe with a real interactive **Leaflet + CartoDB Voyager** NYC street map with terracotta pin & smooth \`flyTo\` between SoHo & West Village.`,
      },
      {
        id: "proto-apexwerk-auto",
        title: "Prototype #2: APEXWERK Auto (standalone apexwerk-auto.pages.dev)",
        note: "Build after Marlow Dental v2 via full-page REA dissection + real automotive photography/HD video on standalone Cloudflare Pages (zero fake SVG cars).",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Must-Have Conversion Modules\n- Dark-carbon & brushed-titanium atelier aesthetic with real automotive photography.\n- Dual-Mode Configurator: **Mechanical/EV Service** vs **PPF & Ceramic Studio** with Reg-Plate presets, 30–45% main-dealer savings anchor & 0% split-pay toggle.\n- Interactive 3-tab **Digital Video Inspection (DVI)** phone preview (*Approve via text before we turn a wrench*).`,
      },
      {
        id: "proto-atlas-rebuild",
        title: "Prototype #3: Atlas Advisory (standalone atlas-advisory.pages.dev)",
        note: "Standalone B2B consultancy speed-rebuild site with Before (5.4s WP) vs After (0.6s static) toggle & 60s Scope Estimator.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "proto-kinetica-physio",
        title: "Prototype #4: Kinetica Clinical (standalone kinetica-physio.pages.dev)",
        note: "Standalone sports rehab & physio demo (Myodetox + Pure Sports Med + Six Physio) with 30s Injury Matcher & Insurer Pre-Auth Helper.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "proto-expansion-medspa-trades",
        title: "On-demand prototypes: Veloura Skin (MedSpa) & Apex Trades",
        note: "Spin up from saved LA/NYC/London blueprints only when pitching a warm MedSpa or HVAC/Trades lead.",
        priority: "P2",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "tweetcleaner",
    title: "TweetCleaner",
    focus: "Live Chrome Web Store product (v2.6.0 live, v2.6.1 ready, 14 languages) — 100 free lifetime + $19.99 Early Bird LTD",
    tasks: [
      {
        id: "tc-core-v253",
        title: "v2.5.3 MV3 core & ghost retweet fix shipped",
        note: "Zero-OAuth client-side Chrome extension (ID nbebnblbhhdakhejjebnkoeglpjgipbd); superseded by v2.6.0 live & v2.6.1 ready build.",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "tc-cws-url-draft",
        title: "Update Chrome Web Store Official URL & 14-locale listing (v2.6.0 live)",
        note: "v2.6.0 live on CWS with Homepage/Support/Privacy/Official URLs (tweetcleaner.oddbranch.xyz), canonical AEO copy, 440×280 promo tile & 14 locales.",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "tc-v261-github-aeo-foundation",
        title: "Ship v2.6.1 verified build (100 lifetime) & GitHub DR-96 Docs Hub",
        note: "v2.6.1 ZIP verified (100 free deletions lifetime, in-app 14-lang switcher, Settings B2B CTA), first $19.99 Taiwan sale + Gumroad PPP/PayPal/Stripe live, and docs-only GitHub Hub live.",
        priority: "P0",
        defaultStatus: "done",
        briefMd: `### Shipped & Verified\n- **Extension v2.6.1 ZIP:** \`C:\\Dev\\trt-dev\\dist\\TweetRemovalTool-v2.6.1-cws.zip\` (223.6 KB, 3-way SHA-256 parity, 10/10 QA passed, \`100\` lifetime free deletions, Settings B2B link to \`oddbranch.xyz/founding-slot\`).\n- **Revenue & Checkout:** First \`$19.99\` Early Bird sale verified; Gumroad PPP, Local Currency, PayPal Connect, Stripe KYC, \`/activate\` link & attribution question live.\n- **GitHub DR-96 Hub:** \`https://github.com/Nathasan1410/tweetcleaner-by-oddbranch\` (28 docs/research/guide files, 20/20 topics, zero extension source code).`,
      },
      {
        id: "tc-clean-store-assets",
        title: "Wire v2.6.1 clean UI captures across Landing, Gumroad & CWS",
        note: "All v2.6.1 captures are generated on disk (7 landing WebPs, 6 Gumroad PNGs, 6 GitHub PNGs); still need Dev Agent landing deploy + Gumroad & CWS uploads.",
        priority: "P0",
        defaultStatus: "in_progress",
        briefMd: `### Already Generated (Zero Re-Capture Needed)\n- **Landing WebPs (7× 1280×800):** \`C:\\Dev\\TweetRemovalTool\\outputs\\marketing-research\\landing-screenshots-v260\\\`\n- **Gumroad Covers (5× 1280×720 + 800×800 thumb) + 7-lang copy:** \`C:\\Dev\\TweetRemovalTool\\outputs\\marketing-research\\gumroad-assets-v260\\\`\n### Remaining Manual Handoffs\n- Send \`DEV_AGENT_SCREENSHOT_AND_AEO_HANDOFF.md\` (Sec. 4) to Dev Agent to swap landing screenshots + sync 16 remaining \`landing/src\` files from \`500/mo\` → \`100\` lifetime before 30-day freeze.\n- Upload the 6 ready PNGs + multilingual delivery copy to Gumroad product \`zucumx\`.`,
      },
      {
        id: "tc-manifest-title-submit",
        title: "Submit v2.6.1 ZIP to Chrome Web Store & Microsoft Edge Add-ons",
        note: "Smoke-test v2.6.1 in Helium, upload v2.6.1 ZIP + 5 screenshots + synced 100-lifetime copy to CWS & Edge Add-ons, then start 30-day code freeze.",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Steps\n1. Reload unpacked QA in Helium to verify Settings B2B CTA + \`100\` lifetime counter.\n2. Upload \`C:\\Dev\\trt-dev\\dist\\TweetRemovalTool-v2.6.1-cws.zip\` + 5 \`1280×800\` screenshots to CWS Console and sync \`100 free deletions (lifetime)\` across the 14-locale descriptions.\n3. Submit the exact same ZIP to **Microsoft Edge Add-ons** using \`EDGE_ADDONS_AND_DIRECTORY_SUBMISSION_PACK.md\`.`,
      },
      {
        id: "tc-video-demo-youtube-7lang",
        title: "Record <60s demo video & publish YouTube with 7 .srt subtitles",
        note: "Own natural voice (no AI voice) + 8x–12x speed-ramp on Load All (~3,200) for CWS, Gumroad, landing page & YouTube AI Overview citations.",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Production Kit Ready\n- Full script, OBS QuickSync H.264 settings & 7 localized YouTube titles/descriptions/\`.srt\` templates (\`en, zh-TW, ja, ko, de, fr, ar\`) live in \`VIDEO_PRODUCTION_AND_7LANG_SUBTITLE_KIT.md\`.`,
      },
      {
        id: "tc-manual-prospect-outreach",
        title: "Execute manual X/Reddit outreach from 99 qualified prospects",
        note: "PROSPECTS.csv (99 qualified S/A/B) & PRIORITY_OUTREACH.md (55 top replies synced to 100 lifetime) are ready on disk — 0/99 contacted so far.",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Daily Loop\n- Send 5–10 natural English replies/day from \`PRIORITY_OUTREACH.md\` (always disclose founder, never spam templates).\n- Log replies & conversions in \`PROSPECTS.csv\`.`,
      },
      {
        id: "tc-gumroad-bank-jago",
        title: "Verify Gumroad payouts → Bank Jago direct IDR",
        note: "First $19.99 sale ($16.61 net) + Stripe KYC + PayPal Connect verified; confirm payout schedule routes cleanly to Bank Jago IDR.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "tc-seo-compare-push",
        title: "Execute TweetCleaner AEO/SEO wave (Directories, Localized Articles & Blog Pitches)",
        note: "Submit SaaSHub/SourceForge/G2-Capterra, publish localized articles (Vocus TW, Note JP, Velog KR), pitch AI-cited blogs & finish GSC /ar + 10 AEO baseline probes.",
        priority: "P1",
        defaultStatus: "not_started",
        briefMd: `### Ready Kits (Zero Coding, No Overlap With Oddbranch Studio AEO)\n- **Software Directories:** \`SaaSHub\`, \`SourceForge\`, \`G2/Capterra\` (\`EDGE_ADDONS_AND_DIRECTORY_SUBMISSION_PACK.md\`; Crunchbase & Trustpilot tracked under Oddbranch AEO).\n- **Localized Owned Articles:** \`Vocus.cc\` (TW), \`Note.com\` (JP), \`Velog.io\` (KR) & EN guides in \`outputs/marketing-research/owned-articles/01\`–\`09\`.\n- **AI-Cited Blog Pitches:** \`free.com.tw\`, \`curiousblogger.com\`, \`samsteiner.net\`, \`sananeblog.com\` (\`EDITORIAL_AND_DIRECTORY_OUTREACH_KIT.md\`; \`addonschrome.com\` dropped).\n- **Indexing & Baseline:** Request Indexing for \`/ar\` in GSC & complete 10 probes in \`AEO_BASELINE_TRACKING.csv\`.`,
      },
      {
        id: "tc-next-mor-check",
        title: "Set up Polar.sh / Dodo / Creem for future extensions",
        note: "Lemon Squeezy closed new signups (full shutdown Mar 31, 2027); prep a modern Merchant of Record before product #2.",
        priority: "P2",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "outreach-revenue",
    title: "Outreach & First $1,000",
    focus: "Geo-arbitrage client acquisition (AU, NZ, SG, EU/UK) via Async Loom + MV3 rescues",
    tasks: [
      {
        id: "rev-prospects-633",
        title: "Build 633 verified global B2B prospect database",
        note: "8 geo-segmented CSVs covering Regional AU (104), NZ (106), SG (104), Cyprus/Malta (106), Nordics (106), IE/UK (52), Chrome MV3 (55).",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "rev-async-playbook",
        title: "Async-First sales flow & 15-min call cheat sheet",
        note: "60s project brief → written scope + 2-min pre-recorded Loom video; optional 4-question call script when requested.",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "rev-outreach-proposal-pack",
        title: "Finalize outreach scripts + 1-page fixed-scope proposal",
        note: "LinkedIn 1:1 & email scripts, 50/50 payment terms, 2 consolidated revision rounds, Pause Clause, and 0% EU VAT reverse-charge note.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "rev-first-20-looms",
        title: "Send first 20 personalized Loom / demo outreaches",
        note: "Target top 10 Regional AU/NZ/SG Dentists + 10 Independent Euro/PPF Workshops or Boutique Agencies using live prototypes.",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Execution Formula\n- Record a **90–120 second Loom** showing their slow/outdated site side-by-side with **Marlow Dental (marlow-dental.pages.dev)** or **APEXWERK Auto**.\n- Keep it zero-pressure: *"Built a quick concept showing what a 60-second booking & quote flow would look like for your clinic/shop — happy to send a fixed quote if useful."*`,
      },
      {
        id: "rev-mv3-rescue-offer",
        title: "Pitch $450 Chrome Web Store Rejection Rescues",
        note: "Use /tools/chrome-manifest-v3-permission-auditor as free lead magnet for SaaS founders stuck in CWS review.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "rev-close-first-1k",
        title: "Close Founding Client #1 ($950–$1,500 net ≈ Rp 18M+)",
        note: "Funds PC Tahap 1 + Tahap 2 (32GB RAM) and 6 months of lean AI tooling from a single foreign-currency project.",
        priority: "P0",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "ops-finance-hardware",
    title: "Ops, Finance & Hardware",
    focus: "Zoho Mail, social handles, international payouts, Indonesia tax (NPPN) & PC build",
    tasks: [
      {
        id: "ops-social-handles",
        title: "Claim LinkedIn, GitHub, YouTube, IG & Threads handles",
        note: "All 5 live brand profiles + TweetCleaner GitHub Docs Hub linked inside Organization.sameAs on oddbranch.xyz.",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "ops-cloudflare-media-stack",
        title: "Configure Commercial Media CLI (Unsplash/Pixabay) & Cloudflare plugin",
        note: "media-fetch.mjs verified live (Unsplash, Pixabay photo/HD video, Openverse), Wrangler logged in, and official Antigravity Cloudflare plugin installed.",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "ops-zoho-dns-finish",
        title: "Complete Zoho Mail DNS (MX/SPF/DKIM), 1-inbox aliases & Zoho MCP",
        note: "All 5 DNS records verified live, single-inbox aliases active (hello@, nathanael@, support@ → Oddbranch / Nathanael Santoso / Oddbranch Support), and Zoho Mail MCP (165 tools) live.",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "ops-wise-grey-payouts",
        title: "Set up Grey.co (USD/EUR/GBP) + Payoneer (AUD) for international invoices",
        note: "Wise Business Indonesia is send-only & Stripe ID is invite-only; receive via Grey.co + Payoneer → Bank Jago IDR (PayPal ~7–8% drag last resort; Upwork Direct Contracts escrow optional).",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "ops-x-handle-ig-link",
        title: "Claim X @oddbranchxyz & add website link on IG mobile",
        note: "Use hello@oddbranch.xyz for X brand account (separate from personal @NthnaelSan) and add oddbranch.xyz in IG mobile bio.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "ops-coretax-nppn-2027",
        title: "File AS.04-01 NPPN KLU 62010 in Coretax (Jan–Mar 2027)",
        note: "PP 20/2026 Pasal 57(2)(b) bars IT freelancers from 0.5% UMKM final tax; WP OP + NPPN 50% norm = Rp 0 tax up to Rp 108M/yr gross.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "ops-pc-build-stages",
        title: "PC Upgrade: Tahap 1 (i5-14400) → Tahap 2 (32GB) → Tahap 3 (RTX)",
        note: "Funded from first $1,000+ client revenue (~Rp 10M Tahap 1 + Rp 2.15M Tahap 2 + GPU for Marvel Rivals 144 FPS).",
        priority: "P2",
        defaultStatus: "not_started",
      },
    ],
  },
];
