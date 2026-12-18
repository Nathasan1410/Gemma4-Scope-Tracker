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
        title: "v10 Anti-Slop visual & demo alignment pass",
        note: "Fix clipped Hero crop, hide StudioHeader on /demos/*, replace fake SVGs with real Playwright captures, clean /projects imagery & navbar scroll-spy.",
        priority: "P0",
        defaultStatus: "in_progress",
        briefMd: `### Acceptance Gate\n- **Zero** clipped text in Hero right pane at 1440px & 390px.\n- **Zero** double/triple navbars on \`/demos/*\` (floating bottom-left back pill only).\n- Every thumbnail on \`/\` and \`/projects\` is a real Playwright capture of the live route.\n- Remove shotgun-bird TweetCleaner image, anime Playtime dashboard, and dark Swara subtitle frame.`,
      },
      {
        id: "ob-web-consumer-copy",
        title: "Consumer-first copywriting overhaul (zero dev jargon)",
        note: "Rewrite homepage & service copy for non-technical business owners (Grade 6–8 readability, Async-First CTA).",
        priority: "P0",
        defaultStatus: "in_progress",
        briefMd: `### Standard\n- Pass the 5-Second Stranger Test for clinic owners, workshop owners, and agency founders.\n- Ban untranslated dev slang on \`/\` (\`Chrome MV3\`, \`full-stack tooling\`, \`shipped\`, \`staging link\`).\n- Lead with Async-First flow: **60-second brief → fixed quote + 2-min walkthrough video in 24h**.`,
      },
      {
        id: "ob-web-api-brief-env",
        title: "Wire /api/brief to hello@oddbranch.xyz inbox",
        note: "Add WEB3FORMS_ACCESS_KEY (or RESEND_API_KEY) in Vercel env vars and verify live inbox delivery.",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Steps\n1. Open \`https://web3forms.com/#start\` and generate a free Access Key for \`hello@oddbranch.xyz\`.\n2. Add \`WEB3FORMS_ACCESS_KEY\` in Vercel Project Settings → Environment Variables.\n3. Redeploy and submit a real test brief from \`https://oddbranch.xyz/#contact\`.`,
      },
      {
        id: "ob-web-bing-webmaster",
        title: "Import GSC into Bing Webmaster Tools",
        note: "Unlocks ChatGPT Search, Copilot indexing & IndexNow auto-ping (key file already live).",
        priority: "P1",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "tier1-prototypes",
    title: "Tier-1 Demo Prototypes",
    focus: "LA / NYC / London-grade sellable industry demos for Dentist, Bengkel & Clinics",
    tasks: [
      {
        id: "proto-tier1-research",
        title: "71-site LA / NYC / London benchmark teardown",
        note: "Completed 8 parallel tracks across Dental (16), Auto/Bengkel (16), MedSpa (9), Physio (10), Trades (10), and Luxury Vet (10).",
        priority: "P0",
        defaultStatus: "done",
        briefMd: `### Key Outputs\n- Master playbook with 71 verified live benchmark sites, URL/Schema SEO matrix, and repeatable prototype blueprints.\n- Core takeaway: **Hospitality UX + 2-Speed Booking + 0% Finance/Pricing Clarity + Front-Page Proof of Honesty**.`,
      },
      {
        id: "proto-harbour-dental",
        title: "Prototype #1: Harbour Dental (/demos/harbour-dental)",
        note: "Hospitality-first private dental site (Tend + Rüh Dental + Bespoke Smile standard) with 15s Smile & 0% Finance Estimator + Dual Booking.",
        priority: "P0",
        defaultStatus: "in_progress",
        briefMd: `### Must-Have Conversion Modules\n- 15-second Smile Goal & 0% APR Finance slider (Veneers / Invisalign / Implants / Airflow Hygiene).\n- Dual booking drawer: **Live In-Clinic 3D Scan Slot** OR **Free Virtual Smile Check**.\n- Transparent Standard vs. Member fee table + named clinician credentials + \`Dentist\` JSON-LD.`,
      },
      {
        id: "proto-apexwerk-auto",
        title: "Prototype #2: APEXWERK Auto (/demos/apexwerk-auto)",
        note: "Flagship Euro/EV & PPF Bengkel demo (HOUSE Automotive + Bay Diagnostic + Volks Autos + Topaz) with Reg-Plate Quote & DVI mobile preview.",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Must-Have Conversion Modules\n- Dark-carbon & brushed-titanium atelier aesthetic.\n- Dual-Mode Configurator: **Mechanical/EV Service** vs **PPF & Ceramic Studio** with Reg-Plate presets, 30–45% main-dealer savings anchor & 0% split-pay toggle.\n- Interactive 3-tab **Digital Video Inspection (DVI)** phone preview (*Approve via text before we turn a wrench*).`,
      },
      {
        id: "proto-atlas-rebuild",
        title: "Prototype #3: Atlas Advisory (/demos/atlas-studio-rebuild)",
        note: "Full-page B2B consultancy site with Before (5.4s WP) vs After (0.6s static) interactive toggle & 60s Scope Estimator.",
        priority: "P1",
        defaultStatus: "in_progress",
      },
      {
        id: "proto-kinetica-physio",
        title: "Prototype #4: Kinetica Clinical (/demos/kinetica-physio)",
        note: "Sports rehab & physio demo (Myodetox + Pure Sports Med + Six Physio) with 30s Injury Matcher & Insurer Pre-Auth Helper.",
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
    focus: "Live Chrome Web Store product (v2.5.3) — privacy-first X cleanup + $19.99 Gumroad LTD",
    tasks: [
      {
        id: "tc-core-v253",
        title: "v2.5.3 MV3 core & ghost retweet fix shipped",
        note: "Zero-OAuth client-side Chrome extension (ID nbebnblbhhdakhejjebnkoeglpjgipbd), 500/mo free tier + $19.99 Gumroad Pro LTD.",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "tc-cws-url-draft",
        title: "Update Chrome Web Store Official URL draft",
        note: "Set Official URL to https://tweetcleaner.oddbranch.xyz/ in CWS developer dashboard (saved as draft).",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "tc-clean-store-assets",
        title: "Replace shotgun-bird visuals with clean UI captures",
        note: "Swap out old shotgun-Twitter-bird promo art across CWS listing, tweetcleaner.oddbranch.xyz, and oddbranch.xyz/projects.",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Why P0\n- The shotgun-bird graphic weakens B2B studio trust when prospective web/extension clients inspect TweetCleaner as proof of craft.\n- Capture crisp, real browser UI screenshots showing local-session scanning & ghost retweet cleanup.`,
      },
      {
        id: "tc-manifest-title-submit",
        title: "Update manifest.json title & publish CWS update",
        note: "Rename extension in manifest.json to 'TweetCleaner by Oddbranch — Bulk Delete X Posts & Ghost Retweets' and submit zip.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "tc-gumroad-bank-jago",
        title: "Verify Gumroad payouts → Bank Jago direct IDR",
        note: "Avoid PayPal double-FX bleed (~7.4–8.4%) by routing TweetCleaner payouts cleanly to Bank Jago.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "tc-seo-compare-push",
        title: "Promote comparison & teardown pages for organic installs",
        note: "Share /compare/tweetdelete-alternative, /tweetcleaner/ghost-retweets, and /tweetcleaner/security on X, Reddit & IndieHackers.",
        priority: "P1",
        defaultStatus: "not_started",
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
        briefMd: `### Execution Formula\n- Record a **90–120 second Loom** showing their slow/outdated site side-by-side with **Harbour Dental** or **APEXWERK Auto**.\n- Keep it zero-pressure: *"Built a quick concept showing what a 60-second booking & quote flow would look like for your clinic/shop — happy to send a fixed quote if useful."*`,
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
        note: "All 5 live brand profiles claimed and linked inside Organization.sameAs on oddbranch.xyz.",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "ops-zoho-dns-finish",
        title: "Complete Zoho Mail DNS (MX/SPF/DKIM/DMARC) & name",
        note: "Rename hello@oddbranch.xyz display name from 'Oddbranch Studio' to 'Oddbranch' and verify all DNS records in NamesLink.",
        priority: "P0",
        defaultStatus: "in_progress",
      },
      {
        id: "ops-wise-grey-payouts",
        title: "Set up Wise / Grey.co for low-fee international invoices",
        note: "Receive USD/EUR/GBP/AUD/SGD directly to Bank Jago IDR; avoid PayPal 7.4–8.4% fees & 21-day holds.",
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
