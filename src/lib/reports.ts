export type Report = {
  id: string;
  title: string;
  md: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
};

export function mergeReports(primary: Report[], fallback: Report[]): Report[] {
  const byId = new Map<string, Report>();
  for (const r of fallback) byId.set(r.id, r);
  for (const r of primary) byId.set(r.id, r);
  return [...byId.values()].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export const SEED_REPORTS: Report[] = [
  {
    id: "report-2026-12-19-master-dev-ops-log",
    title: "Master Session Report — Oddbranch Rebuild, Post-Mortem, Marlow Dental, Cloudflare, Zoho & Web3Forms",
    createdAt: "2026-12-19T03:56:00+07:00",
    updatedAt: "2026-12-19T03:56:00+07:00",
    md: `# Master Session Report (Dec 17–19, 2026)

Complete chronological log of everything built, broken, fixed, researched, configured, and deployed across **Oddbranch** (\`oddbranch.xyz\`), **Marlow Dental** (\`marlow-dental.pages.dev\`), **Cloudflare**, **Zoho Mail + Zoho MCP**, **Web3Forms**, and the **Oddbranch Board**.

---

## 1. Oddbranch Website Foundations (Light-Only, Layout, Stack & Identity)

- **Removed Dark Mode & Theme Switch:** Pivoted \`oddbranch.xyz\` to a focused **light-only** aesthetic (removed \`ThemeContext\`, \`InkSwitch\`, \`StudioPlayground\`, and all \`dark:\` overrides).
- **Wider Editorial Layout:** Expanded container rail to \`1580px\` and widened the 3-column bento center showcase so real work has breathing room (inspired by \`michaelpumo.com\`).
- **Cleaned Tech Stack & Portfolio Honesty:**
  - Hid unfinished Playtime Tracker UI library (\`/components\`) and removed fake placeholder projects + unused Stripe/Shopify icons.
  - Added real brand logos (\`Next.js\`, \`TypeScript\`, \`Tailwind CSS\`, \`Git\`, \`GitHub\`, plus AI dev stack).
  - Kept 3 real products front-and-center: **TweetCleaner by Oddbranch**, **Swara**, and **Playtime Tracker**.
- **Brand, AEO & Writing Agent Sync:**
  - Locked 1-word brand **Oddbranch**, \`[ob.]\` vector icon pack, email \`hello@oddbranch.xyz\`, and location \`Yogyakarta, Indonesia (GMT+7)\`.
  - Synced TweetCleaner facts across \`layout.tsx\`, \`studio.ts\`, \`seo-pages.ts\`, and \`llms.txt\` (**v2.6.1**, **14 languages**, **100 free deletions lifetime**, \`$19.99\` Early Bird, GitHub Docs Hub \`tweetcleaner-by-oddbranch\`).
  - Wired all live social profiles into \`Organization.sameAs\` (LinkedIn, GitHub, YouTube, Instagram, Threads, GitHub Docs Hub).

---

## 2. Honest Post-Mortem: The v10 / v11 Swarm Failure ("Dari Gw Marah-Marah")

What broke during the v10/v11 multi-agent swarm — documented honestly so we never repeat it:

1. **In-Repo \`/demos/*\` Slop:** Building Harbour Dental, APEXWERK Auto, Atlas Advisory, and Kinetica inside \`oddbranch.xyz/demos/*\` simultaneously produced sterile gray widgets, fake hand-drawn SVG illustrations (including a cartoon car on APEXWERK), zero real photography, and heavy walls of text violating Steve Krug's *Don't Make Me Think*.
2. **Three Regressions on \`oddbranch.xyz\`:**
   - Replaced Nathanael's favorite travertine \`studio-hero.jpg\` with a clipped demo screenshot.
   - Replaced Playtime Tracker's 60fps animated homepage video (\`playtime-demo.mp4\`) with the unfinished \`/components\` library.
   - Stripped Swara's 1080p overview video (\`swara-overview-preview.mp4\`) from work cards.
3. **Infra / Model Friction:** Claude models hit \`429 RESOURCE_EXHAUSTED\` mid-swarm, and running heavy local \`pnpm build\` / \`next build\` strained the laptop.

### New Permanent Engineering SOP Adopted
- **Zero local heavy Next.js builds** on this laptop — always build & verify Next.js projects in Vercel Cloud (\`npx vercel --prod --yes\` or \`git push\`).
- **Zero demos inside \`oddbranch.xyz/demos/*\`** — every industry prototype lives in its own standalone repo and deploys independently to classic **Cloudflare Pages (\`*.pages.dev\`)**.
- **1 prototype at a time:** Full-page (\`0% → 100%\`) REA/CDP dissection of 10+ Tier-1 sites first, 100% visually-inspected commercial photography/HD video, strict Steve Krug copy discipline.

---

## 3. Surgical Cleanup & Live Restoration of \`oddbranch.xyz\`

- Deleted \`src/app/demos\`, \`src/components/demos\`, all \`demo-*.png\` thumbnails, and stale internal links in \`seo-pages.ts\`, \`founding-slot/page.tsx\`, and \`sitemap.ts\` (\`0\` dead links; \`/demos/harbour-dental\` returns \`404\`).
- Restored original travertine **\`studio-hero.jpg\`** full-bleed in \`KineticHero.tsx\`.
- Restored **Playtime Tracker** 60fps homepage loop (\`playtime-demo.mp4\` + extracted \`playtime-poster.jpg\`) and **Swara** 1080p overview loop (\`swara-overview-preview.mp4\`) via lazy-hydrating \`SeamlessLoopMedia\`.
- Deployed cleanly to Vercel Cloud and verified live \`HTTP 200\` on \`/\`, \`/projects\`, \`/sitemap.xml\`, and all media assets.

---

## 4. Commercial Media Pipeline & Cloudflare Platform Setup

- **Commercial Media Fetch CLI (\`C:\\Users\\Lenovo\\.gemini\\tools\\media-fetch.mjs\`):**
  - Built zero-dependency Node CLI querying **Unsplash** (editorial photos), **Pixabay** (photos + HD ambient video loops), and **Openverse** (CC0/PDM).
  - Stored API keys safely outside Git in Windows User Environment Variables and \`C:\\Users\\Lenovo\\.env.media\`.
  - Installed global skill \`commercial-media-fetch\` enforcing visual inspection of every downloaded image before use.
- **Cloudflare Wrangler + Official Antigravity Plugin & MCP:**
  - Verified Wrangler OAuth login with full \`pages:write\` and \`workers:write\` scopes.
  - Executed official Cloudflare agent setup (\`developers.cloudflare.com/agent-setup/prompt.md\`): installed \`cloudflare@antigravity-plugins-partners\` (**24 Cloudflare skills**, **2 rules**, **1 MCP server**).
  - Completed OAuth Sign-In and verified \`cloudflare_cloudflare\` MCP live via \`whoami\`.

---

## 5. Standalone Dentist Prototype: Marlow Dental + 10-Site Full-Page Tier-1 Dissection

- **Standalone Repo (\`C:\\Dev\\marlow-dental\`):** Lightweight Vite + React 19 + TypeScript + Tailwind CSS v4 + Lenis smooth scroll + Framer Motion (zero Next.js bloat).
- **Real Photography Curation:** Downloaded & manually inspected editorial Unsplash candidates, rejecting mismatched stock shots and keeping **11 color-coherent editorial photos** (hero smile, minimalist studio interiors, 3 clinician portraits).
- **Steve Krug UX Build (v1):** Full-bleed hero (\`< 28\` words above the fold, \`880\` total page words), sticky warm-blush 3-step band, interactive 4-tab treatment showcase, deep-forest hospitality band, transparent \`$249/yr\` Care Plan + pay-as-you-go fees + Check/Dash table, and a working **3-step 60-second slide-over Booking Drawer**. Verified \`0\` console errors, \`0\` broken images, \`0\` horizontal overflow at \`1440px\` desktop and \`390px\` mobile.
- **Clean 3-Segment Cloudflare Pages URL:** Migrated off double-subdomain \`.workers.dev\` to classic Cloudflare Pages: **\`https://marlow-dental.pages.dev\`** (verified live \`HTTP 200\`).
- **Full-Page (0% → 100%) Dissection of 10 Tier-1 Dental Clinics:**
  - Captured stitched full-page vertical contact sheets (\`0%\`, \`22%\`, \`45%\`, \`68%\`, \`90%\`) + DOM/motion/video telemetry across **Wally** (NYC — REA MCP + 8 videos + GSAP/Webflow), **Sixth Ave Dental / dntlbar** (NYC), **Rüh Dental** (London), **Apa Aesthetic** (NYC/LA — 616 words, 27 before/afters), **Maison BE** (NYC), **Les Belles** (NYC), **Bespoke Smile** (London), **Chelsea Dental** (London — Lenis + clinical macro), **E11even Dental** (London), and **Smile Lounge** (LA).
  - Synthesized exact **Marlow v2 Upgrade Blueprint:** interactive Before/After drag slider, Pixabay HD ambient video loops, real hands-on clinical macro shots, Rüh-style Smile Stories showcase, numbered interactive services + giant forest pull-quote, dual In-Clinic vs Video Consult CTA, and Wally-style monumental full-width footer wordmark.

---

## 6. Zoho Mail DNS, 1-Inbox Architecture, Zoho MCP & Web3Forms Live Lead Capture

- **Zoho Mail DNS (5/5 Verified Globally):**
  - Guided setup of all 5 DNS records in NamesLink: \`3× MX\` (\`mx.zoho.com\`, \`mx2.zoho.com\`, \`mx3.zoho.com\`), \`SPF\` (\`TXT\`), and \`DKIM\` (\`zmail._domainkey\` \`TXT\`). Verified live via DNS lookup.
- **1-Inbox Clean Architecture (Free Forever Tier):**
  - Consolidated 4 separate users into 1 unified mailbox (\`admin@oddbranch.xyz\`) with 3 clean **Email Aliases** & proper Send-Mail-As display names:
    - \`Oddbranch <hello@oddbranch.xyz>\` *(default mailbox address)*
    - \`Nathanael Santoso <nathanael@oddbranch.xyz>\`
    - \`Oddbranch Support <support@oddbranch.xyz>\`
- **Zoho Mail MCP Live (165 Tools):**
  - Configured native Streamable HTTP + OAuth discovery (\`zoho\`) inside private local \`~/.gemini/config/mcp_config.json\`.
  - Authenticated and verified **165 live Zoho Mail tools** reading inbox folders, diagnosing Zoho Smart Filter routing (\`/Notification\`), and confirming Web3Forms verification delivery in real time.
- **Web3Forms Live on \`oddbranch.xyz/#contact\`:**
  - Diagnosed Web3Forms Free Tier blocking server-side Vercel IPs (\`HTTP 403\` Cloudflare challenge).
  - Refactored \`ProjectBriefSection.tsx\` to Web3Forms' official browser-side \`FormData\` POST (keeping \`/api/brief\` as fallback), added \`NEXT_PUBLIC_WEB3FORMS_KEY\` + \`WEB3FORMS_ACCESS_KEY\` to Vercel Production, and redeployed \`oddbranch.xyz\`.
  - Verified \`hello@oddbranch.xyz\` in Web3Forms, set it as form Recipient Email, and confirmed a **live Chrome test brief landed straight inside Zoho Inbox (not Spam)** with clean structured fields.

---

## 7. Oddbranch Board Sync & What's Next

- Audited & deduplicated the entire board (\`42\` Roadmap IDs + \`33\` To-Do IDs, \`0\` duplicate IDs, \`0\` renamed IDs) across \`scope-data.ts\`, \`todo-data.ts\`, \`public/brief.md\`, and \`TRACKER_CHANGELOG.md\`.
- **100% of \`Do Today (Manual P0)\` is now COMPLETE** (Zoho DNS/Aliases/MCP ✅, Cloudflare Plugin/MCP ✅, Web3Forms Live Inbox Delivery ✅).

### Next Up When Ready
1. **Confirm cleaned \`oddbranch.xyz\`** visually on your device + commit clean Git checkpoints for \`C:\\Dev\\New-Project-Init\` and \`C:\\Dev\\marlow-dental\`.
2. **Greenlight Marlow Dental v2** (\`https://marlow-dental.pages.dev\`) → then build standalone **APEXWERK Auto** (\`apexwerk-auto.pages.dev\`) with the same full-page REA + real media pipeline.
3. **TweetCleaner v2.6.1 Launch:** Upload v2.6.1 ZIP to Chrome Web Store & Edge Add-ons, sync landing/Gumroad assets, record \`<60s\` demo, and start daily manual outreach.
4. **Distribution & First \`$1,000\`:** Verify Wise/Grey → Bank Jago payout rail, complete off-site AEO profiles + Bing/IG/X sweep, and start sending personalized 2-min Loom audits to the top 20 prospects.
`,
  },
];
