# Oddbranch — Operational Battle Pack (Pixel-Verified Visual Fixes + 27 Hot Leads + Calibrated Game Plan)

> **Built Directly From:** Live `1440×900` visual inspection of `oddbranch.xyz` & `marlow-dental.pages.dev` + **27 live-verified broken-site / no-website hot leads** (AU, NZ, SG) + **111-source research** + full `Oddbranch Board` sync (**2026-12-19**).  
> **Full 27-Lead Sheets (All Contacts & Ready-to-Send Messages):**
> - **10 Hot Independent Dentists (AU/NZ/SG):** [01_hot_dentists_au_nz_sg.md](/knowledge/scratch/hot_leads/01_hot_dentists_au_nz_sg.md)
> - **10 Hot Independent Euro/PPF Auto Shops (AU/NZ/SG):** [02_hot_auto_ppf_au_nz_sg.md](/knowledge/scratch/hot_leads/02_hot_auto_ppf_au_nz_sg.md)
> - **7 High-Review Broken-SSL / Dead-DNS / No-Website Gems:** [03_hot_no_website_or_dated_gems.md](/knowledge/scratch/hot_leads/03_hot_no_website_or_dated_gems.md)

---

## PART 1 — Pixel-Verified Visual Fix Brief (Copy-Paste Straight to Dev Agent)

These are **actual pixel bugs observed directly in `1440×900` screenshots** (NOT guesses from text logs). Paste this block straight into your Dev Agent tomorrow morning (~15–20 min total fix):

```text
VISUAL QA FIX BRIEF (Observed directly in live 1440x900 desktop screenshots — fix these exact pixel bugs cleanly):

=== 1. C:\Dev\marlow-dental (https://marlow-dental.pages.dev) ===
Overall aesthetic is strong, fix these 4 concrete visual/UX bugs immediately:
1. HERO RIGHT-BOTTOM CONTRAST: In the hero section, the bottom-right subcopy ("Warm-water Swiss Airflow cleanings...") and "Book an appointment -> / See pricing" controls sit too dark/faded over the dark brown photo background. Make the subcopy crisp white (#FFFFFF / 90%+) and the primary terracotta button vivid (#DC5236 with pure white text) + clear white "See pricing" link.
2. STICKY HEADER CONTRAST & COLLISION ON SCROLL:
   - Over the light cream #treatments band, the left nav links ("Treatments", "Care Plan", "Team", "Studios") render near-white and become completely invisible.
   - Over the dark forest band, the transparent "MARLOW" header collides directly on top of the "No surprise bills" heading.
   - FIX: Once scrolled past the hero, apply a solid/frosted cream bar (`bg-[#FAF7F2]/95 backdrop-blur-md border-b border-black/8`) with dark ink (`#181818`) for BOTH the "MARLOW" logo and all 4 nav links so it never disappears and never collides with body copy.
3. TREATMENT TABS ORPHAN WRAP: At 1440px, the 4 pills ("Cleanings", "Whitening", "Clear Aligners", "Natural Veneers") wrap "Natural Veneers" onto line 2. Keep all 4 on ONE clean horizontal row (`flex-nowrap whitespace-nowrap` + slightly tighter horizontal padding).
4. BOOKING DRAWER TRIGGER CHECK: Verify clicking "Book now" (header), "Book an appointment" (hero), and "Book here ->" (SoHo/West Village cards) reliably opens the 3-step slide-over Booking Drawer with zero console errors.
Deploy to Cloudflare Pages (`marlow-dental.pages.dev`) and commit clean checkpoint.

=== 2. C:\Dev\New-Project-Init (https://oddbranch.xyz) ===
Fix these 4 concrete visual bugs observed on live screenshots:
1. NAVBAR ROLLING TEXT CLIPPED IN HALF: Active/hovered nav items ("Services", "Pricing") inside `StudioHeader.tsx` get vertically chopped in half mid-scroll. Remove the fragile vertical roll-swap clipping or fix line-height/overflow so nav labels are always 100% legible and never cut off.
2. PORTFOLIO DISCONNECT + STALE BRANDING:
   - `tweetcleaner-real-ui.png` still shows old "oddbranch studio." in the top-left of the captured frame -> crop/clean or swap so it matches 1-word "oddbranch".
   - In Studio Bento, Swara's 2-line description clips mid-word ("cell towers go dow...") -> tighten copy by 3 words so it fits cleanly without awkward ellipsis.
   - Add a clear link/card pointing to our live clinic prototype (`https://marlow-dental.pages.dev`) so dental/business buyers visiting oddbranch.xyz see real website design proof, not just Chrome/Android tools.
   - Fix `GET /videos/swara-overview-preview.mp4` abort noise if preloading triggers cancelled range requests.
3. MAGNET GRID BLOBS: In the bottom-right Bento card ("Easy on every screen"), reduce max dot radius/clustering in `MagnetGrid` so black circles don't clump into ugly blobs behind the "Oddbranch" badge.
4. TRIM PRICING PARAGRAPH WALL: Shorten the 4-line paragraph inside "Founding Build Sprint" card to 2 crisp scannable lines (less wall of text, easier for human eyes).
Verify via Vercel Cloud deploy (zero heavy local next build per SOP) and commit clean checkpoint.
```

---

## PART 2 — Top 10 "Drop-Dead Easiest Closes" (Ready to Message Tomorrow!)

All 10 below are **100% real, live-verified AU/NZ/SG businesses** whose current websites have **embarrassing, undeniable, live bugs** right now. Pick any 5 tomorrow and send straight from `hello@oddbranch.xyz`, WhatsApp, or Instagram DM!

### Group A — 5 Highest-Leverage Auto / PPF / Broken-Site Gems (Fastest Owner Access!)

| # | Business & City | Verified Contact | Undeniable Live Flaw | Copy-Paste Message (Pre-Sell + `\$350–\$450` Founding 50/50) |
|---|---|---|---|---|
| **1** | **Detail Lab** *(Singapore — Swissvax Supercar Detailing)* | WhatsApp `+65 9844 8533` · `ben@detaillab.com.sg` | **Expired SSL cert (`SEC_E_CERT_EXPIRED`)**, browser tab says **`Detail Lab 2016`**, garbled UTF-8 text | *"Hey Ben, saw drivers on Sgcarmart/Reddit praising your Swissvax work at Kaki Bukit. Quick heads-up—`detaillab.com.sg` throws an expired SSL warning right now and still says 'Detail Lab 2016' in the tab. Normally I charge \$1,500 for a custom shop site, but I have a \$350–\$450 founding slot (50/50 split) and can put together a clean 1-page live preview with your photos this week. Worth a quick look?"* |
| **2** | **KD Auto Detailing** *(Adelaide, AU — 300+ 5.0★ Reviews!)* | `kd.autodetailing8@gmail.com` · WA `+61 419 766 389` | **Primary domain DNS is completely dead** + Linktree returns **404** despite 300+ 5.0★ reviews | *"Hi team, huge congrats on 5.0 stars across 300+ reviews in Gilles Plains—that's rare for ceramic & PPF. Tried checking `kdautodetailingadelaide.com.au` today and the domain doesn't resolve at all, and your Linktree hits 404. Normally I charge \$1,500 for a full build, but I've got a \$350–\$450 founding slot (50/50 split) and can mock up a live 1-page preview showcasing your 300+ reviews this week. Interested?"* |
| **3** | **Protouch** *(Auckland, NZ — PPF & Wraps)* | IG `@protouchautoservice` · `ProtouchNZ@hotmail.com` | **Click-to-call button dials `+61` (Australia) instead of `+64` (NZ)!** + 975KB Wix © 2018 | *"Hey Protouch team! Love your wrap & PPF work on IG—checked `protouch.net.nz` on mobile and spotted a bug: your Call button dials `+61` (Australia) instead of `+64` (NZ), so mobile leads can't ring you from the button. I'm Nathanael from Oddbranch—normally \$1,500, running a \$350 founding sprint (50/50) to rebuild your PPF quote page with working mobile booking. Want me to put together a quick live preview this week?"* |
| **4** | **WRAPPD / Revolution Detail** *(Brisbane, AU — PPF & Wraps)* | IG `@revolution_detailau` · `wrappdstudio@outlook.com` | Local PPF site accidentally shows a **Shopify free-shipping cart bar & Afghanistan currency picker** + empty H1 | *"Hey team, saw your PPF work on IG and checked `revolutiondetail.com.au`—heads-up, it's showing a Shopify free-shipping cart bar and an Afghanistan currency selector on a local Brisbane PPF site. Normally I charge \$1,500, but I'm opening a \$350–\$450 founding slot (50/50 split) to rebuild it into a fast PPF quote site tested on your phone before launch. Open to a quick live preview this week?"* |
| **5** | **889 Car Servicing** *(Singapore — BMW & Euro Specialist)* | `carservicing889@singnet.com.sg` · `+65 9662 1885` | **No mobile viewport tag (14-table 2000s HTML!)**, 0 forms, no tap-to-call | *"Hi 889 Car Servicing team, saw your BMW awards and 20+ years at Kaki Bukit, then opened `889carservicing.com.sg` on my phone—it loads as a tiny desktop table page with no tap-to-call or booking form. Normally I charge \$1,500, but I'm offering a \$400 founding sprint (50/50) for a fast mobile BMW/Euro booking page you test on your phone before paying the second half. Want a quick preview?"* |

### Group B — 5 Highest-Leverage Independent Dentists (Paired With Fixed `Marlow Dental`!)

| # | Clinic & City | Verified Contact | Undeniable Live Flaw | Copy-Paste Message (Email / IG / WhatsApp) |
|---|---|---|---|---|
| **6** | **Royal Oak Dental Centre** *(Auckland, NZ)* | `reception@royaloakdental.co.nz` | Social icons link to **`wordpress@example.com` & `/tags/wordcamp/`**; Book Now goes to reCAPTCHA form | *"Hi Dr. Swati, Dr. Lee & team—quick heads-up on `royaloakdental.co.nz`: the footer icons currently link to `wordpress@example.com` and WordCamp tags, and 'Book Now' drops patients onto a reCAPTCHA contact form instead of appointment slots. Normally I charge \$1,500, but I'm opening a \$450 founding slot (50/50 split) to build a calm mobile clinic site (like `marlow-dental.pages.dev`) with real online booking. Want a quick preview with Royal Oak's details?"* |
| **7** | **Pang & Ng Dental Surgery** *(Singapore — 2 Branches)* | `info@pangngdental.com` · WA (Hougang/Bishan) | `Call Us` links to broken **`/blank`**; **`tel:+65` missing the phone digits**; `"Dental FIllings"` typo | *"Hi Pang & Ng team, quick heads-up on `pangngdental.com`—your 'Call Us' button currently links to `/blank`, the `tel:+65` link is missing the rest of the number, and there's no quick mobile slot booking for Hougang/Bishan patients. Normally \$1,500, I'm offering a \$450 founding slot (50/50 split) to build a fast mobile site (similar to `marlow-dental.pages.dev`). Happy to send a 1-page preview for your clinic this week—interested?"* |
| **8** | **South Fremantle Family Dental** *(Perth, AU)* | `info@southfremantledental.com.au` | **`Copyright 2014` footer**, 2 conflicting phone numbers, zero online booking | *"Hi Dr. Deodhar & team, noticed `southfremantledental.com.au` still shows a 2014 copyright footer, two different phone numbers, and no online booking for after-hours patients. Normally I charge \$1,500, but I have a \$450 founding slot (50/50 split) open to build a clean mobile clinic site like `marlow-dental.pages.dev` in 7 days—you test it on your phone before paying the second half. Worth a quick preview?"* |
| **9** | **Pellew Dental & Implant Centre** *(Adelaide, AU)* | `reception@pellewdental.com.au` | Header phone links to dead **`#`**; broken `{URL}` share tokens; zero online booking | *"Hi Pellew Dental team, quick heads-up on `pellewdental.com.au`: tapping the header phone number goes to a dead `#` link, and there's no self-serve online booking for implant/prosthodontic consultations. Normally \$1,500, I'm offering a \$450 founding slot (50/50) for a fast mobile upgrade like `marlow-dental.pages.dev`. Happy to mock up a quick preview for your St Peters clinic this week—interested?"* |
| **10** | **Tay Dental Surgery** *(Singapore — Bukit Timah)* | IG `@taydentalsurgery` · WA `+65 8031 1938` | Hostinger AI Builder leftover nav (**`Projects / Careers / Events`**); `Since 1977` vs `Since 1997` mismatch | *"Hi Tay Dental team! Quick heads-up on `taydental.com`—it still has leftover builder menu tabs (`Projects / Careers / Events`) and lists both 'Since 1977' and 'Since 1997'. Normally I charge \$1,500, but I'm offering a \$400 founding slot (50/50) to rebuild it into a clean, trustworthy mobile clinic site like `marlow-dental.pages.dev`. Open to seeing a quick preview this week?"* |

*(Plus **17 more verified leads** waiting in the 3 linked sheets above—including `Gilly General Auto Perth` 110+ 4.8★ Facebook-only, `Reflect Auto Grooming SG` Carousell-only, `Mates Rates Detailing Brisbane` dead SSL/DNS, `Dianella Family Dental Perth` broken `tel:(08)`, `Wellington Dental NZ` IG pointing to `instagram.com/squarespace`, and `Btuned Brisbane` 404 `/our-services`!)*

---

## PART 3 — Hard "OK vs. NOT OK" Operating Rules (No Fluff, Pure Math)

| Decision | Verdict | Why |
|---|---|---|
| **Pre-sell / semi-bluff (*"I can send a live preview with your photos this week"*)** | ✅ **OK!** | Works cleanly because you only build the 30-min custom preview AFTER they reply YES (using `marlow-dental` or a clean 1-page shop template on Cloudflare Pages). Just never lie about having already finished a custom build if they demand a link *right this second*. |
| **Anchor `\$1,500` → Founding Sprint `\$250–\$500` (50/50 split) for Clients #1–#2** | ✅ **OK!** | Getting Client #1 paid & live (`\$175–\$250` DP cleared) beats `$0` waiting for `$1,500`. Raise to `\$950` after Client #2 and `\$1,800–\$3,200` with modular add-ons after Client #4. |
| **Hosting client sites on Cloudflare Pages (`\$0/mo` commercial)** + optional **`\$95–\$195/mo` Care Plan** | ✅ **OK!** | 100% legal commercial static hosting (`\$0` cost to you, unlimited bandwidth). Sell Care Plans honestly for updates/QA/monitoring—never lie that `$0` hosting costs `$100`. |
| **Offering `\$10` Gumroad discount for a 5-star review** | ❌ **NOT OK!** | Violates Chrome Web Store Spam & Abuse policy (**permanent extension & Google Dev ban**) + US FTC 16 CFR Part 465 (`\$53,088`/violation). Keep review prompts strictly neutral & un-gated. |
| **Hosting paid client sites on Vercel Hobby (`\$0`)** | ❌ **NOT OK!** | Strictly banned by Vercel Hobby TOS (and grants AI training rights). Use Cloudflare Pages for static/Vite, or put Vercel Pro (`\$20/mo`) on the client's own card. |
| **Using Wise Business Indonesia to receive client USD/EUR** | ❌ **NOT OK!** | Wise Business ID is send-only. Use **Grey.co** (USD/EUR/GBP) + **Payoneer** (AUD/USD) → **Bank Jago IDR** (or Upwork Direct Contracts escrow if Client #1 hesitates). |
| **Building 2 more prototypes before messaging these 27 broken-site leads** | ❌ **NOT OK!** | Fixing `marlow-dental` takes 15 minutes; messaging 5–10 of these broken-site leads tomorrow gets real market truth immediately. |

---

## PART 4 — Calibrated Game Plan (Tomorrow-First + Days 2–5)

### **TOMORROW (Day 1 — Concrete, Max 90 Min, Zero Overthinking)**
1. **Fix Real Visual Bugs (~15 min your time → delegate to Dev Agent):**
   - Paste **Part 1** above directly to your Dev Agent to fix the 4 real pixel bugs on `marlow-dental.pages.dev` & 4 real pixel bugs on `oddbranch.xyz`, deploy both, and commit both repos cleanly.
2. **Ship & Freeze TweetCleaner `v2.6.1` (~25 min):**
   - Smoke-test `C:\Dev\trt-dev\dist\TweetRemovalTool-v2.6.1-cws.zip` in Helium → upload to **Chrome Web Store + Edge Add-ons** → upload 6 PNGs to **Gumroad** → hand `DEV_AGENT_SCREENSHOT_AND_AEO_HANDOFF.md` (Sec. 4) to Dev Agent → **FREEZE TweetCleaner code 30 days**.
3. **Send Your First 5 Real Messages (~20 min — Copy-Paste From Part 2!):**
   - Send to **#1 Detail Lab (SG)**, **#2 KD Auto Detailing (Adelaide)**, **#3 Protouch (Auckland)**, **#6 Royal Oak Dental (Auckland)**, and **#7 Pang & Ng Dental (SG)** right after `marlow-dental` visual fixes go live!

### **Day 2 — TweetCleaner Video + First Replies + Payment Rail**
- Record `<60s` TweetCleaner demo (own voice) → YouTube + 7 `.srt`.
- Send **10 manual replies** from `PRIORITY_OUTREACH.md` + **4 blog pitches** via `hello@oddbranch.xyz`.
- Open/verify **Grey.co** (USD/EUR/GBP) + **Payoneer** (AUD) → test Bank Jago IDR link so you can invoice immediately when a Day 1 lead replies!

### **Day 3 — Next 10 Hot Leads + Build Custom Preview ONLY For Anyone Who Replies YES**
- Send **Leads #4, #5, #8, #9, #10** + **5 more from the 27-lead sheets** (target total: **15 broken-site leads contacted**).
- If ANY lead replies *"Sure, show me a preview"*, immediately clone `marlow-dental` (for dentists) or spin a clean 1-page Vite shop preview (for auto/PPF) with their real business name, photos, and working WhatsApp/booking button in 45–60 min on Cloudflare Pages, send a 90-second Loom, and close 50% upfront!

### **Day 4 — 45-Min AEO & Entity Blitz**
- GSC sitemap/re-index (`/` & `/ar`) + Bing Webmaster Tools import + GA4 AI Search channel.
- Claim **Crunchbase, Trustpilot, GoodFirms, StackShare** + add GitHub Org README (`github.com/oddbranch`).
- Publish **Medium (non-paywalled!) + Dev.to Article #1** (*Ghost Retweets & Zero-OAuth Chrome MV3*).

### **Day 5 — Final 12 Hot Leads + Follow-Ups + Close Client #1**
- Follow up gently with Day 1–3 leads (1 short polite bump: *"Hey [Name], just checking if you saw my note on the broken link/SSL—happy to send a quick preview if useful"*).
- Send the remaining **12 verified leads** from the 3 sheets.
- Only start full-blown `APEXWERK Auto` standalone prototype if Auto/PPF replies outpace Dentists (let real replies decide!).
