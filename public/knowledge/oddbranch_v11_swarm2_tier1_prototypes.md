# Oddbranch v11 — Swarm #2 Prompt (Tier-1 LA/NYC/London Sellable Prototypes)

> [!WARNING]
> **DO NOT RUN THIS WHILE SWARM #1 (v10) IS STILL RUNNING.**  
> Both swarms touch `c:\Dev\New-Project-Init`. Let Swarm #1 finish cleanly, do a quick 30-second visual sanity check + `git commit` checkpoint (`"chore: v10 anti-slop baseline"`), and **THEN** paste the prompt below into a fresh `/swarm` session.

---

## Pre-Flight Checklist (30 Seconds Between Swarm #1 and Swarm #2)

1. Confirm Swarm #1 (`qa-and-deploy`) reports `npm run build` green + 0 clipped Hero text + 0 double navbars.
2. Run 1 clean Git commit checkpoint so Swarm #2 starts from a clean working tree (easy rollback if anything goes sideways).
3. Copy-paste the prompt below into a new `/swarm` session!

---

## Copy-Paste `/swarm` #2 Master Prompt (v11 — Tier-1 Industry Prototypes)

```text
/swarm

We are executing Oddbranch v11 (Swarm #2): Building Tier-1 LA/NYC/London-grade Sellable Industry Prototypes inside `c:\Dev\New-Project-Init` (Next.js App Router + Tailwind CSS v4).

FIRST, read `node_modules/next/dist/docs/` before writing any Next.js code, and read our verified 71-site Tier-1 benchmark research:
- Master Playbook: C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\oddbranch_tier1_benchmark_and_prototype_playbook.md
- Dental LA/NYC & London:
  - C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\scratch\tier1\01_dentist_la_ny.md
  - C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\scratch\tier1\02_dentist_london.md
- Auto Repair / Bengkel LA/NYC & London:
  - C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\scratch\tier1\03_auto_la_ny.md
  - C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\scratch\tier1\04_auto_london.md
- Physio / Sports Rehab LA/NYC/London:
  - C:\Users\Lenovo\.gemini\antigravity\brain\69cd2839-8cc0-4ddc-96a8-8d8460a17f59\scratch\tier1\06_physio_chiro_rehab.md

NON-NEGOTIABLE STANDARDS (SAME ANTI-SLOP BAR AS v10):
1. ZERO Oddbranch main `StudioHeader` on any `/demos/*` page — ONLY a subtle floating bottom-left pill (`Concept build by Oddbranch · ← Back to oddbranch.xyz`).
2. Every demo MUST look like a real, full-page $4,000+ custom client website from LA, NYC, or London (bespoke color system, crisp typography, working interactive widgets, realistic realistic-length copy, mobile-perfect) — NEVER a sterile gray widget or generic Tailwind template.
3. ZERO fake/mismatched thumbnails: every image representing a demo on `/` or `/projects` MUST be a REAL 1440x900 Playwright screenshot captured directly from the live built route.
4. Consumer-first plain English everywhere — zero developer jargon (`MV3`, `staging link`, `full-stack R&D`) on customer-facing surfaces. Brand = `Oddbranch` (1 word), Email = `hello@oddbranch.xyz`.

SPAWN THESE 5 WORKERS WITH EXCLUSIVE FILE OWNERSHIP (ZERO MERGE CONFLICTS):

1. `proto-apexwerk-auto` (Owns ONLY `src/app/demos/apexwerk-auto/**` and `src/components/demos/apexwerk/**`):
   - Build Oddbranch's flagship Tier-1 Independent Euro/EV & Detailing Workshop (Bengkel) prototype at `/demos/apexwerk-auto` ("APEXWERK Atelier & Diagnostics"), directly implementing the LA/NYC/London winners (`HOUSE Automotive`, `Bay Diagnostic`, `ALSET Auto`, `Volks Autos`, `Topaz Detailing` from `03_auto_la_ny.md` & `04_auto_london.md`).
   - Aesthetic: Dark-carbon & brushed-titanium precision workshop/atelier visual identity (sharply distinct from Harbour Dental's warm ivory palette).
   - Required sections (8 complete sections):
     1. Sticky Utility & Workshop Status Header (`Next Bay Slot: Today 14:30` · `4.9★ · 640+ Verified Owners` · Click-to-Call · `Get Instant Quote`).
     2. Editorial Hero: `"Main-dealer precision. Independent transparency."` + 30%–45% below dealership & warranty-safe OEM servicing promise + dual CTAs (`Estimate Service / PPF` + `Book Bay in 60s`).
     3. OEM & Accreditation Strip (Porsche, BMW M, Mercedes-AMG, Audi RS, Tesla/EV + ASE/IMI/OEM Diagnostics `PIWIS · ISTA · XENTRY` + `3-Year / 36k Warranty`).
     4. **Signature 15-Second Sales Widget — Dual-Mode Vehicle Configurator & 60s Bay Booker**:
        - Mode toggle: `Mechanical & EV Care` vs. `PPF & Ceramic Studio`.
        - Instant Reg-Plate input (with 1-click presets: `Porsche 911`, `BMW M3`, `Range Rover`, `Tesla Model Y`).
        - Live dynamic quote showing: **APEXWERK Price vs. Main Dealer Est.** + **Savings Badge** + interactive **0% 4-Month Split-Pay Toggle** + Logistics picker (`Drop-off` / `Courtesy EV` / `Free Local Collection`) -> instant confirmation state!
     5. **Interactive "Zero-Surprise" Digital Video Inspection (DVI) Mobile Showcase**: clickable 3-tab phone preview (`Passed — Green`, `Monitor — Amber`, `Action Needed — Red`) proving `"See what our master tech sees & approve via text before we turn a wrench"`.
     6. Main Dealer vs. APEXWERK Transparent Comparison Table (Labor rate, OEM parts, Warranty safety, Courtesy car, Video proof).
     7. Vehicle-Tagged Owner Reviews (e.g., `2023 Porsche 911 Carrera S — Annual Service + Front PPF`) + Local SEO Marque Silo Preview links.
     8. Multi-Bay Footer with `AutoRepair` JSON-LD schema + floating bottom-left pill (`Concept build by Oddbranch · ← Back`).

2. `upgrade-harbour-tier1` (Owns ONLY `src/app/demos/harbour-dental/**` and `src/components/demos/harbour/**`):
   - Upgrade `/demos/harbour-dental` (built in Swarm #1) to full Tier-1 LA & London standard modeled on `Tend`, `Rüh Dental`, `Bespoke Smile`, and `Apa Aesthetic` (`01_dentist_la_ny.md` & `02_dentist_london.md`).
   - Preserve what works visually in v10, and add/refine these high-converting Tier-1 modules:
     - **Signature 15-Second Smile Goal & 0% Finance Estimator**: pick goal (`Porcelain Veneers`, `Composite Bonding`, `Invisalign`, `Dental Implants`, `Airflow Hygiene`) -> interactive teeth/tier slider -> live toggle between `Pay Upfront`, `12–24 Mo @ 0% APR`, and `Care Membership (-20%)` -> 1-click button that pre-fills the booking drawer!
     - **Dual-Speed Conversion Drawer**: toggle between `Book In-Clinic 3D Scan Slot` OR `Free Virtual Smile Check (Upload 2 Photos, Reply in 48h)`.
     - **Transparent Standard vs. Member Fee Snapshot** + **Named Clinician E-E-A-T Cards** (realistic practitioner credentials & registration badges) + `Dentist` JSON-LD schema.
   - Verify zero clipped text, luxury hospitality calm, and floating bottom-left Oddbranch pill only.

3. `proto-kinetica-physio` (Owns ONLY `src/app/demos/kinetica-physio/**` and `src/components/demos/kinetica/**`):
   - Build a crisp 3rd Tier-1 showcase prototype at `/demos/kinetica-physio` ("Kinetica Clinical — Evidence-Led Physiotherapy, Osteopathy & Sports Rehab"), modeled on `Myodetox`, `Pure Sports Medicine`, `Six Physio`, and `Complete Physio` (`06_physio_chiro_rehab.md`).
   - Aesthetic: Warm architectural athletic-studio palette (clean alabaster/charcoal/sage-lime accents — zero hospital blue).
   - Required signature modules:
     - Hero with `"Direct Access — No GP Referral Needed"` + `60-Min 1-on-1 Guarantee` + dual CTAs (`Book Assessment` + `Free 15-Min Triage Call`).
     - **Signature 15-Second Widget — 30-Second Injury & Specialist Matcher**: Step 1 Body Area (`Lower Back`, `Knee / ACL`, `Shoulder`, `Running / Foot`) -> Step 2 Timeline (`Acute`, `Nagging >4 wks`, `Post-Op`, `Performance`) -> Step 3 Funding (`Self-Pay` vs `Private Insurance — shows instant Bupa/AXA/PPO pre-auth code & Verify Benefits micro-form`) -> Recommends exact appointment SKU + matched clinician + next available slot!
     - Clinician Specialty Cards + Transparent Fee & Insurer Strip + `Physiotherapy` JSON-LD schema + floating bottom-left Oddbranch pill only.

4. `showcase-integrator` (Runs AFTER Workers 1, 2, 3 finish; Owns `src/data/studio.ts`, `src/components/sections/StudioBento.tsx`, `src/components/sections/FeaturedWorkStack.tsx`, `src/components/projects/ProjectsCatalog.tsx`, `src/app/sitemap.ts`, and `public/images/demo-*.png`):
   - Boot the local server and run Playwright/headless Chrome to capture REAL 1440x900 crisp screenshots of:
     - `/demos/harbour-dental` -> `public/images/demo-harbour-real.png`
     - `/demos/apexwerk-auto` -> `public/images/demo-apexwerk-real.png`
     - `/demos/kinetica-physio` -> `public/images/demo-kinetica-real.png`
   - Update Homepage Bento & `#work` so Oddbranch's **3 Core Money Pillars** sit front and center:
     1. **Harbour Dental** (`/demos/harbour-dental` — Dental Clinic & 0% Finance Booking Prototype)
     2. **APEXWERK Atelier** (`/demos/apexwerk-auto` — Auto Specialist & PPF Instant Quote Prototype)
     3. **TweetCleaner by Oddbranch** (Live Published Chrome Extension)
   - Update `/projects` with clean category tabs separating:
     - **Live Industry Demos** (`Harbour Dental`, `APEXWERK Atelier`, `Kinetica Clinical`, `Atlas Advisory Rebuild`)
     - **Shipped Products** (`TweetCleaner`, `Swara`, `Playtime Tracker`)
   - Add `/demos/apexwerk-auto` and `/demos/kinetica-physio` to `src/app/sitemap.ts` (keep `robots` & SEO clean).

5. `qa-verify-v11` (Final Gate — runs after `showcase-integrator`):
   - Run `npm run build` and verify zero TypeScript/ESLint/Next.js errors.
   - Inspect EVERY route in real headless Chrome at BOTH `1440x900` desktop AND `390x844` mobile:
     - `/` (verify Hero, Bento all 3 tabs match their live pages 100%, zero clipped text)
     - `/demos/apexwerk-auto` (click through Mechanical vs PPF toggle, Reg-Plate preset, 0% Split-Pay toggle, DVI 3-tab preview, and booking confirmation!)
     - `/demos/harbour-dental` (click through Smile Estimator slider, 0% APR toggle, Virtual Smile Check vs Live Slot booking!)
     - `/demos/kinetica-physio` (click through Injury Matcher 3 steps + Insurance pre-auth output!)
     - `/projects` (verify clean separation of Live Industry Demos vs Shipped Products, zero off-brand images, zero dev jargon!)
   - Report back with verification proof (0 console errors, 0 page errors, 0 broken images, 0 double navbars) and await founder green light to commit & deploy to Vercel.
```
