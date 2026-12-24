# Oddbranch v10 — Anti-Slop Visual & Demo Swarm Battle Plan

> **Why v9 Felt Sloppy (Verified Directly From Live Screenshots):**  
> The dev agent rushed to check boxes instead of inspecting visual craft. This plan fixes every single flaw in one coordinated **5-worker `/swarm` blitz** with zero file collisions and strict visual verification before shipping.

---

## 1. Exact Diagnosis of What Is Broken Right Now (v9 Audit)

1. **Hero Right-Pane Mockup Is Severely Clipped:** `public/images/studio-hero-showcase.jpg` is zoomed/cropped by `object-cover` so the visitor's very first impression reads `"rbour Dental"`, `"Harbour Dental"`, `"odern private dentistry afted for care."` with cut-off edges.
2. **Demos Have TRIPLE Stacked Navbars:** `src/app/layout.tsx` renders Oddbranch's floating dark navbar (`[ob.] oddbranch`) on top of `/demos/*`, PLUS a black demo banner, PLUS the demo's own navbar (`Atlas Advisory`). It breaks the illusion completely.
3. **Demos Are Not Real Websites Yet:** `/demos/atlas-studio-rebuild` looks like a sterile gray benchmark widget (`Turn a 5.4-second WordPress site into a 0.6-second client engine` + 4 stat boxes), NOT a full, agency-grade client website someone would happily pay `$2,500–$5,000` for.
4. **Fake Thumbnails Do NOT Match the Live Pages:**
   - Bento tab `Atlas Rebuild` shows a fake drawn card (`"Engineered for high-growth B2B"`) that does NOT match `/demos/atlas-studio-rebuild`.
   - Bento tab `TweetCleaner` shows a fake drawn card (`"3,400 scanned | Local session"`), while `/projects` STILL shows the old **shotgun shooting the Twitter bird** image (`tweetcleaner-hero.png`)!
5. **`/` (Homepage) and `/projects` (`Products & Labs`) Feel Like Two Different Websites:**
   - Homepage sells polished clinics/B2B websites + clean booking flows.
   - Click `Labs` (`/projects`) and you immediately get hit with the shotgun Twitter bird, a dark hallway YouTube subtitle screenshot (`"That phone could answer the first question."`), an anime girl dashboard (`Nobume / Times Up!`), and heavy dev jargon (`Shipped Chrome Manifest V3 extension (v2.5.3)`, `full-stack R&D`).
6. **UI Polish Bugs:**
   - Navbar active state stays stuck highlighting `Pricing` in yellow even while scrolled down on `Start a project.` (`#contact`).
   - `/api/brief` still needs `WEB3FORMS_ACCESS_KEY` (or `RESEND_API_KEY`) in Vercel env vars so briefs actually land in `hello@oddbranch.xyz`.

---

## 2. Optimal Timing & Quota Play (From Your Usage Meter)

- **Right Now:** Gemini 5h limit resets in **~42 min**, Weekly limit resets in **~1h 14m**. Claude/GPT 5h limit is **100% left** (Weekly 50% left).
- **Best Move:**
  - **Wait ~45–75 minutes** until **both** Gemini 5h and Weekly reset to **100%**, OR fire `/swarm` right now using Claude/GPT for the coordinator/copy workers and Gemini after reset for heavy frontend + Playwright visual loops.
  - While waiting (~5 minutes of your own time): finish **Zoho DNS Mapping** (`MX/SPF/DKIM/DMARC`) + rename `hello@oddbranch.xyz` display name to `Oddbranch` + grab your free Access Key at `https://web3forms.com/#start` for `hello@oddbranch.xyz` so the QA worker can test real inbox delivery at the end of the swarm!

---

## 3. Copy-Paste `/swarm` Master Prompt (Fire This in a Fresh `/swarm` Session)

```text
/swarm

We are executing the Oddbranch v10 Anti-Slop Rebuild in `c:\Dev\New-Project-Init` (Next.js App Router + Tailwind CSS v4).
Read `node_modules/next/dist/docs/` before writing any Next.js code, and read these reference specs first:
- C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\oddbranch_v10_swarm_battle_plan.md
- C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\oddbranch_writing_agent_handoff.md

NON-NEGOTIABLE QUALITY BAR (REJECT ANY WORKER OUTPUT THAT FAILS THESE):
1. ZERO fake/mismatched SVG thumbnails. Every thumbnail on `/` and `/projects` MUST be a REAL screenshot captured via headless Chrome/Playwright from the actual live route or live product, so what the user sees on the card is 100% identical to what opens when clicked.
2. ZERO clipped text anywhere (especially Hero right pane — never cut off words like "rbour Dental").
3. ZERO double/triple navbars on `/demos/*`. Hide Oddbranch's main `StudioHeader` on all `/demos/*` routes and show ONLY a subtle, unobtrusive floating pill at bottom-left (`Concept demo by Oddbranch · ← Back to oddbranch.xyz`).
4. BOTH demos (`/demos/harbour-dental` and `/demos/atlas-studio-rebuild`) must look and feel like REAL, full-page, $4,000 bespoke client websites (editorial typography, balanced whitespace, real interactive sections, mobile-responsive, distinct brand identity per demo — NOT gray developer widgets).
5. UNIFY `/` and `/projects` visually and tonally: DELETE/REPLACE all off-brand visuals (`tweetcleaner-hero.png` shotgun bird, `playtime-home.png` anime girl, dark subtitle frame `swara-overview-poster.jpg`) across the entire site with clean, consistent product captures.
6. CONSUMER-FIRST COPY EVERYWHERE: Zero developer jargon (`Chrome MV3`, `full-stack R&D`, `shipped`, `staging link`) on `/` or `/projects` cards. Keep brand strictly `Oddbranch` (1 word) and contact `hello@oddbranch.xyz`.

SPAWN THESE 5 WORKERS WITH STRICT EXCLUSIVE FILE OWNERSHIP (ZERO MERGE CONFLICTS):

1. `demo-harbour` (Owns ONLY `src/app/demos/harbour-dental/**` and `src/components/demos/harbour/**`):
   - Build a complete, luxury-editorial private dental clinic website ("Harbour Dental — Sydney / Perth Private Care") that feels 100% real (inspired by calm high-craft hospitality/clinic sites like raw.london aesthetic, warm ivory/stone/forest-charcoal palette, crisp serif+sans pairing or refined Plus Jakarta Sans editorial hierarchy).
   - Must include: clean single-row clinic header, full editorial hero with instant "Book an appointment" flow, Services/Treatments grid with transparent pricing, Meet the Clinicians / Clinic Trust strip, a WORKING interactive 3-step online booking widget (Choose treatment -> Choose practitioner & real time slot -> Instant confirmation summary), patient FAQ, and clinic footer.
   - Include ONLY a small floating bottom-left pill: `Concept demo by Oddbranch · ← Back`. No Oddbranch top navbar.

2. `demo-atlas` (Owns ONLY `src/app/demos/atlas-studio-rebuild/**` and `src/components/demos/atlas/**`):
   - Completely rebuild `/demos/atlas-studio-rebuild` from a gray stat widget into a REAL, full-page high-trust B2B Advisory / Architecture Consultancy website ("Atlas Advisory — Strategic Operations & Growth").
   - Give it a distinct, authoritative editorial identity (crisp dark-ink/warm-stone palette, real full-width hero, client outcomes/metrics strip, Services & Case Insights grid).
   - Integrate TWO killer interactive proof modules naturally inside the real website:
     (a) A clean "Speed Rebuild Comparison" section (Before Legacy WordPress 5.4s vs After Oddbranch 0.6s) with interactive toggle, AND
     (b) A working 60-second Interactive Project Scope Estimator that outputs an instant ballpark range + timeline.
   - Include ONLY a small floating bottom-left pill: `Concept demo by Oddbranch · ← Back`. No Oddbranch top navbar.

3. `copy-consumer` (Owns ONLY `src/data/studio.ts`, `src/data/seo-pages.ts`, and text-only copy updates in `src/app/founding-slot/page.tsx` and `src/app/projects/page.tsx`):
   - Rewrite ALL customer-facing copy on `/` and `/projects` to pass the 5-Second Non-Technical Buyer Test (Readability Grade 6-8, zero dev jargon, zero AI slop).
   - Unify the relationship between Homepage Work, Live Demos, and Real Products (`TweetCleaner`, `Swara`, `Playtime Tracker`) so visitors clearly understand:
     - **Live Website Concept Demos** (interactive full sites you can click through right now: Harbour Dental & Atlas Advisory)
     - **Shipped Products Built by Oddbranch** (real software we built & maintain in the wild: TweetCleaner, Swara, Playtime Tracker)
   - Never break existing Technical SEO/AEO invariants (canonical slugs, link-free AEO answer capsules on `/services/*`, `/compare/*`, `/tweetcleaner/*`, zero-JS SSR).

4. `site-shell-and-media` (Runs Stage 1 immediately for layout/header fixes, then Stage 2 right after `demo-harbour` & `demo-atlas` finish; Owns `src/app/layout.tsx`, `src/components/layout/StudioHeader.tsx`, `src/components/sections/KineticHero.tsx`, `src/components/sections/StudioBento.tsx`, `src/components/sections/FeaturedWorkStack.tsx`, `src/components/projects/ProjectsCatalog.tsx`, and `public/images/**`):
   - Stage 1:
     - Make `StudioHeader` automatically hidden on `/demos/*` routes (via a small client path wrapper or Next.js Route Groups) so demos have ZERO Oddbranch top navbar.
     - Fix `StudioHeader` active nav highlight bug (currently stuck highlighting `Pricing` when scrolled to `#contact` — highlight should clear or follow `#contact` cleanly).
     - Audit `ProjectsCatalog.tsx` and `FeaturedWorkStack.tsx` to remove any reference to `tweetcleaner-hero.png` (shotgun bird), `playtime-home.png` (anime girl), and `swara-overview-poster.jpg` (dark hallway subtitle).
   - Stage 2 (once `demo-harbour` and `demo-atlas` are ready):
     - Boot local Next.js dev/prod server and use Playwright/headless Chrome to capture REAL, razor-sharp 1440x900 screenshots of:
       1. `/demos/harbour-dental` -> save to `public/images/demo-harbour-real.png` (used in Hero showcase AND Bento tab AND Work card!)
       2. `/demos/atlas-studio-rebuild` -> save to `public/images/demo-atlas-real.png` (used in Bento tab AND Work card!)
       3. Real clean UI screenshot of `https://tweetcleaner.oddbranch.xyz/` (hero/interface crop WITHOUT any shotgun/bird!) -> `public/images/tweetcleaner-real-ui.png`
       4. Clean non-anime UI view for Playtime Tracker (or capture `https://playtime-site-six.vercel.app/` component playground without anime artwork) -> `public/images/playtime-real-ui.png`
       5. Clean Swara visual (`swara-hero.png` or clean high-contrast framing without dark subtitle text).
     - Rebuild the Hero right-pane visual container in `KineticHero.tsx` so the real Harbour Dental (or layered desktop+mobile device frame of Harbour Dental + Atlas) fits with **ZERO text clipping** at 1440px, 1280px, 1024px, and 390px mobile!

5. `qa-and-deploy` (Verification & Release Gate — runs after all 4 workers land):
   - Run `npm run build` and verify zero TypeScript/Next.js errors.
   - Boot the built app and inspect EVERY key route in real headless browser at BOTH `1440x900` desktop AND `390x844` mobile, saving verification screenshots:
     - `/` (Hero, Bento all 3 tabs, Services, Work, Pricing, Contact form)
     - `/demos/harbour-dental` (test clicking through all 3 booking steps!)
     - `/demos/atlas-studio-rebuild` (test Before/After toggle + 60s Estimator!)
     - `/projects` (verify ZERO shotgun bird, ZERO anime girl, ZERO dark subtitle frame, ZERO dev jargon!)
   - Check console errors = 0, page errors = 0, broken images = 0, clipped Hero text = 0, double navbars on demos = 0, navbar active highlight accurate when scrolled to `#contact`.
   - Report back with before/after verification proof and await founder's Web3Forms/Resend key + Git commit green light.
```

---

## 4. Your Own 5-Minute Checklist (Do While Waiting for Reset)

Only you can click these 2 things — once you do them, Oddbranch is 100% live and revenue-ready:

1. **Zoho Mail (`~3 min`):**
   - Rename `hello@oddbranch.xyz` display name: `Oddbranch Studio` → **`Oddbranch`**.
   - Click **DNS Mapping** in Zoho's left sidebar and add the `MX`, `SPF`, `DKIM`, and `DMARC` records in NamesLink until all show green checkmarks.
2. **Unlock `/api/brief` (`~2 min`):**
   - Go to `https://web3forms.com/#start`, enter `hello@oddbranch.xyz`, copy the free **Access Key**, and paste it into the Swarm (or Vercel → Project Settings → Environment Variables → `WEB3FORMS_ACCESS_KEY`) so every brief submitted on `oddbranch.xyz` hits your Zoho inbox immediately.
