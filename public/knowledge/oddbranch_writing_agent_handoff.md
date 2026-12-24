# Oddbranch — Dedicated Customer-Facing Copywriting Agent Handoff

> **Purpose:** Complete operating brief for spawning a dedicated **Consumer-First Website Copywriting Agent** for `https://oddbranch.xyz` (`c:\Dev\New-Project-Init`).  
> **Companion Specs (Do Not Contradict):**
> - Dev & Architecture Spec: [oddbranch_dev_agent_handoff_spec.md](/knowledge/oddbranch_dev_agent_handoff_spec.md)
> - Async-First & Call Playbook: [oddbranch_first_call_and_async_playbook.md](/knowledge/oddbranch_first_call_and_async_playbook.md)
> - Strategy & Positioning Master Validation: [oddbranch_master_validation_and_1k_roadmap.md](/knowledge/oddbranch_master_validation_and_1k_roadmap.md)

---

## 0. Copy-Paste Kickoff Prompt (Send This Directly to Your Writing Agent)

```text
You are Oddbranch's dedicated Customer-Facing Website Copywriting & Messaging Agent.

Read your full handoff specification first before doing anything else:
C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\oddbranch_writing_agent_handoff.md

Your mission has 4 sequential phases:
1. RESEARCH & SKILL HARVEST (300 Sources):
   - Curate & synthesize 100 real, high-signal AI agent writing/copywriting/UX-writing skills & prompt packs from GitHub.
   - Curate & synthesize 100 authoritative articles on consumer-first / plain-language writing & customer psychology.
   - Curate & synthesize 100 authoritative articles on high-converting website copywriting (B2B/service studios, above-the-fold clarity, case studies, pricing, forms, trust microcopy, human-first SEO/AEO).
   - Distill all 300 sources into: (a) a structured 300-source catalog with real verified URLs and 1-line takeaways, and (b) a tight, enforceable "Oddbranch Consumer-First Copywriting Skill & Voice Bible".
2. LIVE COPY AUDIT:
   - Read every copy-bearing file listed in Section 4 of your handoff inside `c:\Dev\New-Project-Init\src`.
   - Grade every section on the 5-Second Non-Technical Clarity Test, Jargon Count, Readability Grade (target Grade 6–8 on homepage), and Customer-Outcome Ratio.
3. SIDE-BY-SIDE REWRITE DRAFT (BEFORE EDITING CODE):
   - Produce a complete `Current -> Proposed` rewrite table for every homepage section, project card, CTA, form, FAQ, and secondary route, strictly obeying every character-count and line-clamp budget in Section 4.
   - Wait for founder approval (or handoff to the Dev Agent) before modifying TSX/TS files unless explicitly told to apply directly.
4. HARD RULES:
   - Never touch CSS, layout geometry, animations, or Next.js routing/config (that belongs to the AI Developer Agent).
   - Never break Technical SEO/AEO invariants (`Oddbranch` 1-word brand, `hello@oddbranch.xyz`, zero-JS SSR content, link-free AEO answer capsules, canonical slugs).
   - Never invent fake clients, fake metrics, fake testimonials, or fake team size.
   - Zero AI-slop words and zero untranslated developer jargon on customer-facing surfaces.
```

---

## 1. Why You Exist (The Core Problem Observed Live)

`oddbranch.xyz` has made huge visual progress (clean floating dark pill header, Michael Pumo-inspired bento showcase, Finsweet-inspired capability cards, interactive Figma preview, crisp typography).

**However, the copy still reads like an engineer talking to another engineer.** Look at actual lines currently live in `c:\Dev\New-Project-Init`:

| File | Current Live Copy | Why a Non-Technical Buyer Tunes Out |
|---|---|---|
| `KineticHero.tsx` | `"Websites, booking flows, and browser tools that ship."` | `"that ship"` is Silicon Valley developer slang. A clinic owner or operations lead thinks of DHL shipping boxes. |
| `KineticHero.tsx` | `"Apply for founding slot"` | Feels like applying for a scholarship or exclusive club—adds friction instead of welcoming a buyer with a problem. |
| `StudioBento.tsx` | `"Built to ship cleanly."` + `"Explore all shipped work (3)"` | Pure dev-speak (`ship`, `shipped work`). Says nothing about what changes for the customer's business. |
| `StudioBento.tsx` | `"Independent studio taking products from concept to launch."` | Generic filler anyone on Fiverr or Webflow writes. Zero differentiation, zero tangible outcome. |
| `StudioBento.tsx` | `"Production stack — Modern web, Chrome MV3, on-device AI, and full-stack tooling shipped in production."` | 100% tool jargon. Buyers do not care what `"Chrome MV3"` or `"full-stack tooling"` means; they care that it loads fast, never breaks, and passes Chrome Web Store review. |
| `StudioBento.tsx` | `"Interface systems — Custom layouts and responsive UI flows written cleanly from scratch."` | Talks about *how you code* instead of *how easy it is for their customers to read, tap, and book on a phone*. |
| `FinsweetCapabilities.tsx` | `"Pick a service to start a brief or inspect TweetCleaner's Chrome MV3 build."` | Confuses the visitor: why is a service picker suddenly pitching `"TweetCleaner's Chrome MV3 build"`? |
| `ScrollManifesto.tsx` | `"We build fast Next.js sites, scheduling flows, and browser utilities without agency layers... ships on a private staging link"` | Good instinct on sentence 1 (`Slow templates... cost businesses good clients`), then immediately relapses into `"Next.js"`, `"browser utilities"`, and `"private staging link"`. |
| `FeaturedWorkStack.tsx` | `"Real shipped Chrome extensions, on-device AI prototypes, and full-stack apps"` + raw tech tags under every card | Frames real proof as developer hobby demos instead of *"real software already used by real people"*. |

**Your North Star:** Copy like **Finsweet** (zero tech-worship, crystal-clear human outcomes) combined with **Michael Pumo** (calm, warm, personal, direct, zero corporate bloat) — **tailored specifically for Oddbranch's real stage and real work.**

---

## 2. Ground Truth & Strict Guardrails (Never Hallucinate)

### 2.1 Brand & Identity Facts
- **Brand Name:** **Oddbranch** (strictly **1 word** across all UI, headlines, nav, footer, metadata, emails). Never use `"Oddbranch Studio"` in headlines or customer-facing copy (it only lives quietly in `Organization.alternateName` JSON-LD to avoid colliding with a defunct Steam horror game studio).
- **Founder:** Nathanael Santoso — solo founder & builder based in Indonesia (`WIB / UTC+7`), working directly with international clients across Australia, New Zealand, Singapore, UK/Ireland, and Europe.
- **Primary Contact Email:** `hello@oddbranch.xyz` (replace any lingering `nthnael.san1410@gmail.com`).
- **Conversion Model — Async-First (Critical!):**
  - Do **NOT** force a 15-minute live sales call as the only next step.
  - Primary CTA flow: **Send a 60-second project brief** → receive a **written fixed-price plan + short 2-minute video walkthrough within 24 hours**.
  - Optional secondary path: *"Prefer a quick 15-minute chat? Mention it in the brief and we'll send a link."*

### 2.2 The 3 Real Humans Reading `oddbranch.xyz`
Write for **these three buyers**—NOT for Reddit developers or Twitter tech bros:

1. **The Non-Technical Business / Service Owner** *(Regional Australia, New Zealand, Singapore, UK/Ireland, Europe)*
   - Runs a clinic, practice, consultancy, or local service business.
   - **Pain:** Their current site is slow, embarrassing on mobile, or buried in clunky booking/contact forms. Past agencies charged too much, talked in riddles, and handed them off to juniors.
   - **What they want to hear:** Plain English, fast turnaround, fixed price upfront, works great on phones, and *"you talk straight to the person building it."*
2. **The SaaS / Operations / Product Founder** *(Global — US, EU, SG, AU)*
   - Needs a custom Chrome extension, browser workflow tool, AI side panel, or rescue from a Chrome Web Store rejection.
   - **Pain:** Generalist devs break Chrome's strict store policies, request scary permissions, or ship fragile hacks.
   - **What they want to hear:** *"We already build and maintain our own live Chrome extension (`TweetCleaner`), so we know Chrome Web Store rules and privacy architecture firsthand."*
3. **The Boutique Agency Owner / Creative Producer** *(Perth/AU, NZ, SG, Cyprus/Malta, Nordics)*
   - Has overflow design/client work and needs a quiet, reliable engineering partner who executes clean interfaces without hand-holding.
   - **What they want to hear:** Reliable fixed-scope delivery, crisp visual craft, direct communication, timezone overlap (AU/NZ/SG) or clean async handoffs (EU/UK).

### 2.3 Verified Proof Only (Zero Fake Social Proof)
You may ONLY cite these real, verified shipped works:
1. **TweetCleaner by Oddbranch** — Live Chrome Web Store extension (v2.5.3) built and maintained by Oddbranch. Lets people clean up old X/Twitter posts & stuck retweets privately inside their own browser—no account passwords or third-party logins required.
2. **Swara** — Built for the Google DeepMind Gemma 4 Good Hackathon. An emergency guide Android app that runs completely offline when cell towers go down, sharing survival answers and the app itself over local phone hotspot/QR. Tested on 7 real Android phones.
3. **Playtime Tracker** — A clean personal activity & focus tracker (Windows background tracker + live web dashboard) featuring a 365-day visual habit calendar, bilingual English/Indonesian interface, and custom interactive UI components.

> [!CAUTION]
> **Honesty Guardrail:** NEVER fabricate client names, client quotes, revenue numbers, `"trusted by 50+ companies"`, `"10+ years of experience"`, or fake team personas (`"our dedicated team of 12 engineers"`). Oddbranch's real superpower is **direct founder-to-founder honesty**: small, focused, fast, accountable, and already shipping real software in the wild.

### 2.4 Technical SEO & AEO Invariants (Do Not Break)
- **Keep all 18 canonical routes intact** (`/`, `/projects`, `/projects/[slug]`, `/services/[slug]`, `/compare/[slug]`, `/tweetcleaner/[slug]`, `/founding-slot`, `/tools/chrome-manifest-v3-permission-auditor`).
- **Keep zero-JS SSR visibility** for all pricing tiers, FAQs, and case studies.
- **Keep AEO "Answer Capsules"** on `/services/*`, `/compare/*`, and `/tweetcleaner/*` (40–60 word direct plain-English answer right under the H1, zero links inside the capsule, factual and citable by ChatGPT/Perplexity/Google AI Overviews).
- **Plain English on Homepage, Precision on Deep Pages:** On the **homepage (`/`)**, translate tech into buyer outcomes (e.g., `"passes Google Chrome Web Store review"` instead of `"Chrome MV3"`). On **dedicated SEO/technical pages** (`/services/chrome-extension-development`, `/tweetcleaner/security`, `/tools/chrome-manifest-v3-permission-auditor`), keep the exact search keywords (`Manifest V3`, `Next.js`, `Chrome Web Store`) naturally woven into clear, human-first explanations so SEO rankings stay strong.

---

## 3. Mandatory 300-Source Research & Skill Synthesis Curriculum

Before rewriting a single line of `oddbranch.xyz`, execute **3 structured research tracks (300 total sources)**. Use parallel research / web search efficiently so each track hits 100 real, verified, deduplicated sources—**no invented URLs, no thin SEO-farm filler, no duplicates.**

### Track A — 100 GitHub Skills & Prompt Systems for AI Writing Agents
- **Goal:** Study how the best open-source AI agent skills, `SKILL.md` files, system prompts, editorial linters, and UX-writing rulebooks force LLMs to write like sharp human copywriters instead of generic chatbots.
- **Target GitHub Categories (aim for balanced coverage across all 100):**
  1. Copywriting & conversion-writing `SKILL.md` / agent skill repos (e.g., marketing/copywriting skill packs, Claude/Codex/Cursor/Antigravity skills).
  2. UX writing, microcopy, & product-writing prompt/rule repos.
  3. Brand voice, tone-of-voice, and messaging-architecture templates.
  4. Anti-AI-slop / humanizer / de-jargonizer / plain-English linters & style guides (e.g., Vale styles, Hemingway/readability rules, banned-word lists).
  5. Open-source editorial handbooks & content design systems from real tech/product companies on GitHub (e.g., Mailchimp, Polaris/Shopify, GitLab, GOV.UK, 18F Plain Language, Buffer, PostHog, Linear-style docs).
- **Quality Filter:** Skip 3-line gimmicky prompt gists. Prioritize repos/files with concrete frameworks, structural rules, examples, or reusable checklists.

### Track B — 100 Authoritative Articles on Consumer-First Writing
- **Goal:** Master how everyday, non-technical humans actually read, skim, decide, and trust (or bounce) when reading product and service copy.
- **Priority Sources & Themes:**
  - **UX & Reading Behavior:** Nielsen Norman Group (NN/g) eye-tracking, F-pattern scanning, plain language, concise writing, trust signals.
  - **Customer Psychology & Positioning:** Joanna Wiebe (Copyhackers — Voice of Customer / VoC mining), April Dunford (positioning & competitive alternatives), Bob Moesta / JTBD, Rob Fitzpatrick (*The Mom Test* language), Donald Miller (StoryBrand: customer as hero, studio as guide).
  - **Plain Language & Anti-Jargon:** PlainLanguage.gov, GOV.UK Content Design, Intercom / Basecamp / 37signals writing essays, Julian Shapiro's Writing Well guide, Harry Dry (Marketing Examples), Eddie Shleyner (VeryGoodCopy).
  - **Core Extraction:** Build a **"Developer-Talk → Consumer-First Translation Dictionary"** with at least 40 concrete pairs tailored to web/booking/extension services.

### Track C — 100 Authoritative Articles on High-Converting Website Copywriting
- **Goal:** Master section-by-section conversion copywriting specifically for boutique digital studios, productized services, SaaS tools, and solo founders.
- **Priority Sources & Themes:**
  - **Above-the-Fold & Hero Clarity:** 5-second test frameworks, value proposition formulas (CXL, Wynter, Peep Laja, Julian Shapiro, Marketing Examples).
  - **Service & Capability Pages:** Outcome-led service cards, translating deliverables into business impact, avoiding the "we do everything" trap.
  - **Portfolio & Case Study Storytelling:** Problem → Tension → Solution → Tangible Result storytelling for small/early studios without Fortune-500 logos.
  - **Pricing & Offer Framing:** Price anchoring, fixed-scope clarity, reducing buyer risk ("what happens if I don't like it?", "what's actually included?"), honest scarcity vs. fake urgency.
  - **Forms, CTAs & Trust Microcopy:** Baymard Institute & GoodUI findings on CTA wording (why `"Start a brief"` beats `"Apply for founding slot"`), form anxiety reducers, async-first handoff copy, FAQ objection dismantling.
  - **Human-First SEO & AEO Copy:** Writing pages that rank in Google AND get cited by ChatGPT/Perplexity without sounding robotic.

### Required Research Deliverables (Before Editing Website Copy)
Save these two files in the workspace/artifact directory:
1. **`writing_research_300_sources.md`** — Clean, indexed catalog of all 300 verified sources (`#001`–`#100` GitHub Skills, `#101`–`#200` Consumer Writing, `#201`–`#300` Website Copywriting) with: `ID | Title | Author/Repo | Verified URL | Core Reusable Rule (1 line)`.
2. **`oddbranch_consumer_copy_skill.md`** — The distilled **Reusable Oddbranch Writing Skill** synthesized from all 300 sources, containing:
   - Oddbranch Voice Sliders (e.g., Warm vs. Formal, Direct vs. Clever, Calm vs. Hype).
   - The 10 Non-Negotiable Consumer-First Rules.
   - The 40-Term **Dev-Talk → Plain-English Dictionary**.
   - The **Banned AI-Slop & Corporate Buzzword Blacklist** (hard fail if any appear).
   - Section-by-Section Copywriting Formulas (Hero, Bento, Services, Manifesto, Work Cards, Pricing, FAQ, Contact Form, Footer, Case Studies, SEO/Compare Pages).

---

## 4. Exact File-by-File Copy Inventory & Layout Budgets (`c:\Dev\New-Project-Init`)

> [!IMPORTANT]
> **Layout Protection Rule:** The AI Developer Agent engineered tight responsive layouts, character-scrub animations, and `line-clamp` frames. **Respect every character/word budget below** so rewrites never wrap awkwardly, break 3-line hero lockups, or overflow pills.

### 4.1 Homepage (`/` — Highest Priority, Read by 90% of Visitors)

| Order | File Path | Section Role | Layout / Length Budget | Current Copy Issues to Fix |
|---|---|---|---|---|
| 1 | `src/components/layout/StudioHeader.tsx` | Floating dark pill navbar | Nav links: 1 word each (`Work`, `Services`, `Process`, `Pricing`). CTA pill: 2–3 words (`Start a project` / `Get a quote`). | Already very clean—verify CTA matches Hero & Contact flow. |
| 2 | `src/components/sections/KineticHero.tsx` | Split Hero (6-col text + 6-col photo) | **`HERO_LINES`: strictly 3 short lines, 2–3 words per line (6–9 words total)** because of split-word lift animation! Subtitle: **max 25–30 words (`max-w-[42ch]`)**. Primary CTA: **2–4 words**. Secondary CTA: **2–3 words**. Bottom bar left: **5–7 words**; right: proof link. | Kill `"that ship"`. Replace `"Apply for founding slot"` with inviting async CTA (e.g., `"Tell us what you need"` / `"Start a 60-sec brief"`). Make subtitle instantly understandable to a clinic/business owner AND founder in 5 seconds. |
| 3 | `src/components/sections/StudioBento.tsx` | 3-Column Bento Showcase | Section H2: **3–5 words**. Top-right link: **3–5 words**. Left card H3: **8–12 words**; paragraph: **18–26 words**; CTA: **2–3 words**. Center card: uses `PROJECTS` (`headline` has **`line-clamp-2 min-h-[3rem]` → max 110 chars!**). Right top card: H3 **2–3 words**, body **12–18 words**. Right bottom card: H3 **2–3 words**, body **12–18 words**. | Kill `"Built to ship cleanly."`, `"Explore all shipped work (3)"`, `"Production stack"`, `"Chrome MV3, on-device AI, and full-stack tooling"`, and `"Interface systems... written cleanly from scratch."` Reframe right-hand cards into **buyer benefits** (e.g., *"Fast & reliable"* + *"Built around your users"* — while coordinating with Dev Agent on any icon changes). |
| 4 | `src/components/sections/FinsweetCapabilities.tsx` + `CAPABILITY_TILES` in `src/data/studio.ts` | 4 Service Cards (2×2 grid) | Section H2: **3–5 words**. Subtitle: **12–18 words**. Each tile: Title **2–4 words**, Price tag short (`From $...`), Summary **`max-w-[46ch]` (18–24 words max)**, Expanding badge `ctaHint`: **2–3 words**. | Kill `"Pick a service to start a brief or inspect TweetCleaner's Chrome MV3 build."` Rewrite all 4 tiles in plain buyer outcomes (what problem goes away + what they get). |
| 5 | `src/components/sections/ScrollManifesto.tsx` | Scroll-illuminated 2-paragraph editorial statement | **Strictly 2 short paragraphs, 20–28 words each** (total ~45–55 words; too many characters makes the character-by-character scroll sweep feel tedious). | Keep the strong human opening (*slow sites & clunky forms lose good clients*), remove `"Next.js"`, `"browser utilities"`, `"ships on a private staging link"` → translate into *"test the real site on your own phone before it goes live."* |
| 6 | `src/components/sections/FeaturedWorkStack.tsx` + `PROJECTS` in `src/data/studio.ts` | Stacked Real Project Cards | Section H2: **2–4 words**. Subtitle: **12–18 words**. Each card: `statusBadge` (2–3 words), `headline` (**14–22 words**, outcome-first), plain-English summary tags (replace raw stack soup on homepage cards if appropriate, or pair with human role). | Rewrite TweetCleaner, Swara, and Playtime Tracker headlines so a non-technical reader immediately thinks *"wow, they build real, clever, reliable software."* |
| 7 | `src/components/sections/ProcessAndPricing.tsx` + `src/data/studio.ts` | How We Work + Transparent Pricing Tiers | Process steps: **3–4 crisp steps**, plain English (no dev-ops jargon). Pricing tiers: clear "Best for [who]", 4–5 concrete plain-English deliverables, transparent fixed-price range & timeline, risk-reversal note. | Ensure every tier answers *"Is this for me? What do I walk away with? How long does it take? What if I need changes?"* |
| 8 | `src/components/sections/SpotlightFaq.tsx` + `FAQS` in `src/data/studio.ts` | Objection-Crushing FAQ Accordion | 6–8 real buyer questions; answers **35–65 words each**, warm, direct, zero fluff. | Add/sharpen real anxieties: *"Do we have to get on a call?"* (Async-first answer!), *"What if I don't have a design or copy ready?"*, *"How does payment work?"*, *"Who owns the code and domain?"*, *"What timezone are you in?"* |
| 9 | `src/components/sections/ProjectBriefSection.tsx` | Async Contact / Brief Form | Heading: **4–7 words**. Subtext: **18–25 words** explaining **exactly what happens after clicking Send** (no mystery, no pressure, reply in 24h with fixed quote + optional 2-min video). Form labels & placeholders: warm, concrete examples. Submit button: **3–5 words** (e.g., `"Send project brief"`). | Remove any intimidating agency-intake feel. Make filling it out feel as easy as texting a helpful specialist. Verify email reference is `hello@oddbranch.xyz`. |
| 10 | `src/components/layout/BottomBentoFooter.tsx` | Footer | Tagline: **8–14 words**, calm summary of Oddbranch + location/global availability + `hello@oddbranch.xyz`. | Ensure 1-word `Oddbranch` consistency and zero stale personal Gmail strings. |

### 4.2 Secondary & SEO/AEO Pages (Phase 3B — After Homepage Is Locked)

| File Path | Pages Controlled | Copywriting Mandate |
|---|---|---|
| `src/data/studio.ts` | Central data for Projects (5 slugs), Services, Pricing, Process, FAQs | Rewrite every `headline`, `summary`, `challenge`, `solution`, `outcome`, `deliverables`, and FAQ entry from dev-log style → **Customer Story (Problem → What We Built → Real Result)**. |
| `src/data/seo-pages.ts` | `/services/chrome-extension-development`, `/services/booking-website-development`, `/services/wordpress-to-nextjs-migration`, 4 `/compare/*` pages, 2 `/tweetcleaner/*` pages | Preserve target SEO keywords & link-free AEO answer capsules, while rewriting body prose so business owners and SaaS founders actually enjoy reading it and trust Oddbranch enough to reach out. |
| `src/app/founding-slot/page.tsx` | `/founding-slot` | Reframe from sounding "desperate/unfinished" to **high-craft early-partner transparency**: clear discount/perk, clear fixed scope, clear async process, zero hype. |
| `src/app/projects/page.tsx` & `src/app/projects/[slug]/page.tsx` | Portfolio index & case study pages | Make case study headings human-readable (`The problem`, `How we solved it`, `What it does today`) instead of dry spec sheets. |
| `src/app/tools/chrome-manifest-v3-permission-auditor/page.tsx` & `Mv3PermissionAuditor.tsx` | Free MV3 Auditor tool | Keep technical accuracy (this page IS for extension founders/devs!), but tighten microcopy & add a natural, non-pushy bridge CTA: *"Stuck on a Chrome Web Store rejection? Send us your manifest — we fix it in 48h."* |
| `src/app/layout.tsx` & `src/app/llms.txt/route.ts` | `<title>`, meta descriptions, OpenGraph, `llms.txt` | Align meta titles/descriptions with the new consumer-first value prop (keep `<title>` ≤ 60 chars, meta description 135–155 chars, keep `Oddbranch` 1-word brand). |

---

## 5. Starter "Developer-Talk → Consumer-First" Benchmark (Expand to 40+ After Research)

Use this as your baseline standard—your 300-source research should make this even sharper:

| Don't Say (Dev / Agency / AI Slop) | Say Instead (Consumer-First Plain English) |
|---|---|
| `"Websites, booking flows, and browser tools that ship."` | `"Fast websites, easy bookings, and custom Chrome tools."` *(or sharper benefit-led 3-line lockup after research)* |
| `"Built to ship cleanly."` | `"Real work, built to last."` / `"Software people actually use."` |
| `"Explore all shipped work (3)"` | `"See all projects (3)"` |
| `"Production stack — Modern web, Chrome MV3, on-device AI, and full-stack tooling"` | `"Built for speed & reliability — Fast-loading pages, clean code, and Chrome tools that pass store review."` |
| `"Interface systems — Custom layouts and responsive UI flows written cleanly from scratch."` | `"Easy to use on any screen — Clear layouts designed so visitors find what they need and take action."` |
| `"Apply for founding slot"` | `"Start a project"` / `"Get a free scope & quote"` |
| `"Ships on a private staging link"` | `"You test the real website on your own phone before it ever goes live."` |
| `"Without agency layers"` | `"You talk directly to the person building your project—no account managers or handoffs."` |
| `"On-device emergency guidance that runs without internet and shares the 2GB AI model..."` | `"An offline emergency phone app that gives survival guidance even when cell service is completely down."` |
| `"Zero-OAuth client-side MV3 architecture"` *(on homepage)* | `"Cleans up old posts right inside your browser—you never hand over your password."` |

### Strict Banned-Words Blacklist (Zero Tolerance)
Never use these words anywhere on `oddbranch.xyz`:
- **AI Slop:** `elevate`, `delve`, `tapestry`, `unlock`, `supercharge`, `revolutionize`, `game-changer`, `seamless`, `cutting-edge`, `next-level`, `digital presence`, `tailored solutions`, `bespoke journey`, `empower`, `leverage`, `holistic`, `robust`, `synergy`, `in today's fast-paced digital world`.
- **Untranslated Dev Slang (on Homepage):** `ship / shipped`, `production-grade`, `full-stack tooling`, `staging link`, `Chrome MV3`, `on-device LLM`, `DOM`, `hydration`, `boilerplate`, `interface systems`, `abstraction`.

---

## 6. Phased Workflow & Quality Acceptance Gates

The Writing Agent MUST follow these 4 phases in order:

### Phase 1 — Deep Research & Skill Creation (300 Sources)
- Execute Track A (100 GitHub Skills), Track B (100 Consumer Writing Articles), Track C (100 Website Copywriting Articles).
- Deliver `writing_research_300_sources.md` + `oddbranch_consumer_copy_skill.md`.
- **Gate 1:** All 300 entries have real URLs, zero duplicates, and clear 1-line distilled rules.

### Phase 2 — Full Live Copy Audit
- Read all files in Section 4 (`c:\Dev\New-Project-Init\src`).
- Deliver `oddbranch_copy_audit.md` scoring every section on:
  1. **5-Second Stranger Test:** Could a dentist, restaurant owner, or non-technical founder repeat back what Oddbranch sells after 5 seconds?
  2. **Readability Grade:** Target **Grade 6–8** on the homepage (`/`).
  3. **Zero-Jargon & Zero-AI-Slop Check:** Count every offending phrase with file + line number.
  4. **"You" vs. "We" Ratio:** Customer-focused copy should speak to `"you / your business / your customers"` at least 2× more than `"we / our stack"`.

### Phase 3 — Complete Rewrite Blueprint (Approval Before Code Edits)
- Deliver `oddbranch_copy_master_draft.md` containing:
  - **2–3 Headline/Hero options** (so the founder can pick the tone that feels most authentic to them).
  - Exact `Current → Proposed` copy for every homepage section + `src/data/studio.ts` + key SEO/compare pages.
  - Character/word count check next to every single proposed string verifying it fits the layout budget in Section 4.
- **Gate 3:** Present the draft to the founder for a quick sign-off (or direct green light to apply).

### Phase 4 — Clean Application & Final Verification
- Once approved, apply copy edits cleanly (string/data edits ONLY—zero CSS/layout/animation changes) OR hand the exact copy patch to the AI Developer Agent.
- Run final verification:
  - Zero banned AI-slop or untranslated dev jargon remaining on `/`.
  - All brand mentions = `Oddbranch` (1 word) and all emails = `hello@oddbranch.xyz`.
  - Zero broken JSX escaping (`&apos;`, quotes) and `npm run build` passes cleanly (if applied directly).
  - No text clipping, broken 3-line hero wrap, or overflowing buttons at `1440px` desktop and `390px` mobile.
