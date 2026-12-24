# Design Craft, Anti-AI-Slop Tooling & Creator Validation Report

**Prepared for:** Oddbranch (`oddbranch.xyz`), `marlow-dental.pages.dev`, and `TweetCleaner`  
**Validation Date:** December 24, 2026  
**Scope:** 4 Instagram bookmarks audited against 25+ live web sources (direct canonical URLs + verified search-indexed publications).

---

## Executive Summary Matrix

| # | Bookmark / Item | Real Signal vs. Hype | Brutal Verdict | Cost to Adopt |
|---|---|---|---|---|
| 1 | **`joshua_dalu`** — Client reaction to new dental website | Creator handle not publicly indexed; **buyer psychology & AI-slop tells are 100% real and research-backed** | **ADOPT AS SALES WEAPON** — Use the exact "anti-AI-slop / not-just-Invisalign" positioning in sales calls & pre-builds (don't copy the "always start in Figma" lie if Oddbranch builds code-first—be honest about *human taste + custom art direction*). | **$0** |
| 2 | **`justinmendez.ai`** — Meng To's open-source AI design skills repo | **REAL & HIGH-SIGNAL** (`github.com/MengTo/Skills`, ~12k–13.6k+ stars, MIT License, up to ~310+ skills; creator reel cited "160+" from an earlier snapshot) | **INSTALL SELECTIVELY** — Do **not** dump all 300+ skills into context. Cherry-pick `no-ai-design-slop` + 3–5 UI/motion skills into Oddbranch's Dev Agent config. | **$0** (MIT) |
| 3 | **`bendoescareer`** — "5 Reference Sites Every Vibecoder Should Use" + `eloyb.design` | **ALL 5 TOOLS + `eloyb.design` VERIFIED**; major catch on `60fps.design` pricing (live Gumroad shows $599 lifetime / $15/mo, NOT $75 stale directories) | **USE THE $0 STACK ONLY** — `styles.refero.design` (free `DESIGN.md` + Tailwind v4 tokens) + `cosmos.so` (unlimited free boards + AI-image filter) + `awwwards.com` (free browsing) + `60fps.design` (free tier) + `mobbin.com` (free preview). Skip all paid MCP/Pro tiers until recurring MRR justifies them. | **$0** |
| 4 | **`ashigamedev`** — Instagram / YouTube creator | **IDENTIFIED:** Ashkan (`@AshiGameDev`), indie dev & Unity/AI experimenter; Steam studio **Mind Ashes** (*Awakeness: YALDA Night*, Dec 16 2026) | **STUDY FORMAT, NOT NICHE** — High-hook "Human vs. AI" challenge storytelling + atmospheric world-building. Directly transferable to **TweetCleaner** short-form launch hooks and Oddbranch devlogs. | **$0** |

---

## Item 1: `joshua_dalu` (Dec 20, 2026 — 1,225 likes) — Client Reaction to New Dental Website

### Verification: Who Is `joshua_dalu`?
- **Public footprint:** **No publicly indexed studio, portfolio, LinkedIn, Webflow, Framer, TikTok, or YouTube record** matches `"joshua_dalu"` or `"Joshua Dalu"` paired with dental web design.
- **Implication:** Either this is a small/newer Instagram-only handle, a slightly misspelled display handle, or an agency owner operating purely through DMs/reels without SEO presence. Treat the **clip as qualitative buyer-voice evidence**, not as an agency case study with verifiable metrics.

### Live Web Research: Why Dental & B2B Buyers Scream "AI Slop" in 2026
Independent 2025–2026 UX, conversion, and workplace research strongly validates *every single phrase* in the clinic owner's reaction:

1. **The "Workslop" Trust Tax (Harvard Business Review / Stanford Social Media Lab / BetterUp Labs, cited by *Forbes* & *TechCrunch*):**
   - Researchers coined **"workslop"** for low-effort, AI-generated output that *"masquerades as good work, but lacks substance."*
   - Recipients spend an average of **2 hours** cleaning up or fixing shallow AI output, and critically, it **erodes perceptions of the sender's competence and trustworthiness**. On a public website, that translates into instant bounce.
2. **Concrete Visual & Copy "AI Slop" Tells in 2026** (documented across `925studios.co`, `dev.to`, `prg.sh`, `developersdigest.tech`, `uxdesign.cc`):
   - **Typography:** Default `Inter`, `Roboto`, or system sans-serif everywhere with no intentional display/editorial pairing.
   - **Color:** Sterile indigo-to-purple diagonal hero gradients (`bg-indigo-500` heritage from Tailwind UI training data) and floating glassmorphism cards.
   - **Layout:** Symmetrical 3-column icon grids and uniform rounded **bento boxes** (shadcn/ui statistical average).
   - **Imagery:** Hyper-glossy, uncanny-valley AI smiles (plastic teeth) or stock models holding oversized toothbrushes in generic blue scrubs.
   - **Copy fingerprints:** Buzzwords (*"Empowering your oral health journey," "Cutting-edge paradigms in patient care"*), triad bullet lists, and excessive **em dashes (`—`)** stitching marketing clauses together.
   - **The "Swap the Logo" Test (`rango.design`):** If you remove the logo and the site could belong to *any* dental clinic in the country, buyers mentally classify it as AI slop.
3. **Dental-Specific Conversion & Positioning Reality:**
   - **Benchmarks (`studioclose.com`):** Average dental websites convert around **~2%**, while top-tier differentiated sites reach **8–12%** via clear 3-second above-the-fold clarity, single primary high-contrast CTA, and pinned mobile click-to-call (`direction.com`).
   - **Dual Customer Rule (`dentalog.ai`):** Modern dental sites serve both anxious human patients/owners and AI citation engines—winning sites pair bespoke human storytelling with structured `LocalBusiness` / `MedicalClinic` schema and real FAQs rather than generic AI blog filler.
   - **Holistic / Whole-Body Positioning vs. Commodity Templates:** Conventional dental sites scream *"Invisalign & Whitening"* with stark clinical blue/white. High-value biological/holistic clinics differentiate by:
     - Warm organic luxury palettes (linen/ecru/alabaster base, deep sage/forest green, muted brass/taupe) instead of sterile blue.
     - High-contrast editorial serif headings paired with clean legible sans-serif body text.
     - Reframing commodity services: *"BPA-free, airway-focused orthodontics"* and *"enamel-safe, zero-sensitivity remineralizing whitening"* instead of generic bleaching/braces.
     - Practitioner authority (doctor philosophy, certifications like IAOMT/SMART) and real interior/team photography over glossy stock smiles.

### Brutal Verdict
**9/10 Strategic Signal (0/10 Creator Verifiability).** Even though `joshua_dalu` leaves no indexed web footprint, the clinic owner's verbatim line—*"This does not feel like it came out of ChatGPT or Claude... not just Invisalign/bleaching, immediately talking about whole body health"*—is the single strongest **sales objection & buying trigger** in 2026 local-service web design. Note one trap: do **not** parrot *"We always start in Figma"* as a gimmick unless you actually work in Figma. High-trust buyers respect honesty: sell **human art direction, clinic-specific positioning, and zero-template craft**.

### Concrete Oddbranch Application
- **In `marlow-dental.pages.dev` & Dental Pre-Builds:**
  1. Run the **"Swap the Logo" + AI-Slop Audit** before shipping any pre-build: zero `Inter`-only typography, zero indigo/purple gradients, zero plastic AI smile stock (use genuine editorial photography via `commercial-media-fetch` or real clinic photos), zero em-dash-heavy buzzword headlines.
  2. Lead above the fold with the clinic's **actual differentiator** (whole-body/airway/anxiety-free/biomimetic/whatever makes that specific dentist distinct from the clinic down the block), NOT *"General & Cosmetic Dentistry / Invisalign / Whitening."*
  3. Add structured `MedicalClinic` / `Dentist` + `FAQPage` JSON-LD schema so Oddbranch wins both human trust and AI answer-engine citations.
  4. Keep the 3-second conversion spine tight: one primary high-contrast booking CTA + pinned mobile click-to-call.
- **In Oddbranch Sales Calls & Cold Outreach:**
  - Open Loom/call walkthroughs by naming the elephant in the room: *"Every dental clinic owner is getting pitched the same AI-template site with fake smiling stock photos and 'Invisalign & Whitening' headlines. Here's why we built Marlow's draft around how your practice actually thinks about patients."*
  - Turn the **"Can I see it again?"** moment into a structured 15-second live-scroll reveal (Hero → Signature Differentiation → Doctor/Trust → Frictionless Booking) rather than dumping a raw link with no narration.

---

## Item 2: `justinmendez.ai` (Dec 21, 2026 — 3,678 likes) — Meng To's Open-Source AI Design Skills Repo

### Verification: Exact Repository & Stats
- **Exact GitHub URL:** [https://github.com/MengTo/Skills](https://github.com/MengTo/Skills)
- **Author:** **Meng To** (founder of Design+Code and [https://aura.build](https://aura.build))
- **Star Count:** **~12,000–13,600+ stars** (confirmed via GitHub search results & `star-history.com`, rapidly growing).
- **License:** **MIT License** (free for commercial use, modification, distribution, and private agency work).
- **Skill Count Discrepancy Explained:** The Dec 21 Instagram caption cited **"160+ examples"**—the repo has continued expanding rapidly and ranges from **~90 to 310+ portable skill folders** depending on snapshot/category count (`explainx.ai`, `bestofai.io`).
- **Structure & Exact Key Path:**
  - Lightweight Markdown-based agent playbooks (`SKILL.md` inside modular domain directories)—**not** a bloated runtime library.
  - Categories cover:
    - **UI/UX & Brand Systems:** Including the flagship anti-slop skill at `agent-skills/ui/no-ai-design-slop/SKILL.md`, editorial portfolio chapters, neoclassical layouts, framed grids, glass dark-mode UI, and landing-page workflows.
    - **Motion & 3D (WebGL / Three.js / GSAP / Lenis):** Realistic materials (paper, cloth, objects), particle systems, scroll-triggered choreography, and shader cursor trails.
    - **Interactive Demos & Media:** Live browser HTML walkthrough components (replacing heavy GIFs/videos) and `aura-asset-images` media sourcing.
    - **Game & Film Workflows:** Isometric ARPG/action-combat systems, playable web game testing, and video-to-prompt workflows.
- **What `no-ai-design-slop/SKILL.md` Actually Teaches:**
  - Defines **"slop"** as *any choice made by reflex rather than for the product* (elements that could be copy-pasted unchanged into an unrelated product).
  - Enforces **proximity before containers** (stop wrapping every element in a rounded card box).
  - Enforces **hierarchy before labels** (let size, weight, placement, and contrast do the work instead of spamming pills, eyebrows, numbers, and captions).
  - Restricts **depth** to genuine, purposeful layering models.
  - Preserves chosen art direction rather than flattening everything into sterile minimalism.

### Real Signal vs. Overhype
- **What's real:** Community reviews (`typingmind.com`, `skillsdirectory.com`, `ayclaude.com`, Reddit/HN/X discussions) confirm these are genuinely useful, clean of prompt-injection patterns, and meaningfully better than zero-constraint prompting because they turn "taste" into reusable, version-controlled instructions.
- **What's overhyped:** Installing **300+ skills blindly** causes instruction bloat, conflicting aesthetic rules (e.g., neoclassical vs. brutalist vs. glass dark mode), and wasted context window. Also, **no `SKILL.md` replaces real references or photography**—you still need concrete art direction and verified design tokens (see Item 3). Many repo skills lean heavily toward **Three.js / flashy studio showcases / Aura (`aura.build`)** aesthetics, which can actually *hurt* conversion on calm local-business/dental sites if over-applied.

### Brutal Verdict
**8.5/10 Tooling Value (when cherry-picked), 3/10 (if bulk-installed).** Worth adopting immediately because it is MIT-licensed, $0, and battle-tested by a real designer with massive reach—just keep your agent lean and only pull the specific skills that match Oddbranch's client work.

### Exact Install & Usage Recommendation for Oddbranch's Dev Agent
Do **not** blindly run `npx skills add MengTo/Skills` to dump 300+ skills into every project. Instead, clone locally once to inspect and copy **only** the relevant skills:

```powershell
# 1. Inspect locally without bloating your agent
git clone https://github.com/MengTo/Skills.git C:\Dev\_reference\MengTo-Skills

# 2. Cherry-pick the anti-slop gate into your Antigravity / Claude Code skills folder
# (Exact verified path inside repo: agent-skills/ui/no-ai-design-slop/SKILL.md)
# Copy into your project or global agent skills directory as a passive pre-ship gate.
```

*(For Claude Code / compatible CLI users who want the package runner:* `npx skills add MengTo/Skills` *or targeting a specific skill folder via* `npx skills add MengTo/Skills/<skill-name>` *— add `--global` for `~/.claude/skills`.)*

**Oddbranch curation rule:**
- **Always load:** `no-ai-design-slop` (as a **final cleanup & audit gate** after building layout, before shipping screenshots).
- **Load only when building showcase/agency/SaaS pages:** Editorial/grid/GSAP motion skills, live HTML demo components (great for **`TweetCleaner`** interactive before/after demo!).
- **Skip for dental/local-SMB pre-builds:** Heavy Three.js particle/shader effects, game dev skills, and glassmorphism dark-mode templates.

---

## Item 3: `bendoescareer` (Dec 19, 2026 — 1,600 likes) — "5 Reference Sites Every Vibecoder Should Use" + `eloyb.design`

### Complete Verification of All 5 Tools + Preview Site (2026 Pricing)

| Tool | Exact Verified URL | Free Tier (2026) | Paid Pricing (2026) | Verdict for Oddbranch |
|---|---|---|---|---|
| **1. Refero Styles** | [https://styles.refero.design](https://styles.refero.design) / [https://refero.design/pricing](https://refero.design/pricing) | **FREE to browse & copy `DESIGN.md`**, Tailwind v4 config, and CSS variables (2,000+ real-site styles; no paid account required). Main Refero app Free tier shows ~3% of screens. | **Pro:** $10/mo annual ($120/yr) or $15/mo quarterly ($45). **Team:** $12–$20/seat/mo. **Lifetime:** $250 one-time. *(Unlocks Figma plugin, full flow library, & Refero MCP — up to 8,000 tool calls/mo.)* | **ESSENTIAL ($0)** — Use `styles.refero.design` manually for free `DESIGN.md` tokens. Skip Pro/MCP until volume demands it. |
| **2. Mobbin** | [https://mobbin.com](https://mobbin.com) / [https://mobbin.com/pricing](https://mobbin.com/pricing) | **FREE ($0):** Limited preview of select mobile/web apps & sites, basic collections. Flows, animations & advanced filters restricted. | **Pro (1 seat):** $10/mo annual (student ~$5/mo); unlocks flows, animations, Deep Search & **Mobbin MCP**. **Team:** $16/member/mo annual (updated Dec 2026). **Enterprise:** Custom. *(Finance+ add-on: $399/mo annual.)* | **OPTIONAL ($0–$10/mo)** — Free tier is fine for occasional UI check. Only pay $10/mo when building complex **TweetCleaner** SaaS flows/onboarding. |
| **3. Awwwards** | [https://www.awwwards.com](https://www.awwwards.com) | **FREE ($0):** Full browsing, inspiration discovery, bookmarking collections, and voting. | **Basic:** ~$6.70/mo annual (~$15/mo monthly). **Pro:** ~$13.80/mo annual (includes 1 free annual submission). **Creative Pass (Academy):** $12/mo annual ($144/yr) or $25/mo. **Standalone submission:** $65 one-time. **International:** $324/mo annual. | **FREE ($0)** — Browse for macro art direction & typography. Never pay for directory listings unless pitching enterprise agencies. |
| **4. Cosmos** | [https://www.cosmos.so](https://www.cosmos.so) | **GENEROUS FREE ($0):** **Unlimited saves & collections**, browser/iOS importers, Pinterest/Are.na/Tumblr import, HEX color & visual similarity search, ad-free, **AND built-in AI-image filter (show/blur/hide AI slop!)**. | **Premium:** ~$8/mo or **$72/yr** (~$6/mo) — unlocks short custom handles, collaboration, bulk `.zip` export, adjustable grid size, early access. | **ESSENTIAL ($0)** — Best free moodboard tool on the market right now specifically because of the **AI-image filter** + HEX search. |
| **5. 60fps** | [https://60fps.design](https://60fps.design) | **FREE ($0):** Basic browsing of curated real-app micro-interaction & transition recordings. | **CRITICAL PRICING CHECK:** Older third-party review directories (`designtoolmark.com`, `usetools.design`) still quote **$75 one-time**, but the **live Gumroad storefront** shows **PRO Lifetime: $599 one-time**, **PRO Sub: $15/mo**, **MCP Sub: $29/mo** (includes SwiftUI/AI tool integration). | **FREE TIER ONLY ($0)** — Do **NOT** pay $599 or $29/mo MCP for web marketing sites; it is heavily mobile/SwiftUI-oriented. |
| **Preview: `eloyb.design`** | [https://eloyb.design](https://eloyb.design) | Free to visit (personal portfolio) | N/A | **Inspiration caveat:** Read below! |

### Verification Note on `Refero Styles` ("turns any site into a design file you can give to Claude")
- **Mostly TRUE, with one precision nuance:** `styles.refero.design` does **not** literally clone arbitrary URLs on demand on the free tier—it gives you a **curated library of 2,000+ real-world production websites** pre-extracted into structured, AI-readable **`DESIGN.md` files** containing exact hex tokens, functional color roles, font families/scales/tracking, spacing/grid rhythms, border radii, Tailwind v4 CSS variables, and explicit dos/don'ts.
- **For Claude Code / OpenCode / Antigravity:** Dropping a `DESIGN.md` file directly into a project root and telling the agent to follow it is arguably the **highest-ROI $0 anti-slop move** that exists in 2026.

### Verification Note on `eloyb.design`
- **Who:** **Eloy Benoffi** (`ELOYB`), independent experimental UI designer, Webflow developer, and glitch artist (from Argentina, based in Madrid).
- **Style:** Brutalist, maximalist, glitch art, broken pixels, ASCII visuals, custom loaders, heavy **GSAP + Webflow** animations. Awarded an **Awwwards Honorable Mention** and featured on CSSDA, Muzli, and Codrops.
- **Critical Oddbranch reality check:** `eloyb.design` looks cool in a viral Instagram reel because it shocks the scroll—**do NOT copy glitch/brutalist ASCII aesthetics for dental clinics or mainstream SMB clients** (it destroys clinical trust). Reserve experimental energy solely for micro-moments on `oddbranch.xyz` or creator-focused apps like `TweetCleaner`.

### Brutal Verdict
**9.5/10 Signal — With One Pricing Correction.** Unlike most "5 AI tools" reels that push affiliate SaaS, all 5 references are legit industry-standard craft tools. The only hype/trap is paying for 3–4 overlapping subscriptions ($10 Refero + $10 Mobbin + $15–$29 60fps + $6–$8 Cosmos = **$41–$57+/mo**) when **the $0 free layers cover 95% of Oddbranch's actual need**.

### The Exact **$0 Workflow** for Oddbranch's Dev Agent (Killing AI Slop)

1. **Step 1 — Niche Moodboard & Real Visual DNA (`cosmos.so`, $0)**
   - Create a collection per client niche (e.g., `holistic-dental`, `boutique-trades`, `saas-utility`).
   - Turn **ON** Cosmos's **AI-image filter (hide AI-generated images)** so zero uncanny-valley synthetic references pollute the moodboard.
   - Pull 5–8 real visual references + extract exact target HEX palette using Cosmos's color search.
2. **Step 2 — Structured Token Spec (`styles.refero.design`, $0)**
   - Pick **one** real-world production site whose typography hierarchy, spacing rhythm, and restraint fit the niche (NOT a random flashy award site).
   - Copy its free **`DESIGN.md`** + **Tailwind v4 CSS variables** into the project folder as `./DESIGN.md` (and adapt hex tokens to match the client's niche palette).
3. **Step 3 — Macro Rhythm & Hero Check (`awwwards.com`, $0) + Motion Check (`60fps.design`, $0)**
   - Browse 2–3 relevant sites on Awwwards (free) to verify asymmetric pacing and editorial rhythm—strictly *never* copying gimmicky preloaders onto local-service sites.
   - Grab **1–2 subtle micro-interactions** (card reveal, nav drawer easing, button press state) from 60fps's free library instead of inventing random bounce/fade spam.
4. **Step 4 — Product Flow Sanity Check (`mobbin.com`, $0)**
   - For **`TweetCleaner`** or booking funnels only: peek at Mobbin's free screens for proven onboarding/pricing/confirmation patterns so you don't reinvent awkward forms.
5. **Step 5 — Real Photography + `no-ai-design-slop` Final Gate (`$0`)**
   - Fetch real, non-AI commercial photography (via `commercial-media-fetch` or client photos).
   - Build code using `./DESIGN.md` as the hard constraint.
   - Run **Meng To's `no-ai-design-slop/SKILL.md`** as the final audit pass (strip unnecessary card wrappers, drop redundant eyebrow pills/badges, verify proximity + hierarchy, check the "Swap the Logo" test).

---

## Item 4: `ashigamedev` (`https://www.instagram.com/ashigamedev/`)

### Verification: Who Is `@ashigamedev`?
- **Identity:** **Ashkan**, an indie game developer and content creator publishing under **`@AshiGameDev`** on YouTube and Instagram.
- **Confirmed Profiles & Releases:**
  - **YouTube:** [https://www.youtube.com/@AshiGameDev](https://www.youtube.com/@AshiGameDev)
  - **Instagram:** [https://www.instagram.com/ashigamedev/](https://www.instagram.com/ashigamedev/)
  - **Steam Developer/Publisher:** **Mind Ashes**
  - **Shipped Steam Title:** ***Awakeness: YALDA Night*** — [https://store.steampowered.com/app/4277200](https://store.steampowered.com/app/4277200) (SteamDB App ID `4277200`, Demo App ID `4992360`)
    - Built in **Unity** for PC (Windows).
    - **Release Date:** **December 16, 2026** (8 days before this audit!).
    - Genre: First-person psychological horror set in *Barzakh* (liminal intermediate realm, looping corridors, stealth/light-and-shadow mechanics, subtle environmental puzzles).
- **Content Format & Viral Hooks:**
  - **AI vs. Human Challenge Devlogs:** For example, his YouTube video *"I built a game and lost to ChatGPT in my own game"*—where he builds a survival dodge game in Unity and challenges ChatGPT to write a trajectory-calculating dodge algorithm to beat him live.
  - **Atmosphere & World-Building:** Pairs short-form coding/experiment entertainment (audience growth engine) with a moody, culturally rooted indie product launch (*Yalda Night* / *Barzakh* Persian mythology lens).

### Why Nathanael Likely Bookmarked `@ashigamedev`
1. **Distribution-through-Devlog Craft:** Turning solo technical building (Unity + AI experiments) into **curiosity-driven, story-first short videos** instead of boring "feature update" posts.
2. **Cultural/Distinctive Angle:** Instead of shipping generic unity horror slop, *Awakeness: YALDA Night* wraps its mechanics in a specific, memorable world (*Yalda Night* / *Barzakh*)—the exact same anti-slop differentiation principle from Item 1, applied to indie products.
3. **"Built a tool, tested it against AI" Hooks:** Low-budget solo builders can generate outsized attention when they frame code as a **live stress test or duel** rather than a dry tutorial.

### Brutal Verdict
**7.5/10 Reference for Distribution & Storytelling (0/10 Direct Web-Agency Relevance).** You shouldn't study Unity horror mechanics for Oddbranch dental sites, but **Ashkan's content framing is gold** for solo founders shipping software (`TweetCleaner`) and building a personal brand behind `oddbranch.xyz`. *(Limitation noted: direct Instagram reel/follower scraping is restricted without login, so exact IG post-by-post view counts and follower counts were not independently verified.)*

### Concrete Lesson Applied to Oddbranch & `TweetCleaner`
- **For `TweetCleaner` Marketing (Steal This Exact Hook Structure):**
  - Instead of *"New AI tweet cleaner tool — clean your timeline fast,"* record an Ashi-style **test/duel video**: *"I let AI audit 1,000 of my old tweets and caught the exact posts that would lose me a client"* or *"Me manually deleting embarrassing tweets vs. TweetCleaner in 30 seconds."*
  - Ship in public as a **mini-arc leading to a concrete launch date** (just like Demo → Full Steam launch on Dec 16).
- **For `oddbranch.xyz` Content / Reels:**
  - Frame website teardowns as visual duels: *"I rebuilt a $200 AI-template dental site vs. a custom human-directed build—watch which one actually feels trustworthy."* This unites **Item 1's buyer trigger** + **Item 3's `$0` craft stack** + **Item 4's high-retention devlog hook**.

---

## Verified Source Bibliography (26+ Live Sources)

### Direct Canonical URLs Verified via Search
1. **MengTo/Skills Repository (GitHub):** https://github.com/MengTo/Skills
2. **MengTo/Skills `no-ai-design-slop` exact path:** `agent-skills/ui/no-ai-design-slop/SKILL.md` (inside https://github.com/MengTo/Skills)
3. **Aura (Meng To's design builder):** https://aura.build
4. **Refero Styles (free `DESIGN.md` & Tailwind v4 tokens):** https://styles.refero.design
5. **Refero Pricing:** https://refero.design/pricing
6. **Mobbin Main:** https://mobbin.com
7. **Mobbin Pricing:** https://mobbin.com/pricing
8. **Awwwards:** https://www.awwwards.com
9. **Cosmos.so:** https://www.cosmos.so
10. **60fps.design:** https://60fps.design
11. **Eloy Benoffi Portfolio:** https://eloyb.design
12. **AshiGameDev YouTube:** https://www.youtube.com/@AshiGameDev
13. **AshiGameDev Instagram:** https://www.instagram.com/ashigamedev/
14. **Awakeness: YALDA Night (Steam Store App ID `4277200`):** https://store.steampowered.com/app/4277200
15. **Awakeness: YALDA Night (SteamDB App ID `4277200`):** https://steamdb.info/app/4277200/ *(verified via SteamDB search index; Demo App ID `4992360`)*

### Additional Verified Industry, Research & Directory Sources (Retrieved via Live Web Search)
16. **925studios.co** — "AI slop" website design signals, trust deficit, typography/gradient homogenization & counter-signals (2026)
17. **studioclose.com** — Dental website conversion benchmarks (2% average vs. 8–12% top-tier), 3-second above-the-fold clarity, CTA friction removal
18. **dentalog.ai** — Designing modern dental websites for dual customers (humans + AI citation engines via structured schema markup)
19. **direction.com** — Dental clinic conversion UX & mobile click-to-call header patterns
20. **forbes.com** & **techcrunch.com** — Coverage of **Harvard Business Review / Stanford Social Media Lab / BetterUp Labs** "Workslop" research (~2-hour cleanup tax, competence & trust erosion)
21. **dev.to**, **prg.sh**, **developersdigest.tech**, **uxdesign.cc** — Technical catalog of AI slop tells (indigo-to-purple Tailwind gradients, bento grids, `Inter` everywhere, em-dash copywriting fingerprints)
22. **rango.design** — The "Swap the Logo" differentiation test for anti-slop brand design
23. **star-history.com**, **explainx.ai**, **bestofai.io**, **typingmind.com**, **skillsdirectory.com**, **ayclaude.com** — `MengTo/Skills` star count (~12k–13.6k+), MIT license, ~90–310+ skill count, `no-ai-design-slop` design rules & safety audit ratings
24. **huntifyai.com**, **thedebrief.ai**, **creatorhome.tw**, **gummble.com**, **lazyweb.com** — Refero Styles (2,000+ styles, free `DESIGN.md` & Tailwind v4 CSS vars, Pro $10/mo annual / $15/mo quarterly / $250 lifetime, 8,000 MCP tool calls/mo)
25. **draftt.app**, **get-spark.io**, **wix.com** — Cosmos.so free tier details (unlimited saves/collections, HEX search, Pinterest/Are.na/Tumblr import, AI-image filter toggle) & Premium pricing (~$8/mo, $72/yr)
26. **gumroad.com** (60fps official storefront), **designtoolmark.com**, **usetools.design**, **everydev.ai** — 60fps pricing verification ($599 Pro Lifetime, $15/mo Pro Sub, $29/mo MCP Sub vs. stale $75 third-party directory listings)
27. **submit.co** — Awwwards standalone submission ($65 one-time) & User Pro bundle ($165/yr) pricing cross-check
28. **404s.design**, **themeplace.pro**, **webflow.com** — Eloy Benoffi (`eloyb.design`) Webflow/GSAP stack & Awwwards Honorable Mention confirmation
