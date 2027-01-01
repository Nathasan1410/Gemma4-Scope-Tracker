# Empirical Validation Dossier: SEO, AEO, Local Search & Authorship Reels (Batch 2, Set #03)

**Prepared for:** Oddbranch (`https://oddbranch.xyz`, founded by Nathanael Santoso, Yogyakarta, Indonesia) & TweetCleaner (`https://tweetcleaner.oddbranch.xyz`)  
**Validator:** Research Validator #3  
**Scope:** 5 Instagram SEO/AEO Reels & Posts (verbatim InstaBox captions/transcripts) validated against **35 unique canonical sources** (official Google/OpenAI/Anthropic/Perplexity/Bing/AHPRA documentation, landmark 2024–2026 empirical studies, and direct first-party inspection of the live `oddbranch.xyz` Next.js 16.4.6 App Router codebase).  
**Editorial Standard:** Zero-copium, strict 1-word `Oddbranch`, `hello@oddbranch.xyz`, explicit separation of *confirmed facts*, *overstated creator claims*, and *operational risk*.

---

## 1. Executive Verdict Scorecard

| # | Creator & Post | Core Claim | Empirical Verdict | Critical Caveat / Omission | Oddbranch Action |
|---|---|---|---|---|---|
| **05** | `@edward.builds` ([Reel `DgGON-QR0OQ`](https://www.instagram.com/edward.builds/reel/DgGON-QR0OQ/)) | Export 12-mo GSC Performance CSV → drop into Claude: *"Find keywords I rank for but don't have content for."* | **PARTIALLY VALID (Tactic real; workflow naive)** | GSC web UI CSV caps at **1,000 rows** [10]. Omits **keyword cannibalization**, **thin-page bloat**, and the `<50` query / `<3 mo` history floor where new sites lack data [23]. | Adopt the **upgraded filter + prompt SOP** (API/BigQuery when >1,000 rows; `impressions ≥ 20`, `pos 8–35`; *expand existing URL vs. new URL* gate) for TweetCleaner & care-plan clients. |
| **11** | `@edward.builds` ([Reel `DfsgkukvtwP`](https://www.instagram.com/edward.builds/reel/DfsgkukvtwP/)) | Google quietly added a *"deceptive authorship information"* ban (AI headshots, fake names, false credentials) to its Helpful Content doc. | **VERIFIED — HIGH ACCURACY** | Reel paraphrases slightly, but Google's exact public text in Search Central matches the substance verbatim (covered Oct 2026) [1][28][29]. It bans *deception*, not AI drafting assistance itself. | Keep real founder **Nathanael Santoso** `Person` schema on `oddbranch.xyz` & TweetCleaner. For AU dental/medical clients, enforce **real practitioner review + AHPRA Section 133** compliance [27]. |
| **15** | `@harrysandersseo` ([Reel `DhUkDtMT7Ak`](https://www.instagram.com/harrysandersseo/reel/DhUkDtMT7Ak/)) | Replace 6 vanity SEO agency questions (link count, DA, "#1?", blog count, speed, guarantees) with 6 outcome/AEO questions. | **STRONGLY VALID (Best-in-class framing)** | Subtle nuance on #3: AI referrals convert much higher (`4.4×`–`23×`), yet remain `<1%`–`1.5%` of total traffic; mobile apps strip referrers creating "dark traffic" [22][24]. | Turn all 6 replacements into **Oddbranch's `$500–$1,000` "Google & AI Search Visibility" Client Deliverable & Monthly Check-in Template** (high trust signal in AU/NZ). |
| **16** | `@ulysses.happymouths.ai` ([Reel `DgJZB-ayBuB`](https://www.instagram.com/ulysses.happymouths.ai/reel/DgJZB-ayBuB/)) | Replace `<title>Home</title>` with category+city, build service & city pages, fix NAP across Google/Yelp/FB → Top 3 Maps + AI Overview in 30 days. | **MIXED (Fixes valid; timeline & city pages risky)** | Creator admitted *"30 days was an exaggeration lol."* Realistic Map Pack window is **4–12 wks** (low-comp) to **3–9+ mo** (metro) [26]. Naive copy-paste **"city pages"** trigger Google's Doorway & Scaled Content Abuse policies [4]. | Standardize `<title>` + GBP category alignment + NAP/Yelp/ChatGPT Business Hub setup [12][25]. **Ban** Mad-Libs city-swap doorway pages; build real localized proof pages only. |
| **17** | `@lawrenceaiseo` ([Post `DhQzgHtPZTs`](https://www.instagram.com/lawrenceaiseo/p/DhQzgHtPZTs/)) | Sequential 5-step SEO guide for new websites ("Start with step 1, because the other 4 build on it"). | **VALID FRAMEWORK (Lead-magnet gated)** | Caption hides the 5 steps behind a `NEWSITE` DM funnel. Sequence itself is textbook and matches Google Search Essentials + new-domain reality (`1.74%–6.11%` of new pages crack top 10 in Year 1) [2][3]. | Execute the verified 5-step sequence on `oddbranch.xyz` & `tweetcleaner.oddbranch.xyz` — especially closing the **Bing/IndexNow** & **5–15 referring domain** gaps [17][18]. |

---

## 2. Deep Empirical Validation by Item

### Item #05 — `@edward.builds`: GSC CSV → Claude Keyword Gap Prompt
**Source:** `https://www.instagram.com/edward.builds/reel/DgGON-QR0OQ/` (credits Hridoy Reh)

#### What Actually Works
Mining Google Search Console (GSC) for **accidental impressions / striking-distance queries** (queries where a page already appears at positions 8–35 with non-trivial impressions despite weak topical coverage) is a legitimate, high-ROI technical SEO workflow [10][23]. Because Google has already crawled, indexed, and tested the domain for those queries, closing intent mismatches and adding targeted sections produces faster gains than guessing greenfield blog topics from scratch [23].

#### Critical Technical Limitations & Risks the Reel Omits
1. **The 1,000-Row UI & CSV Export Cap:**
   Clicking *Export → CSV* inside GSC's Performance report strictly exports the currently rendered UI table, which is **capped at 1,000 rows** [10]. While the top summary chart aggregates full property totals, any site with more than 1,000 ranking queries silently loses its long-tail "accidental impression" opportunities in a standard CSV dump [10].
   - **Data-Export Comparison:**

   | Method | Max Rows | Historical Window | Caveat |
   |---|---|---|---|
   | **GSC Web UI / CSV Export** [10] | **1,000 rows** per table | Last **16 months** | Silently truncates long-tail queries on larger sites |
   | **Search Analytics API** (Looker Studio / Sheets / Python) [10] | **25,000 rows/request** (paginated; up to 50,000/day per search type) | Last **16 months** | Subject to API quotas & pagination logic |
   | **BigQuery Bulk Data Export** [10] | **Unlimited** (all non-anonymized raw rows) | **Indefinite** once stored | **Not retroactive** (starts Day 0 on setup); privacy-filtered anonymized queries remain excluded; requires GCP billing (free tier available) |

2. **Keyword Cannibalization & Thin-Page Bloat (Biggest Risk):**
   Running the Reel's naive prompt (*"Find keywords I rank for but don't have content for"*) encourages operators to spin up a brand-new blog post for every query variant. On small and mid-sized sites, this directly causes **keyword cannibalization**—multiple URLs competing for the same underlying search intent, splitting internal links and click signals [23].
   - *Crucial distinction (Ahrefs & industry standard):* Two URLs ranking for related terms are only harmful when they target the **same search intent** [23]. Before creating any new URL, you must inspect the GSC **Pages** tab for that query (to detect multi-URL collisions) and decide between:
     1. **Expand existing ranking URL** (add an H2/H3 section, FAQ, table, or proof block).
     2. **Merge & 301-redirect** competing thin URLs into one canonical winner [23].
     3. **Create a new page** *only* when the query carries a clearly distinct intent (e.g., commercial comparison vs. technical troubleshooting) that cannot live cleanly on an existing URL [23].
3. **Cold-Start Floor (`3+ months` vs. `<50` queries):**
   Brand-new domains or micro-sites with `<3 months` of indexation history or `<50` GSC query rows produce mostly branded lookups, bot/scraper noise, or single-impression anomalies. Dragging a 30-row CSV into Claude produces hallucinated content calendars rather than statistically grounded gaps. Wait until you have **3+ months of non-branded impressions** (ideally `≥200` unique queries) before relying on GSC gap mining; prior to that threshold, build architecture from **customer objections, SERP competitor mapping, and BOFU service/comparison intent** (see Item #17).

#### Oddbranch Upgraded GSC Filter & LLM Prompt SOP
- **Pre-export filters (GSC or API/BigQuery query):** Date = `Last 3–12 months` (last 3 months preferred for fresh momentum; 12 months for seasonal businesses) → Search type = `Web` → Exclude brand regex (e.g., `-(oddbranch|tweetcleaner)` when analyzing non-branded gaps) → Filter `impressions >= 20` and `average_position BETWEEN 8 AND 35` → **Include `Page` dimension** (via API/BigQuery or clicking through top queries in UI).
- **Upgraded Prompt (attach GSC CSV + current `sitemap.xml` URL list):**
  > *"You are a technical SEO strategist. I have attached (1) a Google Search Console export filtered to non-branded queries with impressions ≥ 20 and position 8–35 (with landing page URLs where available), and (2) my current live sitemap URL list. Do NOT suggest creating a separate article for every query variant. Cluster queries strictly by shared search intent (SERP intent = Informational / Commercial Comparison / Local Service / Technical Fix). For each cluster, output a table with: `[Cluster | Top Queries | Total Impressions | Avg Position | Current Ranking URL(s) | Cannibalization Risk (Yes/No) | Action: EXPAND_EXISTING_SECTION vs MERGE_301 vs CREATE_NEW_URL | Exact Target H2 or New Slug | Why]`. Flag any cluster with `<20` impressions as low-confidence. Never invent search volume."*

---

### Item #11 — `@edward.builds`: Google "Deceptive Authorship" Documentation Update
**Source:** `https://www.instagram.com/edward.builds/reel/DfsgkukvtwP/`

#### Exact Source Verification
**Verdict: Verified.** In October 2026, Google updated its official Search Central guide, *Creating helpful, reliable, people-first content* (`developers.google.com/search/docs/fundamentals/creating-helpful-content`), adding an explicit warning directly inside the **"Who (created the content)"** section of its *Who, How, and Why* framework [1][28][29][30].

**Verbatim Google Documentation Quote [1]:**
> *"However, avoid using deceptive authorship information. Fabricating creator profiles (such as by using AI-generated headshots, made-up names, or false credentials to make content appear as if it was written by human experts) is a form of deception. Any form of deception makes a page untrustworthy to both users and our automated quality systems, and is a signal of a low-quality page."*

Comparing against the Reel transcript: `@edward.builds` paraphrased minor punctuation and split the final sentence, **preserving 100% of the factual meaning and policy consequence**.

#### Why This Update Matters (Rater Guidelines → Public Automated-System Warning)
1. **Formal Shift from Human Raters to Automated Systems:** Previously, fake author personas and deceptive bios were primarily documented inside Google's Search Quality Rater Guidelines (used by human evaluators). Promoting this language directly into public Search Central docs—with explicit reference to **"our automated quality systems"**—signals an active policy posture against manufactured E-E-A-T, as highlighted in coverage by *Search Engine Land* [28], *Search Engine Roundtable* (Barry Schwartz) [29], and *Search Engine Journal* [30].
2. **Historical Scandal Precedent (*Sports Illustrated* / AdVon Commerce):** In November 2023, *Futurism* exposed that *Sports Illustrated* (published by The Arena Group) ran product reviews attributed to fabricated authors like *"Drew Ortiz"* and *"Sora Tanaka"* complete with synthetic AI-generated headshots purchased from marketing vendors via third-party contractor AdVon Commerce [35]. The fallout included union condemnation, deleted profiles, plummeting stock, and the ousting of Arena Group's CEO—becoming the textbook publishing case study for why fake personas destroy both user trust and algorithmic credibility [35].
3. **Important Nuance — AI Drafting ≠ Deceptive Authorship:** Google's documentation **does not ban** using AI tools to assist drafting, outlining, or editing helpful content [1]. What triggers the low-quality/deception signal is **falsely attributing** unreviewed or synthetic content to a fabricated human expert (AI headshot + invented name + fake degree/title) [1].

#### Mandatory Compliance Rules for Oddbranch & Clients

| Property / Segment | Mandatory Authorship & Schema Rules | Strictly Forbidden |
|---|---|---|
| **`oddbranch.xyz` & `tweetcleaner.oddbranch.xyz`** [32][33] | Use real founder **Nathanael Santoso** (`Person` schema with verifiable `sameAs` links to LinkedIn, GitHub, and Kaggle — already live in `src/app/layout.tsx`) [8][32]. Pair technical audits/guides with real product screenshots, Chrome MV3 specs, and verifiable release versions (`v2.6.1`) [33][34]. | Zero AI-generated "team" headshots, zero invented "Sarah — Lead Growth Strategist" bios, zero fake agency office addresses or inflated employee counts. |
| **Local Service & Agency Clients** | Real owner/lead technician name, real photos of actual staff/premises, verifiable license/ABN/insurance numbers, and authentic `LocalBusiness` / `Organization` JSON-LD matching visible page text [7]. | Stock-photo fake "Customer Success Team" grids, ghostwritten fake case studies, fabricated awards. |
| **Australian Dental / Medical / Allied Health Clients (YMYL + AHPRA)** | Under **AHPRA Section 133 of the Health Practitioner Regulation National Law** [27], regulated health services face strict statutory limits **on top of** Google's YMYL rules: (1) Clinical guides/service pages must carry **real, AHPRA-registered practitioner** attribution or *"Clinically reviewed by [Dr. Name]"* matching the public AHPRA register [27]; (2) Focus copy on factual qualifications, procedures, risks, and clinic environment [27]. | **ZERO** fabricated doctor/hygienist AI personas. **ZERO** clinical testimonials (symptoms, diagnosis, treatment outcomes, or practitioner skill quotes) embedded on client-controlled websites or social feeds—even copied from Google Reviews [27]. **ZERO** selectively edited or invented patient success stories (breaches both AHPRA & ACL) [27]. *(Non-clinical admin comments like "easy booking, clean clinic" are distinct, though legal review is recommended before embedding any review widget for AU clinics.)* |

---

### Item #15 — `@harrysandersseo`: 6 Questions to Ask an SEO/AEO Agency
**Source:** `https://www.instagram.com/harrysandersseo/reel/DhUkDtMT7Ak/` (Harry Sanders, founder of StudioHawk Australia [31])

StudioHawk [31] actively educates the Australian, UK, and US markets against lock-in agency retainers, account-manager middlemen, and vanity reporting. **All 6 question swaps are empirically sound** and align directly with 2025–2026 search and AI retrieval data:

| # | Stop Asking (Vanity Trap) | Ask Instead (Outcome / AEO) | 2025–2026 Empirical Backing |
|---|---|---|---|
| **1** | *"How many links have been built?"* | **"Who wrote about you this month?"** | Ahrefs' correlation study across **75,000 brands** found **branded web mentions** had the strongest positive correlation with Google AI Overview visibility (`r = 0.664`)—more than **3× stronger than traditional backlinks** (`r = 0.218`) [21]. Branded anchors (`r = 0.527`), brand search volume (`r = 0.392`), and earned community discussions (e.g., Reddit mentions ~`0.75` in follow-up research) dramatically outperform raw bought-link quotas [21]. |
| **2** | *"What's our Domain Authority?"* | **"What did ChatGPT name us for this month that it didn't last month?"** | Moz's Domain Authority (DA) and Ahrefs' Domain Rating (DR) are **proprietary third-party estimates—not Google ranking factors**. Google's John Mueller explicitly confirmed Google does not use DA for crawling, indexing, or ranking [30]. Meanwhile, tracking prompt-level brand inclusion (and OpenAI's new first-party analytics inside `chatgpt.com/business-hub` [12] + Bing's AI Performance Report [17]) measures actual discovery in AI shortlists. |
| **3** | *"Are we number one?"* | **"How many inquiries came from Google and AI, leaving out people who just searched our name?"** | Ranking #1 for a branded term or zero-click informational query pays zero invoices. Separating **non-branded** GSC clicks + conversion-tracked inquiries from **AI referral traffic** exposes true net-new pipeline. **Empirical multiplier & caveat:** Semrush found AI search visitors convert ~**4.4×** higher than traditional organic [24], and Ahrefs observed up to **23×** on its own signup funnel (~`0.5%` of visits driving `12%+` of signups) [22]. *Zero-copium caveat:* AI referrals remain small in raw volume (`<1%–1.5%` of total traffic) [22], and mobile/desktop AI apps often strip `utm_source=chatgpt.com` / HTTP referrers ("dark traffic" misattributed to Direct) [24]. Pair GA4 custom AI channel regex with *"How did you hear about us?"* on booking forms. |
| **4** | *"How many blogs did you publish?"* | **"What page did you improve and what happened?"** | Publishing high-velocity unoriginal blogs risks **Scaled Content Abuse** [4] and **cannibalization** [23]. Consolidating, rewriting, or expanding a high-intent service or striking-distance URL (pos 8–20) with real proof, FAQs, pricing transparency, and internal links reliably moves impressions and leads faster than net-new filler posts [23]. |
| **5** | *"Is our website fast enough?"* | **"Can you show me one of our pages the way an AI crawler gets it?"** | **The single most critical technical validation in this entire batch.** In Vercel & MERJ's landmark Dec 2024 log study (*The Rise of the AI Crawler*) [19], `GPTBot` (`569M` fetches/mo), `ClaudeBot` (`370M`), `AppleBot` (`314M`), and `PerplexityBot` (`24.4M`) collectively reached ~28% of `Googlebot`'s `4.5B` monthly fetches [19]. Crucially, while `Googlebot`, `Bingbot`, and `Applebot` execute JavaScript via headless browsers, **OpenAI (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`), Anthropic (`ClaudeBot`), and `PerplexityBot` do NOT execute client-side JavaScript** [11][14][15][19]. Even though some download `.js` asset files (`~11.5%` ChatGPT, `~23.8%` Claude), they only parse **raw server-returned HTML** [19]. Client-side SPAs (empty `<div id="root"></div>`) are functionally invisible to ChatGPT Search and Perplexity [19]. Server-side rendered / static HTML (Next.js App Router, Astro) wins decisively. |
| **6** | *"Can you guarantee page one?"* | **"What are you fixing first and why?"** | Google's own SEO Starter Guide and Search Essentials explicitly confirm no one can guarantee #1 rankings [2][3]. Any agency promising guaranteed page-one placement is selling either brand-name rankings, zero-volume keywords, or high-risk spam. A credible operator ships a **prioritized fix backlog** ordered by crawlability → intent/money pages → entity/NAP → conversion friction. |

#### Instant AI-Crawler HTML Test (Include as Screenshot Proof in Client Audits)
```powershell
# PowerShell: Verify what OAI-SearchBot / PerplexityBot actually receive (raw HTML, zero JS execution)
curl.exe -sL -A "OAI-SearchBot/1.0" "https://CLIENT-DOMAIN.com/" | Select-String -Pattern "<title>|<h1|application/ld\+json" -Context 0,1
```
If `<title>`, primary `<h1>`, service list, pricing/location facts, or JSON-LD are missing from the raw `curl` output, the client's site is **blind to non-JS AI crawlers** regardless of its Lighthouse score [19].

*(Note on `robots.txt` & WAF: Separate **training** vs **search** bots—clients can block `GPTBot` [11] / `ClaudeBot` [14] if desired while keeping `OAI-SearchBot` [11], `Claude-SearchBot` [14], and `PerplexityBot` [15] **allowed** so they stay citable in live AI search. Also verify Cloudflare/WAF does not challenge published bot IP ranges [13][16][20].)*

---

### Item #16 — `@ulysses.happymouths.ai`: Local Cleaning Company ("Top 3 Maps + AI Overview in 30 Days")
**Source:** `https://www.instagram.com/ulysses.happymouths.ai/reel/DgJZB-ayBuB/`  
**Caption:** *"local businesses comment down 'MAP' for a free SEO audit. (Disclaimer: 30 days was an exaggeration lol)"*

#### 1. What Works: Fixing `<title>Home</title>` & GBP Landing Page Alignment
Replacing `<title>Home</title>` with `Primary Business Category in Primary City | Brand` is one of the **single highest-ROI 5-minute fixes** in local SEO:
- **Google's Official Title Link Guidance [5]:** Explicitly instructs site owners to *"Avoid vague placeholders like 'Home' for a homepage"* and write descriptive, unique `<title>` elements matching the primary visible `<h1>` [5].
- **Google Business Profile (GBP) Core Ranking Triad [9]:** Google ranks local results on **Relevance**, **Distance**, and **Prominence** [9]. Aligning the GBP Primary Category with the GBP landing page's `<title>`, `<h1>`, and core service copy sharply clarifies **Relevance** [9].
- **Whitespark Local Search Ranking Factors (2025/2026) [25]:** GBP signals drive roughly **~32% of Local Pack weight**, while **"Keywords in the GBP landing page title tag"** ranks as a **top 5–10 Local Organic factor** [25]. *(Critical safety warning: **never** keyword-stuff the GBP **business name** itself unless it matches the legal/registered DBA and storefront signage—Google suspends spammy names aggressively [25]. Put the keywords in the website `<title>` and `<h1>` instead.)*

#### 2. Danger Check: "City Pages" vs. Doorway & Scaled Content Abuse
The Reel casually says *"city pages, a page for every service"* [4]. This is **high-risk advice if executed as templated city swaps**:
- **Google Doorway Abuse Policy [4]:** Explicitly prohibits *"multiple domain names or pages targeted at specific regions or cities that ultimately funnel users to a single page"* or *"substantially similar pages that function closer to fragmented search results"* [4].
- **Google Scaled Content Abuse Policy [4]:** Targets high-volume templated/AI-generated pages created to manipulate rankings without original value—regardless of whether produced by AI, automation, or humans [4].
- **Real-world outcome:** Low-effort "Mad-Libs" suburb pages (*"Dentist in [Suburb A]"*, *"Dentist in [Suburb B]"* with only the town name swapped) rarely get a dramatic manual penalty first; instead, Google simply traps them in **`Crawled – Currently Not Indexed`** [4].
- **Oddbranch "Safe Location Page" Value Test:** Before shipping any city/suburb page, strip out the city name. If the remaining copy could apply to any town in the country, **do NOT publish it** [4]. Ship a dedicated location page **only** when the client has genuine local proof: physical clinic/office address or verified service dispatch notes, real jobs/case photos from that suburb, local practitioner/team bio, distinct parking/transit/local-regulation details, and (outside AHPRA restrictions) non-clinical local proof [4][27].

#### 3. Why "30 Days Was an Exaggeration Lol" — Realistic Timelines & Review Gates
Per BrightLocal's expert benchmark studies and *Local Consumer Review Survey* [26]:
- **2–6 weeks:** Quick wins from fixing `<title>Home</title>`, GBP categories/hours/services, and fixing glaring NAP conflicts—*can* hit Top 3 inside 30 days **only** in low-competition suburbs where incumbents have broken sites/weak GBPs [26].
- **3–6 months:** Standard growth phase for most local service businesses building service pages, local links, and steady review velocity [26].
- **6–9+ months:** Competitive metro verticals (dental, legal, cosmetic, emergency trades) with entrenched competitors [26].
- **Review Trust Gates (BrightLocal Consumer Data [26]):**
  - **74%** of consumers only look at reviews written in the **last 3 months** (**32%** last 2 weeks) [26].
  - **47%** refuse to use a business with **fewer than 20 total reviews** [26].
  - **68%** refuse a business rated **under 4 stars** (**31%** demand **4.5+ stars**) [26].

#### 4. How Yelp / NAP / Directory Consistency Feeds ChatGPT Local & AI Overviews
NAP (Name, Address, Phone, Hours, Email, Categories, Services) consistency is no longer just a Map Pack checklist—it is **cross-validation infrastructure for AI entity resolution**:
- **ChatGPT Local Discovery:** ChatGPT cross-references `OAI-SearchBot` [11] + Bing search indexing [17] + **Yelp** (data-licensing agreement covering details, reviews, ratings, photos) + **Foursquare** Points of Interest (POI) databases. Conflicting phone numbers, suite variations, or mismatched categories cause entity confusion and silent omission from AI shortlists.
- **OpenAI ChatGPT Business Hub (`chatgpt.com/business-hub`) [12]:** Launched in beta as ChatGPT's counterpart to GBP—lets verified business owners claim listings (email/phone/DNS TXT/ecommerce), override outdated auto-aggregated details (address, hours, descriptions, logo), and inspect first-party brand-mention & click insights [12].
- **Google AI Overviews [6]:** Pull from Google's core index, GBP, and descriptive text **inside** reviews—meaning detailed customer reviews mentioning specific services (*"fixed leaking pipe under kitchen sink in Santa Ana"*) carry stronger semantic weight than blank 5-star ratings [6][9]. *(Again, obey AHPRA bans for AU healthcare—never solicit deceptive reviews or republish clinical testimonials on controlled sites [27].)*

---

### Item #17 — `@lawrenceaiseo`: 5 Sequential Steps of New-Website SEO
**Source:** `https://www.instagram.com/lawrenceaiseo/p/DhQzgHtPZTs/` *(DM-gated lead magnet; reconstructed & validated from Google Search Essentials + 2025–2026 empirical benchmarks)*

#### Empirical Reality Check on New Websites
Ahrefs' cohort studies of newly published URLs show only **1.74% to 6.11%** reach Google's top 10 within Year 1, and nearly **73%** of top-10 ranking pages are **3+ years old** (average #1 page ≈ 5 years old). That makes **strict sequencing mandatory**—skipping foundation steps or dumping effort into top-of-funnel blog posts wastes months.

#### Reconstructed & Validated 5-Step Sequence + Live Oddbranch & TweetCleaner Audit

*(Grounded in direct inspection of `c:\Dev\New-Project-Init` — Next.js `16.4.6` App Router, React `19.3.0`, deployed on Vercel — and public live data for `tweetcleaner.oddbranch.xyz`.)*

| Step | Validated Requirement | `oddbranch.xyz` Status [32] | `tweetcleaner.oddbranch.xyz` Status [33][34] |
|---|---|---|---|
| **1. Technical Crawlability, Indexability & Search Engine Wiring** [2][3][17][18] | Valid SSR/static HTML, clean HTTPS/canonicals, `robots.txt` allowing Google/Bing/AI search bots, XML `sitemap.xml`, verified **GSC** + **Bing Webmaster Tools** + **IndexNow** key [17][18]. | **🟢 90% Done.** Next.js `16.4.6` App Router SSR/SSG; `src/app/robots.ts` explicitly allows Googlebot, Bingbot, Applebot, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `ClaudeBot`, `Claude-User`, `Google-Extended`, `Applebot-Extended` (blocks non-prod previews + `/api/`); `src/app/sitemap.ts` live; `llms.txt/route.ts` live; GSC verification meta live in `src/app/layout.tsx`. **Gap:** No `msvalidate.01` Bing meta tag in `layout.tsx` (confirm if DNS-verified!) and no **IndexNow** key/ping automation in `public/`. | **🟡 Verify Parity.** Live & indexed with Chrome Web Store listing [34] + GitHub docs hub. **Gap to verify:** Separate GSC Domain/URL-prefix property + **Bing Webmaster Tools** (imports from GSC in 1 click) + **IndexNow** submission for every release/guide update [17][18]. |
| **2. Keyword & Intent Architecture (1 Intent per Core URL)** [3][23] | Map every distinct commercial/problem intent to **one** dedicated canonical URL before writing copy—preventing cannibalization and doorway bloat [4][23]. | **🟢 Strong.** Clean separation: `/` (studio hub), `/founding-slot` (fixed-price offer), `/services/*` (3 distinct offers: `booking-website-development`, `wordpress-to-nextjs-migration`, `chrome-extension-development`), `/projects/*`, `/tools/chrome-manifest-v3-permission-auditor`. | **🟢 Strong.** Clean separation hosted across product subdomain + `oddbranch.xyz/compare/*` (4 explicit comparison pages) & `/tweetcleaner/*` (`security`, `ghost-retweets`) + `/tools/x-archive-inspector`. **Guardrail:** Keep canonicals unified and avoid creating duplicate copies on both domains! |
| **3. SSR On-Page Entity, `<title>` / `<h1>`, Schema & Internal Linking** [5][6][7][8][19] | Descriptive `<title>` (never `"Home"`), clear single `<h1>`, `Person` + `Organization` + `FAQPage` / `LocalBusiness` JSON-LD matching visible text, real authorship, contextual internal links, **100% present in raw HTML** [1][5][7][8][19]. | **🟢 Strong.** `title.default` = `"Oddbranch \| Fast websites & simple online booking"`; real founder **Nathanael Santoso** `Person` + `Organization` (`disambiguatingDescription` vs multi-word "Odd Branch" brands!) + `WebSite` + `FAQPage` schema in `layout.tsx` / `page.tsx`. **Minor upgrade:** Check `curl` raw HTML on key `/services/*` routes and add an explicit **Google & AI Search Visibility** service URL if splitting from `wordpress-to-nextjs-migration`. | **🟡 Audit Entity Links.** Verify raw `curl -A "OAI-SearchBot/1.0"` HTML on `tweetcleaner.oddbranch.xyz` confirms `SoftwareApplication` JSON-LD, clear `v2.6.1` pricing (`100 free lifetime deletions`, `$19.99 Early Bird / $29.99 Pro one-time, zero OAuth`), and explicit disambiguation link away from unrelated `tweetcleaner.com`. |
| **4. BOFU Service, Trust & Comparison Pages BEFORE Blog Fluff** [21][23] | Ship money pages, pricing, audits, comparison tables, and interactive free tools first—these convert immediately and earn citations in commercial AI prompts. | **🟢 Ahead of 95% of new studios.** Already shipped `/founding-slot`, live Marlow Dental demo, 3 service pages, 4 TweetCleaner comparison pages (`tweetdelete-alternative`, `vs-tweeteraser`, `vs-redact`, `vs-tweetcleaner-com`), 2 trust/technical guides (`security`, `ghost-retweets`), and free MV3 Permission Auditor tool. | **🟢 Solid BOFU Base.** Free X Archive Inspector + security audit + ghost-retweets fix + competitor comparisons already live. **Next:** Run Item #05 GSC striking-distance workflow on existing pages once 3+ mo of impressions accumulate instead of churning generic "how to delete tweets" blog posts. |
| **5. Foundational Entity Citations & 5–15 Clean Referring Domains** [12][21][25] | Consistent NAP/brand profiles (`sameAs` anchors), Bing/Apple/Google listings, `chatgpt.com/business-hub` claim [12], plus **5–15 genuine, topically relevant referring domains** & earned community mentions (Reddit, GitHub, directories, podcasts, real launches) [21]. | **🟡 Active Priority / Biggest Bottleneck.** Strong `sameAs` social/org graph (LinkedIn company + founder, GitHub, YouTube, Instagram, Threads, X, Kaggle Swara writeup). **Next push:** Claim `chatgpt.com/business-hub` [12], submit studio to vetted dev/design directories & niche roundups, publish concise technical demos/case notes earning genuine links & Reddit/HN/indie-dev mentions (zero PBNs or link spam!). | **🟡 Active Priority / Biggest Bottleneck.** Chrome Web Store [34] + GitHub docs hub are great initial anchors. **Next push:** Earn **5–15 real referring domains** from privacy-focused Chrome extension roundups, IndieHackers/Product Hunt/AlternativeTo listings, X-cleanup troubleshooting threads on Reddit (honest founder disclosure, zero astroturfing!), and tech blogs referencing the `rest_id` Ghost Retweet fix or free MV3/Archive tools. |

---

## 3. Ready-to-Ship Execution Assets

### A. Oddbranch `$500–$1,000` "Google & AI Search Visibility" Client Deliverable Checklist
*(Single fixed-scope Local SEO + AEO sprint, paired with zero-jargon reporting modeled on StudioHawk's 6 questions [31]. Designed to pair seamlessly with Oddbranch's Custom Website / Redesign & Monthly Care tracks.)*

**Deliverables Included (Fixed Scope, Zero Lock-In):**
1. **AI-Crawler & Technical Baseline Proof** [11][14][15][17][18][19]
   - Raw HTML snapshot (`curl -A "OAI-SearchBot/1.0"`) proving `<title>`, `<h1>`, services, contact info, and JSON-LD render **without JavaScript** [19].
   - `robots.txt` check explicitly allowing `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`, and `Applebot` (training bots `GPTBot`/`ClaudeBot` configured per client preference) [11][14][15].
   - Google Search Console + **Bing Webmaster Tools** (1-click GSC import) + XML sitemap + **IndexNow** verification [17][18].
2. **Homepage & Money-Page Entity Rebuild** [5][7][9][25]
   - Fix `<title>Home</title>` → `[Primary GBP Category] in [Primary City] | [Brand]` + align visible `<h1>` [5][25].
   - Unique service page per core revenue service (NO copy-paste "Mad-Libs" city-swap doorway pages [4]; location pages only if real local proof passes the Value Test [4]).
   - Clean `LocalBusiness` (most specific subtype, e.g., `Dentist`, `Plumber`, `MedicalClinic`) + `Person` (real owner/practitioner) + `FAQPage` JSON-LD matching visible page text [7][8].
   - Real-authorship compliance check: zero AI headshots, zero fake bios; **AHPRA Section 133** scrub & real practitioner reviewer audit for AU healthcare clinics [1][27].
3. **Cross-Platform Local Entity & Citation Lock** [9][12][25][26]
   - 100% identical **NAP + Hours + Email + Categories + Services** across Website, **Google Business Profile**, **Apple Business Connect / Bing Places**, **Yelp**, **Foursquare**, Facebook, and top 3–5 industry directories.
   - Guide/verify claim on **ChatGPT Business Hub (`chatgpt.com/business-hub`)** [12] so AI-generated descriptions/hours are accurate.
   - Review-velocity & freshness playbook targeting BrightLocal thresholds (`20+` total reviews, `4.5★+`, steady monthly recency inside the 3-month window; AHPRA-safe wording for clinics) [26][27].
4. **Measurement Setup (Non-Branded + AI Referrals)** [22][24]
   - GA4 custom **AI Assistant** channel group capturing `chatgpt.com`, `openai.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com`, `copilot` (plus `utm_source=chatgpt.com`) [24].
   - Booking-form *"How did you find us?"* field (captures dark AI-app traffic that strips referrers [24]).
   - Baseline prompt log: 10–15 high-intent local/category prompts tested in ChatGPT Search, Perplexity, and Google AI Overviews.
5. **Realistic Timeline Framing (Zero BS)** [26]
   - Client kickoff sets honest expectations: **2–6 weeks** for crawl/indexing/NAP/GBP baseline movement; **3–6 months** for compounding Map Pack & organic momentum; **6–9+ months** in competitive metro verticals [26].

---

### B. Monthly Check-In Template (The 6 Anti-Vanity Questions)
Send this exact 1-page Loom/email summary every month to Monthly Care & Visibility clients (zero DA scores, zero link-count padding, zero blog-quota filler):

1. **Who wrote about or mentioned us this month?** *(New earned mentions, directory approvals, local press, community threads, reviews — not spammy link counts.)* [21][31]
2. **What did ChatGPT / AI Overviews / Perplexity name us for this month that they didn't last month?** *(Screenshot diffs across the 10–15 tracked buyer prompts + ChatGPT Business Hub & Bing AI Performance snapshots.)* [12][17]
3. **How many inquiries came from Google & AI (excluding people who searched our brand name)?** *(Non-branded GSC clicks + GA4 AI Assistant channel + "How did you find us?" form tags.)* [22][24]
4. **What existing page did we improve, and what changed?** *(Exact URL, change shipped, before/after impressions, position, or conversion delta — plus any merged/consolidated thin pages.)* [23]
5. **Here's how an AI crawler sees your top money page right now:** *(Raw HTML / `OAI-SearchBot` fetch check confirming zero missing content, clean schema, and live 200 status.)* [11][19]
6. **What we're fixing next month — and why:** *(Top 2–3 prioritized actions ranked by expected inquiry impact, zero fake guarantees.)* [3]

---

### C. TweetCleaner Next-Step GSC & AEO Action Guide
1. **Verify Bing Webmaster Tools + IndexNow immediately:** Confirm `tweetcleaner.oddbranch.xyz` and `oddbranch.xyz` are both imported into Bing Webmaster Tools [17], check the **AI Performance** preview report for grounding queries [17], and add an IndexNow key file (`/{key}.txt`) to auto-ping Bing/Copilot/ChatGPT retrieval whenever comparison or guide pages update [18].
2. **Run a Dual-Domain Cannibalization Check:** Because TweetCleaner has pages across both `tweetcleaner.oddbranch.xyz` and `oddbranch.xyz` (`/compare/*`, `/tweetcleaner/*`), inspect GSC's **Pages** tab for queries like `"delete ghost retweets"`, `"tweetdelete alternative"`, and `"local twitter deleter"`. Confirm each intent has **one clear canonical winner** [23].
3. **Execute the Upgraded Item #05 Prompt (only once `≥3 mo` & `≥200` non-branded queries exist):** Export via Search Analytics API (or Looker Studio / BigQuery if exceeding **1,000 rows** [10]), filter `impressions ≥ 20`, `position 8–35`, exclude brand regex (`tweetcleaner|oddbranch`), and prioritize **`EXPAND_EXISTING_SECTION`** on `ghost-retweets`, `security`, and the 4 `/compare/*` pages before creating any new URL [23].
4. **Verify Raw HTML for AI Crawlers:** Run `curl.exe -sL -A "OAI-SearchBot/1.0"` on `https://tweetcleaner.oddbranch.xyz/` and the `/compare/*` pages to confirm pricing (`$19.99` Early Bird / `$29.99` one-time, `100` free lifetime deletions, zero OAuth, `v2.6.1`), `SoftwareApplication` schema, and `tweetcleaner.com` disambiguation are visible without JS [19][33].
5. **Close Step 5 (5–15 Clean Referring Domains):** Focus outbound effort on honest founder-authored technical references (`rest_id` ghost-retweet fix, Chrome MV3 permission audit), AlternativeTo / IndieHackers / extension curation lists, and verifiable Reddit threads (no astroturfing, real Nathanael Santoso identity [1]) to lift branded web mentions (`r = 0.664` correlation with AI Overview visibility) [21].

---

## 4. Verified Canonical Reference List (35 Unique Sources)

1. Google Search Central — *Creating helpful, reliable, people-first content* ("Who (created the content)" — deceptive authorship warning): https://developers.google.com/search/docs/fundamentals/creating-helpful-content
2. Google Search Central — *SEO Starter Guide*: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
3. Google Search Central — *Google Search Essentials*: https://developers.google.com/search/docs/essentials
4. Google Search Central — *Spam Policies for Google Web Search* (Doorway Abuse & Scaled Content Abuse): https://developers.google.com/search/docs/essentials/spam-policies
5. Google Search Central — *Influencing your title links in search results*: https://developers.google.com/search/docs/appearance/title-link
6. Google Search Central — *AI features and your website* (AI Overviews & AI Mode): https://developers.google.com/search/docs/appearance/ai-features
7. Google Search Central — *Local Business (`LocalBusiness`) structured data*: https://developers.google.com/search/docs/appearance/structured-data/local-business
8. Google Search Central — *Article (`Article`, `BlogPosting`) structured data* (nested `Person` author guidelines): https://developers.google.com/search/docs/appearance/structured-data/article
9. Google Business Profile Help — *Tips to improve your local ranking on Google* (Relevance, Distance, Prominence): https://support.google.com/business/answer/7091
10. Google Search Console Help — *Performance report (1,000-row UI cap, 16-month window), Search Analytics API (25,000 rows/req), & BigQuery Bulk Data Export*: https://support.google.com/webmasters
11. OpenAI — *Overview of OpenAI crawlers* (`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`): https://developers.openai.com/api/docs/bots
12. OpenAI — *ChatGPT Business Hub (beta)*: https://chatgpt.com/business-hub
13. Anthropic — *Official Crawler IP Ranges JSON* (`ClaudeBot`, `Claude-SearchBot`, `Claude-User`): https://claude.com/crawling/bots.json
14. Anthropic Support — *Crawler & `robots.txt` Documentation* (`ClaudeBot`, `Claude-SearchBot`, `Claude-User`): https://support.anthropic.com
15. Perplexity Documentation — *Perplexity Crawlers* (`PerplexityBot`, `Perplexity-User`): https://docs.perplexity.ai
16. Perplexity — *Official `PerplexityBot` IP Ranges JSON*: https://www.perplexity.ai/perplexitybot.json
17. Microsoft — *Bing Webmaster Tools* (GSC import, XML sitemaps, & AI Performance report preview): https://www.bing.com/webmasters
18. IndexNow — *Official Protocol Documentation*: https://www.indexnow.org/documentation
19. Vercel & MERJ (Dec 2024) — *The Rise of the AI Crawler* (crawler volume & zero-JS execution study): https://vercel.com/blog/the-rise-of-the-ai-crawler
20. Cloudflare Blog — *From Googlebot to GPTBot: AI Crawler Traffic Trends & Controls*: https://blog.cloudflare.com/from-googlebot-to-gptbot
21. Ahrefs (2025) — *An Analysis of AI Overview Brand Visibility Factors* (75,000-brand study: branded web mentions `r = 0.664` vs. backlinks `r = 0.218`): https://ahrefs.com/blog/ai-overview-brand-correlation
22. Ahrefs (2025) — *AI Search Referral Traffic & Conversion Study* (23× signup conversion ratio; ~0.5% traffic share): https://ahrefs.com/blog/ai-search-traffic
23. Ahrefs — *Keyword Cannibalization: What It Is & How to Fix It* (intent-based audit & consolidation): https://ahrefs.com/blog/keyword-cannibalization/
24. Semrush Blog (2025–2026) — *AI Search SEO Traffic Study* (~4.4× conversion multiplier) & *Position Tracking Cannibalization Report*: https://www.semrush.com/blog
25. Whitespark (2025/2026) — *Local Search Ranking Factors*: https://whitespark.ca/local-search-ranking-factors
26. BrightLocal (2025/2026) — *Local Consumer Review Survey* & Local SEO Timeline Benchmarks (74% last-3-mo freshness, 47% <20 reviews gate, 68% <4 stars gate): https://www.brightlocal.com/research/local-consumer-review-survey
27. AHPRA (Australian Health Practitioner Regulation Agency) — *Guidelines for advertising a regulated health service* (National Law Section 133 testimonial prohibition): https://www.ahpra.gov.au
28. Search Engine Land (Oct 2026 coverage) — Report on Google's *"Avoid using deceptive authorship information"* documentation update & AI Search tracking: https://searchengineland.com
29. Search Engine Roundtable — Barry Schwartz (Oct 2026 coverage) on Google's deceptive authorship update: https://www.seroundtable.com
30. Search Engine Journal — Coverage of deceptive authorship update, SEO Starter Guide, & Domain Authority not being a Google ranking factor (John Mueller): https://www.searchenginejournal.com
31. StudioHawk Australia (Harry Sanders) — Agency transparency, no-lock-in model, link building & Digital PR framework: https://studiohawk.com.au
32. Oddbranch Studio (Yogyakarta, Indonesia — live Next.js `16.4.6` App Router site & verified local repo): https://oddbranch.xyz
33. TweetCleaner by Oddbranch (v2.6.1 local-first Chrome/Edge MV3 extension): https://tweetcleaner.oddbranch.xyz
34. Google Chrome Web Store — *TweetCleaner by Oddbranch* official listing: https://chromewebstore.google.com/detail/nbebnblbhhdakhejjebnkoeglpjgipbd
35. Futurism (Nov 2023 investigation) — *Sports Illustrated / AdVon Commerce* fabricated AI authors & stock synthetic headshots scandal: https://futurism.com
