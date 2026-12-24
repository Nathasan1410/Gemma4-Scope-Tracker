# AI Developer Handoff Specification — `oddbranch.xyz` Overhaul (v9: Clarity & Conversion Edition)

> [!IMPORTANT]
> **Target Repository:** `c:\Dev\New-Project-Init` (Next.js App Router, Tailwind CSS v4, TypeScript, Plus Jakarta Sans).
> **Design & Positioning North Star:** Combine **Michael Pumo's** studio-fronted solo-specialist craft & human warmth (`michaelpumo.com` / `ditta ltd.`) + **`raw.london` & `finsweet.com`'s** zero-jargon, business-outcome clarity.
> **Non-Negotiable Rule:** Read `node_modules/next/dist/docs/` before writing Next.js code (per `AGENTS.md`). Preserve **100% of existing 18 canonical sitemap URLs**, zero-JS SSR rendering of pricing/case studies, `robots.ts`, `llms.txt`, and `JsonLd` `@graph`. **Zero 404s or broken redirects.**

---

## 0. Core Strategic Shift (Read Before Writing Any Code)

Why this overhaul exists (verified via live visual benchmark against `michaelpumo.com`, `raw.london`, and `finsweet.com`):
1. **Current homepage speaks to programmers, not buyers.** Non-technical clinic owners, SMB founders, and boutique agency owners get confused by jargon (`that ship`, `Manifest V3`, `OAuth`, `static-first Next.js`, `routes`, `Schema.org`, `llms.txt`, `webhooks`, `DOM observers`, `Upstash Redis`, `GraphQL`).
2. **Showing AI coding logos (`Claude Code`, `ChatGPT/Codex`, `Gemini`, `Antigravity`) next to \$1,500–\$5,000 pricing kills perceived value.** Remove all AI tool logos and the 21-logo tech marquee from the homepage.
3. **Split identity:** Putting `TweetCleaner` (and its red crosshair/shotgun bird graphic) in the Hero and Services makes Oddbranch look like an X/Twitter side-project instead of a trustworthy web & software studio. Follow **Finsweet's separation**: Homepage = **Business Outcomes & Studio Work**; `Labs / Products` = **TweetCleaner, Swara, Playtime Tracker, MV3 Permission Auditor**.
4. **Critical conversion bug in `ProjectBriefSection.tsx` (Line 138):** The contact form currently triggers `window.location.href = "mailto:nthnael.san1410@gmail.com?..."` — which fails silently for most Chrome/Gmail desktop users! It MUST submit cleanly via a real async endpoint directly to **`hello@oddbranch.xyz`**.
5. **Async-First CTA (Low-Friction, No Forced Call Anxiety):** Primary CTA across the site is **`Start a project`** (scrolls to `#contact` 60-second async brief form → *"Send a 60-second brief. Get a written scope + 2-minute video walkthrough within 24 hours. Call optional."*).

---

## 1. Phase P0 — Brand Identity, Zoho Email Migration & Real Contact Form (Do First)

### 1.1 Domain Email Migration (`nthnael.san1410@gmail.com` → `hello@oddbranch.xyz`)
Zoho Mail is now configured on `oddbranch.xyz` (`hello@oddbranch.xyz`, `nathanael@oddbranch.xyz`, `support@oddbranch.xyz`).
* **Global search & replace** across `src/`:
  - Replace every public studio contact reference to `nthnael.san1410@gmail.com` with **`hello@oddbranch.xyz`**:
    - `src/components/ui/CopyEmailControl.tsx`
    - `src/components/sections/ProjectBriefSection.tsx`
    - `src/components/layout/BottomBentoFooter.tsx`
    - `src/app/opengraph-image.tsx` (line 89)
    - `src/app/layout.tsx` (JSON-LD `Organization.email` / `contactPoint` if present)
    - `src/app/llms.txt/route.ts`
    - `src/data/seo-pages.ts` & `src/data/studio.ts`
  - For TweetCleaner-specific support references (if any), use **`support@oddbranch.xyz`**.
  - *(Note for founder in Zoho Admin: update the display name of `hello@oddbranch.xyz` from `Oddbranch Studio` to `Oddbranch` for 1-word brand consistency.)*

### 1.2 Fix Contact Form Delivery (`src/components/sections/ProjectBriefSection.tsx`)
* **REMOVE** `window.location.href = "mailto:..."` as the primary form handler.
* **IMPLEMENT** real async submission (choose the cleanest zero-cost option):
  - **Option 1 (Recommended — Zero SMTP Credential Hassle):** POST JSON to **Web3Forms** (`https://api.web3forms.com/submit`, free 250 submissions/mo, routes directly to `hello@oddbranch.xyz`, uses existing honeypot field + `NEXT_PUBLIC_WEB3FORMS_KEY` env var).
  - **Option 2 (Next.js Route Handler):** Create `src/app/api/brief/route.ts` using **Resend** or **Zoho SMTP (`nodemailer`)** with server-side validation, honeypot check, and basic rate-limit guard, sending formatted briefs to `hello@oddbranch.xyz` with `replyTo: senderEmail`.
* **UX States Required:**
  - Loading state (`Sending brief...`, button disabled).
  - Persistent success state (*"Brief received. We'll reply to [email] with a short video audit and fixed quote within 24 hours."* + option to send another brief).
  - Graceful fallback on network error: show error message + direct click-to-copy `hello@oddbranch.xyz` fallback.
* **Update Form Budget Tracks (`BUDGET_TRACKS`):**
  - Replace `"Founding slot"` with **`"Founding sprint ($450 – $950)"`**
  - Keep **`"$1,500 – $3,000"`**
  - Keep **`"$3,000 – $5,000+"`**
* **Update Form Context Checkboxes (`READINESS_ITEMS`) to plain English:**
  - `"Need help writing page copy"`
  - `"Need online booking / calendar setup"`
  - `"Need a custom Chrome extension"`
  - `"Replacing a slow WordPress / Wix site"`
* **Update Left Column Expectations (`ProjectBriefSection.tsx`):**
  - Heading: `Start a project.`
  - Copy: *"Tell us what you want to improve or build. No sales call required—we reply within 24 hours with a plain-English plan, fixed price, and a short walkthrough video."*
  - Metadata list:
    - `Response time` → `Within 24 hours`
    - `First working preview` → `7 to 10 days`
    - `Studio timezone` → `Solo, Indonesia (GMT+7 — overlaps AU/SG/EU)`

### 1.3 Wire New `[ob.]` Vector Logo
Approved vector assets already exist in `public/brand/`:
- `public/brand/oddbranch-bracket-ob-rounded.svg` (`[ob.]` acid yellow `#f2ff37` rounded badge)
- `public/brand/oddbranch-bracket-ob-square.svg` (`[ob.]` square)
- *(Fallback if founder picks no-bracket version: `oddbranch-ob-dot-rounded.svg`)*

Update:
1. **`src/app/icon.svg`**: Replace SVG paths with the clean `oddbranch-bracket-ob-rounded.svg` geometry (scaled to `viewBox="0 0 64 64"`, `rx="16"`, `#f2ff37` fill, `#111111` ink).
2. **`src/components/layout/StudioHeader.tsx`** (lines 91–96): Render the crisp inline `[ob.]` SVG mark inside the `size-8` rounded-control badge instead of plain text `ob`.
3. **`src/app/opengraph-image.tsx`** (lines 34–49): Update the `40×40` badge text/mark from `ob` → `[ob.]` and update line 89 email to `hello@oddbranch.xyz`, line 88 to `"Conversion websites, online booking portals, and custom Chrome tools"`.

---

## 2. Phase P1 — Homepage Clarity & Zero-Jargon Overhaul (File-by-File)

### 2.1 Header Navigation (`src/components/layout/StudioHeader.tsx`)
* Update `NAV_LINKS` to clearly separate **Studio Services** from **Indie Products/Tools** (Finsweet architecture):
  - `Work` → `/projects`
  - `Services` → `/#services`
  - `Pricing` → `/#pricing`
  - `Labs` → `/projects?category=Labs` *(or dedicated `/labs` / filtered anchor showing TweetCleaner, MV3 Auditor, Swara, Playtime)*
* Primary right CTA button: **`Start a project`** → `/#contact`.

### 2.2 Hero Section (`src/components/sections/KineticHero.tsx`)
* **H1 (`HERO_LINES` — 100% Plain English, Zero Dev Slang):**
  ```ts
  const HERO_LINES = [
    ["Websites", "and", "booking"],
    ["systems", "built", "to"],
    ["win", "more", "clients."],
  ];
  ```
  *(Alternative if founder later chooses Agency/SaaS-only focus: `"Fast web builds and custom Chrome tools for agencies and SaaS."` — confirm with founder, default to the clearer business headline above!)*
* **Subheadline (Remove `TweetCleaner` link from Hero!):**
  > *"Oddbranch is an independent digital studio helping clinics, service businesses, agencies, and software teams replace slow websites with fast, conversion-focused builds, online booking flows, and custom Chrome tools."*
* **CTAs:**
  - Primary button: **`Start a project`** → `/#contact` *(Remove `Apply for founding slot` from hero!)*
  - Secondary button: **`See work`** → `/#work`
* **Hero Footer Strip (Replace `tweetcleaner.oddbranch.xyz` outbound leak!):**
  - Left: Green/yellow live status dot + **`Open for Q1 projects · 2 founding sprints available`**
  - Right: **`hello@oddbranch.xyz`** (clickable link to `/#contact` or copy control — keeps visitor ON your studio funnel!)
* **Hero Right Visual Pane:**
  - Keep the Michael Pumo curtain-wipe reveal animation.
  - Replace the anonymous travertine desk/mug image (`studio-hero.jpg`) with either:
    - A **crisp, high-craft studio showcase composite** (clean browser frame preview of a modern high-converting clinic/business website + mobile booking view on warm minimal backdrop — zero clutter, zero stock clichés), **OR**
    - A clean **founder studio portrait** (once Nathanael provides a high-res photo — like `michaelpumo.com`).

### 2.3 Bento Section (`src/components/sections/StudioBento.tsx`)
**Major declutter & de-jargon:**
1. **DELETE `ProductionStackMarquee` and ALL AI tool logos (`Claude Code`, `ChatGPT`, `Gemini`, `Antigravity`, `GraphQL`, `Redis`, `SQLite`) from the homepage!** Never show AI coding tools next to agency pricing.
2. **Replace the Bento Grid with 4 high-trust, buyer-centric cards:**
   - **Card 1 — Founder / Human Trust Card (Michael Pumo style):**
     - Heading: *"Built directly by the founder—no middlemen."*
     - Copy: *"You work directly with Nathanael Santoso from first brief to launch. Clear async updates, zero agency hand-offs, and fast turnarounds."*
     - Live studio clock (`StudioCardClock`): Change label from `Jakarta, Indonesia` → **`Solo, Indonesia (GMT+7)`** + note *"Real-time overlap with Australia, Singapore & Europe"*.
   - **Card 2 — Speed & Ownership Card (Plain English):**
     - Stat: **`7–10 days`** *"to your first live preview link"*
     - Copy: *"Test every page on your own phone before launch. You keep 100% ownership of your domain, hosting, and code—zero monthly lock-in."*
   - **Card 3 — Zero-Friction Start Card:**
     - Heading: *"No mandatory sales calls."*
     - Copy: *"Send a 60-second brief and receive a free 2-minute walkthrough video and fixed quote within 24 hours."*
   - **Card 4 — Live Proof Preview Card (Clean, NOT Shotgun Bird!):**
     - Showcase **1 clean live business website preview** (from Phase P2 demos) + subtle badge *"Also building browser tools → Visit Labs"*.

### 2.4 Services Section (`src/components/sections/FinsweetCapabilities.tsx` + `CAPABILITY_TILES` in `src/data/studio.ts`)
* Remove subheading mention of *"or inspect TweetCleaner's Chrome MV3 build"*.
* Replace subheading with: *"Fixed-scope sprints built around measurable business outcomes—not hourly billing."*
* Rewrite all 4 `CAPABILITY_TILES` in `src/data/studio.ts` into **zero-jargon outcome copy** (keep exact existing `href` routes so SEO links stay intact!):

| Tile ID | New Plain-English Title | New Plain-English Summary | Budget Display |
| :--- | :--- | :--- | :--- |
| `websites` | **Business & clinic websites** | Fast, mobile-first websites designed to turn local and search visitors into phone calls, enquiries, and booked clients. | `\$950 – \$3,000` |
| `booking` | **Online booking & client intake** | Frictionless appointment booking, instant quote calculators, and automated lead forms connected straight to your calendar or inbox. | `\$1,500 – \$4,500` |
| `rebuilds` | **Slow site rebuilds & white-label** | Turn sluggish WordPress or Wix templates into sub-second websites—or partner with us as a quiet white-label build bench for your agency. | `\$950 – \$3,500` |
| `extensions` | **Custom Chrome extensions** | Focused browser tools, AI side panels, CRM/workflow overlays, and Chrome Web Store rejection rescues for SaaS and ops teams. | `\$450 – \$5,000` |

### 2.5 Approach / Manifesto (`src/components/sections/ScrollManifesto.tsx`)
* Keep the strongest plain-English line already present (*"Slow templates and buried booking flows cost businesses good clients every week."*).
* Audit remaining manifesto lines and strip any mentions of `HTML`, `JS`, `CSR/SSR`, `hydration`, or `Manifest V3`. Speak strictly about **clarity, mobile speed, customer trust, and direct ownership**.

### 2.6 Selected Work (`src/components/sections/FeaturedWorkStack.tsx` + `src/data/studio.ts`)
* **Fix the visual & credibility mismatch on the homepage:**
  - Add a boolean/category flag (e.g., `homepageFeatured?: boolean` vs `isLabProject?: boolean`) in `src/data/studio.ts`.
  - **Homepage `Selected Work` displays 3 business-relevant cards ONLY:**
    1. **Concept Demo #1: Private Clinic & Online Booking Rebuild** *(see Phase P2 spec below — clearly labeled `Live concept demo`, inspired by `raw.london` editorial clarity!)*
    2. **Concept Demo #2: Agency / Service Speed Rebuild** *(see Phase P2 spec below — clearly labeled `Live concept demo`, showing Before 5.8s WordPress → After 0.6s static speed + clean conversion architecture!)*
    3. **Shipped Product Proof: TweetCleaner by Oddbranch** *(labeled `Live Chrome product` — **MANDATORY VISUAL FIX:** replace the red crosshair/shotgun bird hero thumbnail on the homepage card with a clean, professional product UI screenshot showing the extension popup/dashboard!)*
  - **Move `Swara` (Android hackathon) and `Playtime Tracker` (gaming telemetry)** out of Homepage `Selected Work` into **`/projects` under a `Labs & R&D` filter/section** — keeping their `/projects/swara` and `/projects/playtime-tracker` routes 100% live for technical visitors and Google indexing!

### 2.7 Process & Pricing (`src/components/sections/ProcessAndPricing.tsx`, `src/data/studio.ts`, `src/app/founding-slot/page.tsx`)
* **Process Steps (`PROCESS_STEPS` in `src/data/studio.ts` — Zero Jargon):**
  1. **Scope (48 hours):** *"Send a short brief. We review your current site or goal and reply with a plain-English plan, fixed price, and exact launch date—no hourly surprises."*
  2. **Live Preview (7–10 days):** *"We build your working pages on a private preview link so you can tap through everything on your phone and desktop, with 2 clear rounds of revisions."*
  3. **Launch & Handover (10–14 days):** *"We connect your domain, set up search & Google visibility, record a 3-minute walkthrough video, and hand over 100% ownership with zero lock-in."*
* **Pricing Overhaul — KILL Pure PWYW (`Pay on result`) → Fixed Founding Sprints (Maintain Zero-JS SSR!):**
  - Update **Tab 1 (`Websites & booking`)** in `src/data/studio.ts`:
    1. **Founding Build Sprint (Highlighted — 2 slots open):** **`\$950`** *(normally \$2,000+ · 7–10 day sprint)*
       - Summary: *"Discounted fixed-price build for 2 established businesses or agency pilot builds in exchange for a named testimonial and case study. 50% upfront, 50% before launch."*
       - Features (plain English): Up to 5 mobile-first pages · Online booking or lead form connected to your inbox/calendar · Fast <1s loading & Google search basics · Full domain, hosting & code ownership + 2 revision rounds.
       - CTA: `Book a founding sprint`
    2. **Growth Website:** **`\$1,800 – \$3,000`** *(Two-week sprint)*
       - Multi-page website (5–8 pages), dedicated service pages for search, booking/WhatsApp integration, 30 days post-launch tweaks.
    3. **Custom Booking / Agency Rebuild:** **`\$3,000 – \$5,000`** *(Three-week sprint)*
       - Custom quote estimator, multi-step intake portal, WordPress speed migration, or white-label agency partnership.
  - Update **Tab 2 (`Chrome extensions`)** in `src/data/studio.ts`:
    1. **CWS Rejection Rescue / Audit (Highlighted):** **`\$450`** *(3–5 days · Fixed flat fee)*
       - Summary: *"Stuck in Chrome Web Store review or flagged for permissions? We audit, fix compliance blockers, and guide resubmission cleanly."*
    2. **Founding MV3 Extension Sprint:** **`\$950 – \$1,500`** *(7–10 days · 50/50 milestones)*
       - Focused single-workflow Chrome extension, AI Side Panel, or internal browser automation tool with clean Manifest V3 permissions.
    3. **Commercial SaaS Companion:** **`\$2,500 – \$5,500`** *(2–4 weeks)*
       - Full Chrome companion synced to your CRM/SaaS API, licensing/auth setup, and Chrome Web Store launch assets.
* **Update `src/app/founding-slot/page.tsx`:**
  - Mirror the exact same shift from *"zero upfront deposit / pay what it's worth"* → **Fixed Founding Sprint (\$450 CWS Rescue / \$950 Website or Extension Sprint · 50% upfront via Wise/ACH/Upwork escrow, 50% after you approve the live preview)**, plus explicit **2 consolidated revision rounds** and **100% code/domain ownership**.
* **Update `FAQS` in `src/data/studio.ts` (Zero Jargon + Answer Real Buyer Fears):**
  1. *"How does the Founding Sprint pricing work?"* (Clear \$950 fixed price, 50% upfront / 50% before launch, why it's discounted for case studies.)
  2. *"Do we need to get on a call to start?"* (**Async-first reassurance:** *"No—just send a 60-second brief. We reply within 24 hours with a 2-minute Loom video audit and fixed quote. A 15-minute call is always optional if you prefer talking live."*)
  3. *"How do international payments and invoicing work?"* (Clear answer: **Wise direct bank transfer**, **US ACH / EUR SEPA / GBP Faster Payments**, **Upwork Direct Contract escrow** for first-time clients, or PayPal—zero VAT for non-ID B2B Reverse Charge.)
  4. *"Do I own everything when the project launches?"* (100% domain, hosting, and code ownership—and static sites can host legally for **\$0/month on Cloudflare**!)
  5. *(Optional quiet technical FAQ — like Michael Pumo FAQ #03!)* *"What technology do you build with?"* (Keep Next.js, Astro, Tailwind, TypeScript, Cloudflare, Chrome MV3 neatly tucked inside this single collapsible FAQ!)

### 2.8 Footer (`src/components/layout/BottomBentoFooter.tsx`)
* **Rebalance the Footer:**
  - Replace the dedicated 5-link `TweetCleaner` column with a clean **`Products & Labs`** column containing:
    - `TweetCleaner (Chrome Extension) ↗`
    - `MV3 Permission Auditor`
    - `All Labs & R&D Projects`
  - Add a clean **`Contact & Socials`** column featuring:
    - **`hello@oddbranch.xyz`** (primary studio email)
    - **`support@oddbranch.xyz`** (product support)
    - Direct links to LinkedIn (`company/oddbranch`), GitHub (`oddbranch`), YouTube (`@oddbranchxyz`), Instagram & Threads (`@oddbranch.xyz`).
  - Keep `llms.txt` and `sitemap.xml` subtle in the copyright bar.

---

## 3. Phase P2 — 2 Live Business Concept Demos (Visual Proof Upgrade)

Because Oddbranch currently has 0 paid SMB website case studies, build **2 interactive, live concept demos** inside the Next.js app (or deployable static routes under `/demos/...` with `robots: { index: false }` or cleanly marked `Concept Showcase` so there is zero misrepresentation of fake clients!).

### Demo 1: `/demos/harbour-dental` — *Private Dental & Implant Clinic (Perth / AU Style)*
* **Visual benchmark:** `raw.london` editorial warmth & typography discipline (warm off-white `#faf8f5` canvas, deep slate `#14181f` contrast blocks, crisp 1px grid lines, generous whitespace, high-trust photography, zero template clutter).
* **Interactive conversion widgets (Proves Oddbranch's real value without Figma!):**
  1. Above-the-fold sticky mobile **Tap-to-Call** + **Interactive 3-Step Appointment Picker** (Service → Preferred Day/Time → Instant Confirmation Summary).
  2. **Interactive Treatment & Payment Estimator** (e.g., Checkup & Clean, Whitening, Dental Implants — transparent ballpark pricing).
  3. Dedicated service breakdown cards + real-feeling plain-English FAQ + sub-second Lighthouse 98+ speed.
* **Clear Honest Badge:** Small subtle top pill: *"Live interactive concept built by Oddbranch — want this for your clinic? Start a project →"*.

### Demo 2: `/demos/atlas-studio-rebuild` — *High-Speed B2B Service / Agency Conversion Rebuild*
* **Purpose:** Targets boutique agencies (white-label pitch) and B2B service firms replacing bloated WordPress/Elementor sites.
* **Visual benchmark:** Minimalist Swiss precision (`michaelpumo.com` + `finsweet.com` clarity) with an interactive **"Before vs. After Speed & Conversion"** toggle showing:
  - *Before:* 5.4s mobile load, bloated WP plugins, buried contact form.
  - *After:* 0.6s static load, \$0/mo Cloudflare hosting, interactive 60-second project estimator.
* **Clear Honest Badge:** *"Live conversion rebuild demo by Oddbranch — built for white-label agency & B2B speed."*

### Asset Fix for TweetCleaner Homepage Card
* Capture a **clean, calm light/dark screenshot** of the actual TweetCleaner browser extension UI / queue interface (no shotgun, no red sniper crosshair!) and save to `public/images/tweetcleaner-clean-ui.png` for the homepage card. Keep existing images intact on `/projects/tweetcleaner` if desired.

---

## 4. Phase P3 — Technical & SEO Acceptance Checklist (Dev Agent Must Verify Before Done)

Before declaring work complete, the AI Developer Agent MUST verify every item below:

1. **Zero Broken Routes / Sitemap Integrity:**
   - All 18 canonical URLs in `src/app/sitemap.ts` still return HTTP `200` (including `/projects/swara`, `/projects/playtime-tracker`, `/projects/tweetcleaner`, `/services/*`, `/compare/*`, `/tweetcleaner/*`, `/tools/chrome-manifest-v3-permission-auditor`, `/founding-slot`).
2. **Zero-JS Raw SSR Intact:**
   - Pricing tiers (both Websites and Chrome Extensions tabs), Services, and FAQs remain present in raw server-rendered HTML (no client-only blank shells).
3. **Zero `nthnael.san1410@gmail.com` Leaks:**
   - Run repo-wide grep for `nthnael.san1410@gmail.com` → **0 matches** in `src/`.
4. **Zero AI Tool / Tech Marquee on Homepage:**
   - Confirm `Claude Code`, `ChatGPT`, `Gemini`, `Antigravity`, `GraphQL`, `Upstash Redis`, and `Manifest V3` do **not** appear in the Hero, Bento, or Services cards on `/` (allowed only inside the dedicated Chrome Extensions pricing tab, `/labs` / `/projects`, `/services/chrome-extension-development`, and FAQ #5).
5. **Working Contact Form Test:**
   - Submit a live test brief on `#contact` and verify it delivers cleanly to **`hello@oddbranch.xyz`** without opening a `mailto:` client popup.
6. **Build & Visual Verification:**
   - `pnpm build` passes with **0 TypeScript errors** and **0 ESLint errors**.
   - Visually check `/` on **Desktop (1440px)** and **Mobile (390px)** in both Light and Dark themes: 0 console errors, 0 horizontal overflow, sharp `[ob.]` favicon & header badge.
