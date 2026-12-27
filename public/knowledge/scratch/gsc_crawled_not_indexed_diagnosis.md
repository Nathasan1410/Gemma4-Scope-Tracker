# Deep Technical SEO Diagnosis: Stuck GSC Validation & `Crawled - currently not indexed` on a New Multilingual Subdomain (`tweetcleaner.oddbranch.xyz`)

**Prepared:** December 2026  
**Sources:** 25 live, verified authoritative sources (Google Search Central Docs, John Mueller / Martin Splitt / Gary Illyes statements, Search Engine Roundtable, Search Engine Journal, Search Engine Land, Search Engine Watch, Ahrefs, Semrush, Glenn Gabe / GSQi, Aleyda Solis, Marie Haynes, Onely, CrawlSpider, Primary Position, Outrank, ScrollLaunch).  
**Scope:** Issue A (GSC "Validate Fix" stuck `Validation started / Pending (12)` for 2+ weeks, 0 Failed, unchanged `Last crawled` date) and Issue B (why multilingual `/ar`, `/fr`, `/de`, `/zh-tw`, `/ko`, `/ja` + programmatic `/alternatives/*`, `/how-to/*`, `/tools/*` pages land in `Crawled - currently not indexed` in 2025–2026, and what actually gets them indexed).

---

## Executive Verdict (TL;DR)

1. **`Validation started / Pending (12)` for 2+ weeks with `0 Failed` and unchanged `Last crawled` is completely expected — and clicking "Validate Fix" does NOT trigger faster crawling or indexing.** Per Google's official Help docs, validation *"typically takes up to about two weeks, but in some cases can take much longer."* Per John Mueller (Jan 2025), *"The 'mark as fixed' here will only track how things are being reprocessed. It won't speed up reprocessing itself."*
2. **Do NOT click "Validate Fix" again**, and do NOT spam `URL Inspection > Request Indexing` (~10–15 URLs/day hard quota, intended only for genuinely changed priority URLs).
3. **`Crawled - currently not indexed` is overwhelmingly a Quality / Authority / Demand gate — NOT a technical bug** (especially after Google's March 2026 tightening documented by Marie Haynes and July 2026 *Search Off the Record* statements by John Mueller & Martin Splitt). Google fetched and rendered the pages, judged them *"not unique/valuable enough yet"* relative to host trust, and parked them in a wait-and-see pool.
4. **Launching `tweetcleaner.oddbranch.xyz` as a brand-new subdomain with ~0 external backlinks AND simultaneously shipping 14+ language folders + programmatic `/alternatives/*` + `/how-to/*` + `/tools/*` creates a compounding trust deficit:** separate hostname/crawl budget, mass-scale translated/boilerplate URLs competing against zero link equity, and heightened risk of triggering Google's method-neutral *Scaled Content Abuse* / low-value quality filters.
5. **What actually moves URLs from `Crawled - currently not indexed` → `Indexed` in 2026:**
   - First verify **zero technical conflicts** (self-referencing canonicals, reciprocal `hreflang`, valid `x-default`, SSR/HTML body visible in GSC Live Test, no orphan URLs).
   - **Consolidate/prune (temporarily `noindex` or hold back)** low-demand/unlocalized locale folders and thin `/alternatives/*` variants so Google evaluates a tight, high-signal core (EN homepage + top 3–5 proven tools/guides + highest-demand locales).
   - **Link aggressively from already-indexed `oddbranch.xyz` pages** (contextual links, not just a hidden footer).
   - **Earn 3–10 real `dofollow` contextual external links** directly to `tweetcleaner.oddbranch.xyz` (the Chrome Web Store DR 100 listing link is **`nofollow`/`ugc`** — helpful for discovery, referrals, and brand trust, **not** direct PageRank!).
   - **Differentiate programmatic `/alternatives/*` & `/how-to/*` pages** with real comparative data, screenshots, interactive state, or first-hand tests rather than swapped-noun templates.

---

## Issue A: Why GSC Validation Stays Stuck (`Pending (12)`, 0 Failed, Unchanged `Last crawled`)

### 1. Official Timeline: 2 Weeks Is Only the Baseline — It Can Run Indefinitely

Google's official **Validation details** documentation states verbatim:

> *"Validation typically takes up to about two weeks, but in some cases can take much longer, so please be patient. You will receive a notification when validation succeeds or fails."*  
> — [Google Search Console Help: Validation details](https://support.google.com/webmasters/answer/9216203?hl=en)

Google's **Page Indexing report** documentation confirms the state meanings and flow:

> *"Started: You have begun a validation attempt and no remaining instances of the issue have been found yet..."*  
> *"Passed: All known instances of the issue are gone..."*  
> *"Do not click Validate fix again until validation has succeeded or failed."*  
> — [Google Search Console Help: Page Indexing report](https://support.google.com/webmasters/answer/7440203?hl=en)

**Why you see `Pending (12)` with `0 Failed` and unchanged `Last crawled` dates:**
- Google only flips a URL from `Pending` → `Passed` or `Failed` **after Googlebot organically recrawls that URL** and re-evaluates its indexability.
- If the subdomain has low **crawl demand** (new hostname, few external links, low historical traffic), Googlebot may not revisit those 12 URLs for weeks — so `Last crawled` stays frozen and the validation counter sits at `Pending (12)` with `0 Failed` (nothing failed *only because nothing has been recrawled yet*).
- Community reports on Google Search Central forums confirm validations regularly stall in `Started` / `Pending` for weeks or months on low-priority URLs (see [Google Search Central Community thread on stuck validation](https://support.google.com/webmasters/thread/468585092/validation-stuck-15-386-urls-in-progress-and-not-crawled?hl=en) and [validation keeps failing thread](https://support.google.com/webmasters/thread/417742279/validation-keeps-failing?hl=en)).
- Note the **official Google Pro Tip** buried in the Validation Details doc:
  > *"To speed up a fix request, create and submit a sitemap containing only your most important pages, then filter the report by that sitemap before requesting a fix validation. A validation request against a subset of your affected URLs can complete faster than a request that includes all affected URLs on your site."* — [Google Search Console Help: Validation details](https://support.google.com/webmasters/answer/9216203?hl=en)

> **Warning:** For `Crawled - currently not indexed`, "fixing" a URL doesn't mean flipping a switch. If Googlebot *does* recrawl those 12 URLs and the content, internal links, and host authority haven't meaningfully improved, validation will flip straight from `Pending` to **`Failed`**.

### 2. Does "Validate Fix" Force Re-Crawl or Faster Indexing? **No.**

John Mueller explicitly refuted the myth that clicking "Validate Fix" accelerates Googlebot (reported January 8, 2025):

> *"The 'mark as fixed' here will only track how things are being reprocessed. It won't speed up reprocessing itself."*  
> — John Mueller via [Search Engine Roundtable (Jan 8, 2025)](https://www.seroundtable.com/google-search-console-validate-fix-not-faster-38696.html)

Barry Schwartz summarized the operational takeaway: *"It is just a reporting mechanism for you to track when Google recrawls the issue and for you to see if it was 'fixed' according to Google or not but it does not speed anything up."* Similarly, Search Engine Journal covered Google's guidance on [when to actually use Search Console's Validate Fix](https://www.searchenginejournal.com/when-to-use-search-consoles-validate-fix-according-to-google/582791/).

**Contrast: `Validate Fix` vs. `URL Inspection > Request Indexing`:**

| Feature | Purpose | Triggers Priority Crawl? | Practical Limit (2026) | Best Used When |
|---|---|---|---|---|
| **Validate Fix** | Passive tracking dashboard for site-wide/group fixes | **No** — waits on organic recrawl queue | 1 active validation per issue (do not restart) | You fixed a real template/technical issue across many URLs and want status tracking |
| **URL Inspection > Request Indexing** | Individual URL priority crawl nudge | **Yes** (within normal crawl/quality limits) | **~10–15 URLs/day per property** (undocumented; users report hitting quota around ~10/day per [CrawlSpider, 2026](https://www.crawlspider.com/request-indexing-limits/)) | You **substantively upgraded** a specific high-value page or launched a new homepage |
| **Google Indexing API** | Programmatic push | Only for eligible schema types | 200/day default, **restricted to `JobPosting` & `BroadcastEvent` (livestream)** | Not valid for standard SaaS/marketing pages |

### 3. The Compounding Launch Effect: New Subdomain + Zero Backlinks + 14+ Locales + Programmatic Folders

When `tweetcleaner.oddbranch.xyz` launches with **all of the following at once**:
1. A **brand-new hostname/subdomain** (`tweetcleaner.oddbranch.xyz`) with its own separate crawl budget and GSC property,
2. **Zero or near-zero external `dofollow` backlinks** pointing directly to the subdomain,
3. **14+ language folders** (`/ar`, `/fr`, `/de`, `/zh-tw`, `/ko`, `/ja`, etc.) multiplied across pages, **plus**
4. **Programmatic content folders** (`/alternatives/*`, `/how-to/*`, `/tools/*`),

Google's pipeline behaves predictably:
- Google reads the sitemap & homepage links, **discovers** dozens/hundreds of URLs, **crawls** an initial sample (consuming the tiny initial crawl demand allotted to an unproven hostname).
- Because the **ratio of unproven/similar/translated URLs to established authority signals is extreme**, Google's quality classifier defers indexing the bulk of them as `Crawled - currently not indexed` (and/or `Discovered - currently not indexed`).
- Once deferred, **crawl demand drops**, causing `Last crawled` dates to freeze for weeks and keeping GSC Validation stuck in `Pending (12)`.
- John Mueller described this exact feedback loop on *Search Off the Record* (covered **July 16, 2026**):
  > *"Because if we—if we have strong concerns about the overall quality, then it doesn't make much sense for our systems to spend a lot of time on the website. So we'll probably crawl a lot less, we'll index a lot less. And then you'll see things like 'crawled not indexed' or 'discovered not indexed.' Which from our point of view is basically our system saying we know about this. And once we're happy—we looked at it—once we're happy, we will take another look and see if we can index it."*  
  > — John Mueller & Martin Splitt, *Search Off the Record*, via [Search Engine Roundtable (Jul 16, 2026)](https://www.seroundtable.com/google-crawled-not-indexed-quality-ai-content-41701.html)

---

## Issue B: Why Multilingual + Programmatic Pages Hit `Crawled - currently not indexed` in 2025–2026

### 1. Subdomain vs. Subfolder Authority Split

Google's official position (John Mueller, Matt Cutts, Ahrefs): **no hard penalty** exists for subdomains, and mature brands can rank both equally. However, Mueller explicitly drew the line on *when* to use one (Mastodon statement covered by Search Engine Roundtable):

> *"my way of thinking with regards to subdomains is that it depends on what you're trying to do. Is it content that's meant to be tightly connected to the main site? then put it on the main site. If you want the content to stand on its own, then a subdomain is a good match."*  
> — John Mueller via [Search Engine Roundtable (Nov 23, 2022)](https://www.seroundtable.com/google-seo-subdomains-34449.html)

And Google's **Crawl Budget Management** documentation defines crawl budget **per hostname**, meaning `tweetcleaner.oddbranch.xyz` is managed independently of `oddbranch.xyz` ([Google Crawling Infrastructure: Crawl Budget Management](https://developers.google.com/crawling/docs/crawl-budget)). See also [Ahrefs: Subdomain vs Subdirectory (updated Sep 9, 2026)](https://ahrefs.com/blog/subdomain-vs-subfolder/) and [Search Engine Journal on subdomain migration risks](https://www.searchenginejournal.com/subdomain-site-migrations/436627/).

**Practical impact for `tweetcleaner.oddbranch.xyz`:**
- Even if `oddbranch.xyz` has indexed pages and trust signals, a **brand-new subdomain must earn its own host-level crawl demand, historical trust, and link equity** (unlike a subfolder `oddbranch.xyz/tweetcleaner/...`, which immediately inherits root-domain crawl momentum and internal PageRank).
- Moving between subdomain and subfolder later is tricky and disruptive, so **if you keep the subdomain**, you *must* compensate with strong contextual links from `oddbranch.xyz` **and** direct external links to `tweetcleaner.oddbranch.xyz`. (If `tweetcleaner` is still early and meant to grow under Oddbranch's SEO umbrella, putting its marketing/content pages in a subfolder is strategically simpler — though only consider moving if it has minimal existing rankings/links.)

### 2. Multilingual Thin / Auto-Translated Page Dilution & Scaled Content Abuse (2025–2026)

Launching **14+ language folders simultaneously** on a brand-new, zero-authority subdomain triggers three intersecting filters:

1. **The March–July 2026 Quality Threshold Tightening:**  
   Marie Haynes documented a broad industry spike starting **March 2026**:
   > *"Almost every site I monitor has seen a rise in crawled-currently-not indexed pages since March of 2026."*  
   > — [Marie Haynes (May 13, 2026; updated Jul 16, 2026)](https://www.mariehaynes.com/crawled-currently-not-indexed-preparing-websites-for-agents-and-how-im-using-antigravity/)  
   She also summarized Google commentary pointing to two causes: technical issues, or *"we looked and found it not to be good"* — specifically highlighting **"commodity content"** that adds nothing beyond what Google already indexes.
2. **Site-Wide Quality Indexation Ratio (Glenn Gabe / GSQi):**  
   Glenn Gabe emphasizes that Google evaluates site quality across *all* indexed/evaluated pages; flooding a new domain with low-demand, templated, or machine-translated pages lowers the overall quality ratio and depresses indexation of even your best pages (see [GSQi: Revisiting Quality Indexation for Large-Scale Sites](https://www.gsqi.com/marketing-blog/revisiting-quality-indexation-large-scale-sites/) and [GSQi: Algorithmic Deindexing Case Studies](https://www.gsqi.com/marketing-blog/google-algorithmically-deindexed/)).
3. **Google's Method-Neutral *Scaled Content Abuse* Policy:**  
   Google's Spam Policies explicitly cover automated transformations / unoriginal volume regardless of how it's generated:
   > *"Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users. This abusive practice is typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created."*  
   > — [Google Search Central: Spam Policies](https://developers.google.com/search/docs/essentials/spam-policies)  
   In practice, **auto-translated pages** (especially with untranslated nav/footer fragments, literal phrasing, or zero locale-specific demand) plus **templated `/alternatives/*` and `/how-to/*` pages** look like scaled, interchangeable "commodity content" to Google's systems when the host lacks external trust.

### 3. Quality / Demand / Authority Gate vs. Real Technical Causes

First confirm you are **not** hitting one of the real technical causes that mimics or worsens `Crawled - currently not indexed`:

| Potential Cause | How to Check | Symptom / Fix |
|---|---|---|
| **Canonical Mismatch (Multilingual Killer)** | GSC `URL Inspection` → compare *User-declared canonical* vs *Google-selected canonical* | Every locale (`/ar`, `/fr`, `/de`, `/ko`, `/ja`, `/zh-tw`) **must self-canonicalize** to its own absolute `https://` URL — NEVER back to English `/`! Cross-language canonicals suppress the locale and break `hreflang` ([Semrush: 9 Common Hreflang Errors](https://www.semrush.com/blog/hreflang-errors/)). |
| **Broken `hreflang` Return Tags / Bad `x-default`** | Crawl site (e.g., Screaming Frog) or check HTML `<head>` across all locale pairs | Every page in a cluster must list all alternates + **itself**, with **bidirectional return tags**; `x-default` must return `200 OK` and be indexable/self-canonical ([Google: Localized Versions](https://developers.google.com/search/docs/specialty/international/localized-versions), [Aleyda Solis: 6-Step Hreflang Guide](https://www.aleydasolis.com/en/search-engine-optimization/avoiding-hreflang-issues-by-following-a-6-steps-implementation-process/)). Also note: per **Gary Illyes**, alternate `hreflang` URLs aren't always "indexed" in the traditional sense — Google may hold/map them as alternate URLs of a cluster ([Search Engine Watch](https://searchenginewatch.com/gary-illyes-hreflang-alternate-urls-arent-indexed-in-the-proper-sense/)). |
| **IP / `Accept-Language` Auto-Redirect** | `curl -I` with different `Accept-Language` headers | Googlebot crawls primarily from the US without `Accept-Language`. Never auto-redirect based on IP/browser locale ([Google: Managing Multi-Regional Sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)). |
| **JS-Only Rendering / Empty Initial Shell** | GSC `Test Live URL` → *View Tested Page* → *Screenshot* & *HTML* | Pages enter Google's Chromium Web Rendering Service (WRS) render queue after crawling ([Google: JavaScript SEO Basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)). If core localized copy or internal links require client-side JS hydration/fetches that time out or fail, Google evaluates a thin shell. SSR/SSG HTML is critical. |
| **Orphan / Weakly Linked Pages** | Check click depth from `/` and internal inlink count | Pages only reachable from the XML sitemap or a JS-driven language dropdown lack PageRank and importance signals ([Ahrefs: Crawled - Currently Not Indexed](https://ahrefs.com/blog/crawled-currently-not-indexed/)). Use crawlable `<a href="...">` links inside locale-specific hubs. |
| **Accidental `noindex` / Soft-404 / Thin Stub** | Live URL Test headers + rendered text word count | Check `X-Robots-Tag`, meta robots, and ensure each page actually renders substantive localized copy (not fallback English text on a `/ko` or `/ar` URL!). |

**Important diagnostic insight on programmatic `/alternatives/*` & `/how-to/*`:**  
Practitioner audits (e.g., [Outrank, updated Oct 2026](https://www.outrank.so/blog/how-to-fix-crawled-but-not-indexed), [Primary Position](https://primaryposition.com/blog/crawled-currently-not-indexed/), [Onely](https://www.onely.com/blog/how-to-fix-crawled-currently-not-indexed-in-google-search-console/), [SwiftSEO](https://www.swiftseo.io/guides/programmatic-seo/)) consistently show that when **technical checks pass**, `Crawled - currently not indexed` on a new site is a **composite of low host authority + templated/commodity content**. On a zero-backlink domain, internal links alone simply *"redistribute zero"* — on-page tweaks without external trust rarely break the ceiling ([Primary Position](https://primaryposition.com/blog/crawled-currently-not-indexed/)).

Also check Google Search Central's nuance: **not every URL needs 100% indexation** ([Google Page Indexing report](https://support.google.com/webmasters/answer/7440203?hl=en), [SEJ on site quality & non-indexed pages](https://www.searchenginejournal.com/google-explains-seo-connection-of-site-quality-to-non-indexed-pages/582683/), [Search Engine Roundtable, Jul 2021](https://www.seroundtable.com/crawled-currently-not-indexed-google-quality-issue-31677.html)).

---

## Proven 2026 Action Plan: Moving URLs from `Crawled - currently not indexed` → `Indexed`

### Priority 1: Technical Sanity Check (Day 1 — Verify Before Changing Strategy)
1. Pick 3–4 stuck URLs (e.g., 1 locale page like `/fr` or `/ar`, 1 `/alternatives/*`, 1 `/how-to/*`, 1 `/tools/*`) and run **GSC URL Inspection → Test Live URL**.
2. Confirm:
   - Status `200 OK`, no `noindex`, rendered **Screenshot** & **HTML** contain full translated copy (not English fallback or empty JS shell).
   - **Self-referencing canonical** on every locale URL.
   - **Reciprocal `hreflang`**, matching `rel="alternate"` sets (only referencing indexable `200 OK` pages — follow Aleyda Solis's warning not to blindly spray `hreflang` across thin/low-value URLs; see [Aleyda Solis](https://www.aleydasolis.com/en/search-engine-optimization/a-market-wide-hreflang-implementation-extension-alternative-via-robots-txt/)).
   - Every locale has **language-siloed internal `<a href>` links** (e.g., `/fr` links to `/fr/how-to/*` and `/fr/tools/*` — not only back to English).

### Priority 2: Prune, Hold Back, or Consolidate Low-Signal Pages (Week 1)
- Stop forcing 14+ language folders × programmatic pages onto a brand-new subdomain all at once.
- **Keep indexable now (your tight "core cohort"):**
  - English homepage (`/`), core product/feature page, top 3–5 highest-intent `/how-to/*` and `/tools/*` pages, and top 2–3 genuinely differentiated `/alternatives/*` pages.
  - Only the **top 2–4 locales with real search demand & native-quality localization** (not all 14 at launch).
- **Temporarily `noindex` (or remove from sitemap & phase in later)** the remaining low-demand locales and near-duplicate/thin `/alternatives/*` variants until the core cohort achieves >70–80% indexation and organic impressions.
- **Why this works:** It concentrates Google's crawl demand and improves the perceived average quality of the subdomain so the core pages cross the indexing threshold faster. Once the core earns impressions and links, **roll out additional locales in waves (e.g., 1–2 locales or 10–20 pages at a time)**.

### Priority 3: Build Internal Authority Flow from `oddbranch.xyz` (Week 1)
- Add **prominent, contextual HTML `<a href>` links** from already-indexed pages on `oddbranch.xyz` (homepage, nav/product cards, relevant blog posts/tools) directly to `https://tweetcleaner.oddbranch.xyz/` and 2–3 key hub pages (not buried sitewide footer boilerplate only).
- Ensure those linking pages on `oddbranch.xyz` are themselves indexed and recently crawled.

### Priority 4: Earn 3–10 Real External Links Directly to the Subdomain (Weeks 1–4)
- **Important nuance on the Chrome Web Store (CWS) listing:**  
  Linking your CWS listing directly to `https://tweetcleaner.oddbranch.xyz/` is definitely **recommended** — the store lives on `chromewebstore.google.com` (**DR 100**), drives high-intent referral traffic, establishes brand/entity legitimacy, and helps discovery. **However, CWS outbound developer/website links are `nofollow` / `ugc`**, so they **do not pass traditional PageRank / link equity** ([ScrollLaunch Chrome Web Store directory profile, reviewed Dec 16, 2026](https://www.scrolllaunch.com/directories/chrome-web-store)).
- **Close the PageRank gap with 3–10 genuine external `dofollow` (and editorial) links** pointing directly to `https://tweetcleaner.oddbranch.xyz/` and 1–2 flagship EN guides/tools:
  - Launch & editorial coverage: Product Hunt / Hacker News / Indie Hackers / AlternativeTo / SaaSHub / GitHub open-source companion repo or tool docs / dev-community posts (DEV.to, Substack newsletters, niche creator blogs covering X/Twitter cleanup).
  - Real comparison roundups & tool directories that pass editorial links (avoid spammy link farms or PBNs).
  - Even **3–10 clean referring domains** to a brand-new subdomain routinely unlocks crawl demand and flips parked `Crawled - currently not indexed` URLs into the index within 2–6 weeks.

### Priority 5: Substantively Differentiate Programmatic `/alternatives/*` & `/how-to/*` Pages (Weeks 1–2)
- Eliminate swapped-name boilerplate. On every `/alternatives/*` page you keep indexable, include **unique, verifiable attributes** (e.g., exact pricing tier limits, local/client-side vs. OAuth API architecture, real rate-limit/X-API notes, unique feature comparison matrix, real screenshots/GIFs, honest "When to pick [Competitor] vs. TweetCleaner" verdict).
- On every `/how-to/*` page, include step-by-step screenshots, concrete edge cases (e.g., archive ZIP upload vs. API limits), real FAQ answers, and link cleanly to the interactive tool.
- On localized pages you *do* keep indexable, localize **terminology, examples, screenshots (where practical), meta titles/descriptions, H1s, and UI chrome** — zero half-translated English menus/footers.

### Priority 6: Use GSC Correctly Going Forward
- **Leave the existing `Validate Fix` alone** (do not restart it).
- **Split your XML sitemap:** Submit a **priority core sitemap** (`sitemap-core.xml`) containing ONLY your high-signal indexable URLs (accurate `<lastmod>` dates only when content genuinely changed). Per Google's own tip, validating/monitoring against a focused sitemap resolves faster and avoids muddying metrics with parked locales.
- **Reserve `URL Inspection > Request Indexing`** strictly for the ~5–10 highest-priority URLs **after** you have actually upgraded their content and internal/external links — stay within the ~10/day quota and don't resubmit unchanged pages.

---

## Complete Verified Source List (25+ Authoritative URLs)

### Official Google Documentation & Community
1. Google Search Console Help — *Validation details* (official 2-week+ timeline, Pro Tip on sitemap-filtered validation):  
   https://support.google.com/webmasters/answer/9216203?hl=en
2. Google Search Console Help — *Page Indexing report* (`Crawled - currently not indexed` definition & validation lifecycle):  
   https://support.google.com/webmasters/answer/7440203?hl=en
3. Google Crawling Infrastructure — *Crawl Budget Management* (per-hostname crawl demand & capacity limit):  
   https://developers.google.com/crawling/docs/crawl-budget
4. Google Search Central — *Spam Policies for Google Web Search* (method-neutral *Scaled content abuse*):  
   https://developers.google.com/search/docs/essentials/spam-policies
5. Google Search Central — *Managing Multi-Regional and Multilingual Sites* (distinct URLs, canonicals, no IP redirects):  
   https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
6. Google Search Central — *Localized Versions of your Pages* (`hreflang` & reciprocal annotations):  
   https://developers.google.com/search/docs/specialty/international/localized-versions
7. Google Search Central — *Understand JavaScript SEO Basics* (crawling, WRS rendering queue, indexing):  
   https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
8. Google Search Central Community — *Validation stuck in progress and not crawled*:  
   https://support.google.com/webmasters/thread/468585092/validation-stuck-15-386-urls-in-progress-and-not-crawled?hl=en
9. Google Search Central Community — *Validation keeps failing*:  
   https://support.google.com/webmasters/thread/417742279/validation-keeps-failing?hl=en

### Google Spokesperson Statements & Industry News (2021–2026)
10. Search Engine Roundtable (Jul 16, 2026) — *Google On Discovered vs Crawled Not Indexed Quality Issues & AI-Generated Content* (John Mueller & Martin Splitt, *Search Off the Record*):  
    https://www.seroundtable.com/google-crawled-not-indexed-quality-ai-content-41701.html
11. Search Engine Roundtable (Jan 8, 2025) — *Google Search Console Validate Fix Does Not Speed Up Things* (John Mueller):  
    https://www.seroundtable.com/google-search-console-validate-fix-not-faster-38696.html
12. Search Engine Roundtable (Jul 1, 2021) — *Crawled - Currently Not Indexed Possibly A Sign Of A Google Quality Issue*:  
    https://www.seroundtable.com/crawled-currently-not-indexed-google-quality-issue-31677.html
13. Search Engine Roundtable (Nov 23, 2022) — *More From Google On When To Use Subdomains* (John Mueller):  
    https://www.seroundtable.com/google-seo-subdomains-34449.html
14. Search Engine Journal — *When to Use Search Console's Validate Fix According to Google*:  
    https://www.searchenginejournal.com/when-to-use-search-consoles-validate-fix-according-to-google/582791/
15. Search Engine Journal — *Google Explains SEO Connection of Site Quality to Non-Indexed Pages*:  
    https://www.searchenginejournal.com/google-explains-seo-connection-of-site-quality-to-non-indexed-pages/582683/
16. Search Engine Journal — *Subdomain Site Migrations*:  
    https://www.searchenginejournal.com/subdomain-site-migrations/436627/
17. Search Engine Watch — *Gary Illyes: Hreflang Alternate URLs Aren't Indexed in the Proper Sense*:  
    https://searchenginewatch.com/gary-illyes-hreflang-alternate-urls-arent-indexed-in-the-proper-sense/

### Deep Technical Guides & 2025–2026 Practitioner Analyses
18. Marie Haynes (May 13, 2026; updated Jul 16, 2026) — *Rise in Crawled - currently not indexed* (March 2026 trend & commodity content):  
    https://www.mariehaynes.com/crawled-currently-not-indexed-preparing-websites-for-agents-and-how-im-using-antigravity/
19. Ahrefs (Jul 16, 2024; updated Jul 15, 2026) — *What "Crawled - Currently Not Indexed" Means In Google Search Console*:  
    https://ahrefs.com/blog/crawled-currently-not-indexed/
20. Ahrefs (Mar 9, 2021; updated Sep 9, 2026) — *Subdomain vs Subdirectory: Subdirectories Are Not Better Than Subdomains For SEO*:  
    https://ahrefs.com/blog/subdomain-vs-subfolder/
21. Semrush (Jan 18, 2024) — *9 Common Hreflang Errors (and How to Fix Them)*:  
    https://www.semrush.com/blog/hreflang-errors/
22. Aleyda Solis (Aug 20, 2020) — *An Hreflang Implementation Guide: 6-Step Process*:  
    https://www.aleydasolis.com/en/search-engine-optimization/avoiding-hreflang-issues-by-following-a-6-steps-implementation-process/
23. Glenn Gabe / GSQi — *Revisiting Quality Indexation for Large-Scale Sites*:  
    https://www.gsqi.com/marketing-blog/revisiting-quality-indexation-large-scale-sites/
24. Glenn Gabe / GSQi — *Google Algorithmically Deindexed Case Studies*:  
    https://www.gsqi.com/marketing-blog/google-algorithmically-deindexed/
25. Onely — *How to Fix "Crawled - Currently Not Indexed" in Google Search Console*:  
    https://www.onely.com/blog/how-to-fix-crawled-currently-not-indexed-in-google-search-console/
26. Primary Position — *Crawled - Currently Not Indexed (Authority Deficit vs On-Page Tweaks)*:  
    https://primaryposition.com/blog/crawled-currently-not-indexed/
27. Outrank (Mar 31, 2025; updated Oct 19, 2026) — *Crawled - Currently Not Indexed: How to Fix It (2026)*:  
    https://www.outrank.so/blog/how-to-fix-crawled-but-not-indexed
28. CrawlSpider (updated Oct 30, 2026) — *Request Indexing in Search Console: Daily Limits and When It Actually Helps*:  
    https://www.crawlspider.com/request-indexing-limits/
29. ScrollLaunch (reviewed Dec 16, 2026) — *Chrome Web Store Directory Profile* (DR 100 / `nofollow` link status):  
    https://www.scrolllaunch.com/directories/chrome-web-store
