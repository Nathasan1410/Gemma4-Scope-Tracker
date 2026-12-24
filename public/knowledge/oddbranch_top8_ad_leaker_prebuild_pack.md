# Oddbranch — Top 8 Live-Verified Paid-Ad Leaking Dental Clinics (Ready for OpenCode Pre-Build Experiment)

> **Live Telemetry Scan Date:** 2026-12-21 *(Scanned 39 AU/NZ/SG dental websites directly via Node HTTP — **13** had active Google Ads / Meta Pixel tags; these **Top 8** combine verified ad spend with brutal mobile speed/UX leaks and verified direct emails.)*

---

## 1. Filtered Top 8 Clinics Bleeding Paid Ads Right Now (Best Pre-Build Targets)

| Rank | Clinic & City | Verified Direct Email | Active Paid Ads Proof | Exact Live Bleeding Leak | Best First-Touch Angle |
|---|---|---|---|---|---|
| **1** | **Roanco Dental** *(Subiaco, Perth, AU — +1 hr)* | `admin@roancodental.com.au` | **Google Ads (`AW-`) + GTM** | **`1,305 KB` Wix page taking `3.37s`** just for initial HTML on a high-ticket veneers/Invisalign clinic | Paid Google Ads clicks bouncing off a 3.4s 1.3 MB Wix site before reaching consult booking |
| **2** | **Dianella Family Dental** *(Dianella, Perth, AU — +1 hr)* | `info@dianellafamilydental.com.au` · IG `@dianella_familydental` | **Google Ads + Meta Pixel + GTM** | **`735 KB` WP (`1.76s`)** + **broken `tel:(08)` phone link** on homepage + off-site `dentr.net` portal | Paying for Google + Meta clicks while a homepage phone link is truncated to `tel:(08)` |
| **3** | **Royal Oak Dental Centre** *(Auckland, NZ)* | `reception@royaloakdental.co.nz` | **Google Ads + Meta Pixel + GTM** | Footer links go to **`wordpress@example.com` & `/tags/wordcamp/`**; Book Now drops into reCAPTCHA form | Running Google + Meta ads to a page with live WordPress placeholder links & friction-heavy form |
| **4** | **Malvern Dental & Smile Design** *(Adelaide, AU)* | `hello@malverndentalandsmiledesign.com` | **Google Ads (`AW-`)** | **`4.79 SECONDS` (`4,790 ms`)** just for initial HTML response on WordPress! | Google Ads buyers abandon mobile pages >3s (53% bounce rate per Google); 4.8s TTFB burns ad spend |
| **5** | **Simply Teeth** *(West Perth, AU — +1 hr)* | `admin@simply-teeth.com` | **Google Ads + GTM** | **`3.14 SECONDS` (`3,142 ms`)** WordPress HTML fetch; zero-cost cosmetic slots buried in dropdowns | Paid Google Ads traffic waiting >3s on mobile just to find their free cosmetic consult offer |
| **6** | **Adelaide Cosmetic Dentistry** *(Unley, Adelaide, AU)* | `reception@adelaidecosmeticdentistry.com.au` | **Google Ads + GTM** | **`2.53 SECONDS`** WordPress HTML fetch on a luxury Dr. Roshanak Amrein porcelain veneer clinic | High-ticket veneer ad traffic landing on a 2.5s legacy WordPress brochure |
| **7** | **Lidums Dental** *(Adelaide CBD, AU)* | `info@lidumsdental.com.au` | **Meta Pixel + GTM** | **`4.09 SECONDS` (`4,086 ms`)** WordPress HTML fetch on a complex implants/prosthodontics clinic | Paid Meta traffic for `\$10k+` implant/rehab cases waiting 4+ seconds just to start loading |
| **8** | **Proud Smile** *(Gold Coast, AU — Bonus Agency Trojan Horse!)* | `hopeisland@proudsmile.com.au` + **Agency Dev:** `david@milkywaydesign.com.au` | **Meta Pixel + GTM** | **`733 KB` WP (`2.06s`)** + agency contact email exposed in site HTML | Pitch clinic on faster campaign LP **OR** pitch `david@milkywaydesign.com.au` as white-label LP builder! |

*(Bonus #9 — **All Smiles Dental** Auckland `info@allsmiles.co.nz`: **`2,056 KB` (`3.07s`)** homepage leaking placeholder `hello@demodental.com` in raw HTML!)*

---

## 2. CRITICAL Safety Rules Before Pre-Building Spec Previews

1. **MANDATORY `<meta name="robots" content="noindex, nofollow">` on EVERY preview site!**  
   Never let Google index a preview containing a real clinic's brand name (otherwise you compete with their brand in search and anger the owner).
2. **Fix `C:\Dev\marlow-dental`'s 4 pixel bugs FIRST** before cloning it into previews (otherwise every preview inherits the invisible white nav links on cream!).
3. **Never copy-paste copyrighted photos from their site or invent fake doctors/fake fees.** Use real commercial photography (`media-fetch.mjs` Unsplash/Pixabay) + accurate public clinic name, suburb, phone, hours, and real treatment categories from their public site, with realistic `"From $..."` / `"Request exact quote"` labels and a clean floating bottom-left badge: `Private preview built by Oddbranch · Not indexed`.
4. **Still Follow Zero-Link Touch 1 Rule!**  
   Do **NOT** paste the preview URL in Email #1 (links in Email #1 cut Microsoft 365 replies by 52%!). Send a **45-word plain-text Touch 1** saying:
   > *"Hi [Clinic] team, noticed you're running Google Ads to a page that took [3.4s / has a broken tel:(08) link] on my phone. I put together a quick private mobile landing page preview for [Clinic Name] (loads in 0.4s with clean booking). Mind if I send the preview link?"*
   Then send the live `*.pages.dev` URL + 55s captioned Loom the second they reply *"sure!"*

---

## 3. Ready-to-Paste OpenCode Swarm Prompt (Start With Top 3 Perth/Adelaide Leads!)

```text
We are running a controlled pre-build experiment using `C:\Dev\marlow-dental` as our base template.

STEP 1 (FIRST — Fix Base Template Bugs in `C:\Dev\marlow-dental`):
1. Fix Hero bottom-right text & CTA contrast over dark background (crisp white text + vivid #DC5236 button).
2. Fix sticky header on scroll: solid frosted cream bar (`bg-[#FAF7F2]/95 backdrop-blur-md border-b border-black/8`) with dark `#181818` logo & nav links so nav never disappears on cream or collides with headings.
3. Keep all 4 treatment pills on ONE horizontal row at 1440px (`flex-nowrap whitespace-nowrap`).
4. Verify the 3-step Booking Drawer opens reliably from every CTA with 0 console errors.

STEP 2 (PARALLEL SUBAGENTS — Clone into 3 Standalone Private Previews):
Spawn 3 parallel workers (separate folders, zero collisions) to create tailored, `<meta name="robots" content="noindex, nofollow">` dedicated paid-ad campaign landing page previews:
- Worker 1: `C:\Dev\preview-roanco` -> **Roanco Dental** (Subiaco, Perth WA — Invisalign, porcelain veneers & smile makeover campaign LP; replace 3.37s 1.3MB Wix leak).
- Worker 2: `C:\Dev\preview-dianella` -> **Dianella Family Dental** (Dianella, Perth WA — family & implant booking LP with working tap-to-call `tel:+61893752733` fixing their broken `tel:(08)` link).
- Worker 3: `C:\Dev\preview-malvern` -> **Malvern Dental & Smile Design** (Malvern, Adelaide SA — porcelain veneers & aesthetic ortho campaign LP; replace 4.79s WordPress TTFB leak).

HARD RULES FOR ALL 3 PREVIEWS:
- Include `<meta name="robots" content="noindex, nofollow">` in `index.html`.
- Keep total word count crisp (<850 words, Steve Krug scannable, 0 AI slop).
- Use ONLY verified commercial imagery (keep Marlow's curated Unsplash photos or fetch fresh via `media-fetch.mjs` — NEVER scrape copyrighted clinic photos and NEVER invent fake clinician names or fake reviews).
- Add a clean floating bottom-left pill: `Private speed preview by Oddbranch · hello@oddbranch.xyz`.
- Verify each builds cleanly (`npm run build`), 0 console errors at 1440px and 390px, and deploy each to Cloudflare Pages (`wrangler pages deploy dist --project-name=<name>`).
```
