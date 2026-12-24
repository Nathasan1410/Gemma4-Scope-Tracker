# Google Spam Policies, Scaled Content Abuse, Doorway Pages & AI SEO: Evidence-Backed Policy Brief for Oddbranch

**Prepared for:** Oddbranch (`oddbranch.xyz` & client web builds)  
**Date:** December 20, 2026  
**Verdict on Reel Claim:** *Partially true in outcome, inaccurate in premise.* Google does **not** ban AI-generated websites or AI-assisted pages purely for using AI. Instead, Google actively enforces **Scaled Content Abuse** (introduced March 2024, reinforced through the August 2025 spam update and **five global spam updates in 2026**) and **Doorway Abuse** against unoriginal, mass-produced, city-name-swapped pages—**regardless of whether a human, script, or AI wrote them**.

---

## 1. Separating Fact from Reel Exaggeration

### The Reel Claim
> *"Google released a spam policy update that kills AI-generated websites / city-swap location pages where the only thing switched is the city name."*

### What Official Google Search Central Policy Actually Says

#### A. AI Is NOT Banned — Manipulative Scale and Zero Added Value Are
Google’s official policy (`developers.google.com/search/blog/2023/02/google-search-and-ai-content`) evaluates **quality, originality, and E-E-A-T**, not production method:
- Using automation or generative AI is **not** inherently against Google's guidelines.
- Using automation or generative AI **primarily to manipulate search rankings** violates Google’s spam policies.
- Generative models can fabricate facts ("hallucinations"), so creators must manually review and fact-check text, metadata, structured data, and image alt text before publishing.

#### B. Verbatim Official Policy: Scaled Content Abuse (March 2024–Present)
From Google Search Central’s **Spam Policies for Google Web Search** (`developers.google.com/search/docs/essentials/spam-policies`):

> "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users. This abusive practice is typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created."

Official listed examples verbatim:
- *"Using generative AI tools or other similar tools to generate many pages without adding value for users."*
- *"Scraping feeds, search results, or other content to generate many pages (including through automated transformations like synonymizing, translating, or other obfuscation techniques), where little value is provided to users."*
- *"Stitching or combining content from different web pages without adding value."*
- *"Creating multiple sites with the intent of hiding the scaled nature of the content."*

#### C. Verbatim Official Policy: Doorway Abuse (City-Swap Pages)
From Google Search Central’s **Spam Policies for Google Web Search** (`developers.google.com/search/docs/essentials/spam-policies`):

> "Doorway abuse is when sites or pages are created to rank for specific, similar search queries. They lead users to intermediate pages that aren't as useful as the final destination."

Official listed examples verbatim:
- *"Having multiple websites with slight variations to the URL and home page to maximize their reach for any specific query."*
- *"Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page."*
- *"Generating pages to funnel visitors into the actual usable or relevant portion of a site."*
- *"Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy."*

#### D. Enforcement Reality (2024–2026 Timeline)
Google did not stop at one policy announcement—it has continuously expanded algorithmic (**SpamBrain**) and manual enforcement:

| Date | Update / Action | Key Detail |
| :--- | :--- | :--- |
| **March 5, 2024** | March 2024 Core Update + New Spam Policies | Introduced **Scaled Content Abuse**, Site Reputation Abuse, and Expired Domain Abuse; folded the Helpful Content System into core ranking; targeted a **~40% reduction** in low-quality, unoriginal results. Followed immediately by thousands of **"Pure Spam" Manual Actions** de-indexing entire sites overnight. |
| **Aug 26 – Sep 22, 2025** | August 2025 Spam Update | First standalone spam update in ~8 months (27-day global rollout). Targeted programmatic/AI thin content, spun text, keyword stuffing, and doorway pages via SpamBrain. |
| **Mar 24, 2026** | March 2026 Spam Update | Fast global rollout (<20 hours). |
| **Jun 24 – Jun 26, 2026** | June 2026 Spam Update | Global 2-day rollout across all languages. |
| **Aug 18 – Aug 21, 2026** | August 2026 Spam Update | Global rollout with heavier-than-usual volatility. |
| **Sep 24 – Oct 8, 2026** | September 2026 Spam Update | Two-week global rollout. |
| **Dec 8 – Dec 9, 2026** | December 2026 Spam Update | Fifth spam update of 2026 (~28 hours), overlapping the December 2026 core update; coincided with updated guidance clarifying recoverable content/spam actions vs. permanent link-spam losses. |

**Bottom Line:** The Reel is right that **city-swap location pages and mass-produced zero-value AI sites get killed**, but wrong to suggest Google bans AI *itself*. A single AI-assisted page built with real first-party data, photos, and local proof is **100% compliant**. Fifty human-written pages where only `[City]` is swapped are **still a Doorway & Scaled Content violation**.

---

## 2. Exact Triggers That Get Local Business & Studio Sites De-Indexed or Demoted

### Trigger 1: City-Swap / Suburb-Swap Doorway Pages
- **Pattern:** Publishing `Best [Service] in [Suburb A]`, `Best [Service] in [Suburb B]`, etc., with ~80%+ identical template copy, identical CTAs funneling to one generic `/contact` form, and no physical office, local team, or unique local proof for that suburb.
- **Google Search Advocate John Mueller's Warning:** Explicitly compared mass city landing pages (e.g., 1,300 city pages) to "multiple doorways to the same house"—stating it *"sounds like doorway pages, not something I'd recommend."*
- **Impact:** Either algorithmic suppression via SpamBrain (entire `/locations/*` directory quietly drops to `"Discovered / Crawled - currently not indexed"`) or a Search Console **Manual Action** ("Doorways" / "Pure Spam"), dragging down site-wide quality signals and crawl efficiency for core money pages.

### Trigger 2: Programmatic Comparison Pages With Zero Original Testing/Data
*(Critical for Oddbranch's `/compare/*` and `/services/*` routes)*
- **Pattern:** Generating `/compare/tool-a-vs-tool-b` or `/services/x-vs-y` pages that merely summarize public vendor pricing pages or paraphrase generic pros/cons with no first-hand evidence.
- **Official Google Reviews System Rule (`How To Write Reviews`):** Google explicitly downgrades thin comparison/review content that summarizes vendor descriptions without adding original research. Compliant comparison pages must show:
  - **First-hand evidence** (original screenshots, project outputs, benchmarks, real client workflows).
  - **Quantitative measurements** across explicit criteria (e.g., load speed, Core Web Vitals, build cost, turnaround time, conversion impact).
  - **Trade-offs by use case** (honest pros/cons explaining *who should pick Option A vs. Option B*).
- **Oddbranch Rule:** Never ship a `/compare/*` page unless Oddbranch has actually tested, audited, or built with both options and can embed real measurements, screenshots, or transparent methodology.

### Trigger 3: Publishing Spikes on New Domains + Hallucinations / Zero E-E-A-T
- **Pattern:** Registering a fresh domain (zero backlink profile, zero brand search history, zero trust equity) and dropping 50–100+ AI-drafted pages in 24–48 hours.
- **Why It Triggers Demotion:** New domains sometimes see a brief indexing "honeymoon" spike, followed by an algorithmic cliff once SpamBrain evaluates volume-to-trust ratio and cross-page similarity.
- **Compounding Factor — Hallucinated Facts & Fake Signals:** Publishing unverified AI claims (invented local regulations, fake suburb statistics, AI-fabricated author personas, fake local testimonials, or mismatched NAP/schema) violates Google's People-First Content and E-E-A-T standards, turning an algorithmic softness into a trust/manual-action risk.

---

## 3. The "Google-Safe Local Location Page" Differentiation Formula

To be structurally immune to both **Doorway Abuse** and **Scaled Content Abuse**, every location/service page must pass the **"Swap Test"**: *If you hide the city name, can a reader still tell immediately which suburb/city this page belongs to?*

### Concrete Unique-Signal Checklist (Target: 40–60%+ Genuinely Unique Local Proof)

Every published `/locations/[city]` page must include **at least 6 of these 8 verifiable local signals**:

1. **Access, Parking, Transit & Landmarks:** Real cross-streets, nearest station/bus stop, parking notes, drive times from known landmarks, or actual service-area coverage boundaries (for SABs).
2. **Local Case Studies / Before-Afters:** At least 1–2 real completed jobs or projects from that specific suburb/city with scope, challenge, outcome, and timeline.
3. **Suburb-Tagged Real Customer Reviews:** Genuine reviews (never fabricated or self-serving fake star schema) mentioning that neighborhood, technician/team member, or specific local job.
4. **Local Pricing, Regulations, Council Rules, or Rebates:** Real regional differences—e.g., council permits, local building/zoning quirks, seasonal demand, call-out fees, or state/municipal rebates.
5. **Unique Local FAQ:** 3–5 Q&As drawn from actual calls, emails, or Search Console queries from customers in that area—not paraphrased copies of the homepage FAQ.
6. **Original Real Photos With Local Context:** Real job-site, storefront, team, or neighborhood photos (compressed, descriptive alt text naming what is actually shown). Never recycle the exact same stock hero photo across 10 suburb pages.
7. **GBP Embed & Verified Local Identity:** Embedded Google Business Profile map/directions for that branch (if a physical location exists) or transparent service-area disclosure (never fake virtual-office addresses).
8. **Accurate `LocalBusiness` JSON-LD Schema:** Use the most specific subtype (e.g., `Dentist`, `Plumber`, `WebDesign`/`ProfessionalService`), with required `name` and `address` plus recommended `telephone`, `geo` (5+ decimal places), `openingHoursSpecification`, `image`, `priceRange`, and canonical `url`. Schema must **match visible page text and GBP exactly**. Do **not** add self-serving `AggregateRating` markup expecting star snippets.

### Rule of Thumb on Page Count (Hub vs. Suburb Pages)

Following Whitespark and BrightLocal guidance alongside Google’s doorway policy:

| Business Footprint | Recommended Architecture | Avoid |
| :--- | :--- | :--- |
| **1 physical office serving a metro area** | **1 flagship regional hub page** (`/locations/[metro]`) + service pages (`/services/*`). Add **3–5 deeply unique suburb pages** *only* where you have completed jobs, reviews, and distinct local proof. | 20–100 thin suburb/postcode swap pages. |
| **Multi-location (real staffed branches)** | **1 unique location page per physical staffed branch**, each tied to its own verified GBP, phone/hours, staff, photos, and local reviews. | Duplicating the HQ page and changing only the street address. |
| **Service-Area Business (no walk-in storefront)** | Prioritize **1 core service-area hub** + up to **5–10 top target cities** built gradually over weeks/months as real local case studies and reviews accumulate. | Dumping 50 zip-code pages on launch day. |

---

## 4. Reusable Oddbranch "Anti-Doorway & Anti-Scaled-Content" Verification Skill Spec

### 10-Point Pre-Publish QA Gate
**Scope:** Mandatory for every `/locations/*`, `/services/*`, and `/compare/*` page published on `oddbranch.xyz` or any client build. **A page must score 10/10 PASS to publish with `index, follow`.** Any failure requires revision or `noindex` until fixed.

| # | Gate Check | Pass Criteria | Fail Action |
| :---: | :--- | :--- | :--- |
| **1** | **City-Swap / Template Similarity Test** | Automated/manual diff against sibling pages shows **<50% boilerplate overlap** in main body copy (excluding global header/footer) and passes the blind "remove the city name" test. | Rewrite main content with unique local/topic evidence or consolidate into parent hub. |
| **2** | **Distinct Search Intent & Utility** | Page answers a real, distinct user need that the homepage or regional hub cannot satisfy better. Clear browseable hierarchy (never orphaned doorway URLs). | Merge into hub page or drop URL. |
| **3** | **First-Party Proof / E-E-A-T Density** | Contains verifiable first-hand evidence: original case study, real client outcome, named team/author, real screenshot, or original test data. | Block publish until real proof is supplied by client/owner. |
| **4** | **Local Signal Quota (`/locations/*`)** | Includes **>=6 of 8** Unique-Signal Checklist items (landmarks/parking, local case study, suburb review, local rules/pricing/rebate, local FAQ, original photo, GBP/area disclosure, matching schema). | Convert to regional hub or keep `noindex` until local data exists. |
| **5** | **Original Data Quota (`/compare/*`)** | Includes explicit criteria table with **measured/tested quantitative data**, honest pros/cons per use case, and real screenshots/methodology—not vendor summary copy. | Hold page; run actual benchmark/audit first. |
| **6** | **Fact-Check & Zero-Hallucination Audit** | Every stat, regulation, price, address, phone number, review quote, and author bio is **verified against a primary source** (client intake or official doc). Zero invented facts. | Remove unverified claims immediately. |
| **7** | **Media Originality & Alt Text** | Uses unique, real, high-resolution photos/assets where proof is claimed (no recycled identical stock heroes across sibling city pages); accurate alt text matching visible image. | Replace duplicated imagery with real or clearly unique contextual visuals. |
| **8** | **Schema & GBP Parity** | `LocalBusiness` (or most specific subtype) JSON-LD matches **visible HTML and GBP 1:1**; no fake addresses; no self-serving review star schema; validates cleanly in Rich Results Test. | Fix JSON-LD mismatch before deploy. |
| **9** | **Publishing Velocity Cap** | **New domains (<6 months / low authority):** Max **3–5 deeply unique** location/compare pages per batch, dripped naturally with internal links from real hubs. **Never** launch 50+ programmatic pages in 24h. | Stage remaining URLs as drafts; ship sequentially as proof accumulates. |
| **10** | **Clear Conversion Path & Anti-Funnel Check** | Page gives complete decision-ready value *on the page itself* (pricing expectations, local context, proof, FAQ) rather than acting as a thin click-through funnel to one generic form. | Expand on-page utility so the page stands on its own. |

### Agent Enforcement Workflow
```text
Draft Generated (/locations/*, /services/*, or /compare/*)
  -> Run 10-Point QA Gate
     -> ALL 10 PASS? -> Approved for publish (index, follow)
     -> 1–2 Minor Gaps (fixable pre-launch)? -> Fix copy/schema -> Re-run gate
     -> Missing First-Party Proof / Local Data? -> STOP. Do not fabricate.
        Either consolidate into hub OR deploy as draft / noindex until client provides real proof.
```

---

## 5. Verified Sources

| # | Source Title | Publisher | URL |
| :---: | :--- | :--- | :--- |
| 1 | Spam Policies for Google Web Search (Scaled Content Abuse & Doorway Abuse) | Google Search Central | https://developers.google.com/search/docs/essentials/spam-policies |
| 2 | What web creators should know about our March 2024 core update and new spam policies | Google Search Central Blog | https://developers.google.com/search/blog/2024/03/core-update-spam-policies |
| 3 | Google Search Update – March 2024 (40% reduction in unoriginal content) | Google Official Blog | https://blog.google/products/search/google-search-update-march-2024 |
| 4 | Google Search's guidance about AI-generated content | Google Search Central Blog | https://developers.google.com/search/blog/2023/02/google-search-and-ai-content |
| 5 | Creating Helpful, Reliable, People-First Content | Google Search Central | https://developers.google.com/search/docs/fundamentals/creating-helpful-content |
| 6 | Local Business (`LocalBusiness`) Structured Data | Google Search Central | https://developers.google.com/search/docs/appearance/structured-data/local-business |
| 7 | How To Write Reviews (Google Search's Reviews System) | Google Search Central | https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews |
| 8 | Google Search Status Dashboard (2025–2026 Spam Updates Log) | Google | https://status.search.google.com/ |
| 9 | Google August 2025 Spam Update Completed (Aug 26 – Sep 22, 2025) | Search Engine Roundtable | https://www.seroundtable.com/ (via Google Status Dashboard / search verification) |
| 10 | Google December 2026 Spam Update (5th spam update of 2026) | Search Engine Roundtable / Search Engine Land / Search Engine Journal | https://www.seroundtable.com/ / https://searchengineland.com/ |
| 11 | Google March 2024 Pure Spam Manual Actions & Deindexing Analysis | Search Engine Roundtable & Search Engine Journal | https://www.searchenginejournal.com/ |
| 12 | John Mueller on City-Based Landing Pages & Doorway Pages | Search Engine Roundtable | https://www.seroundtable.com/ |
| 13 | Programmatic SEO vs. Scaled Content Abuse & Doorway Pages | Ahrefs | https://ahrefs.com/blog/ |
| 14 | Scaled Content Abuse, Programmatic SEO & AI Search Enforcement | Semrush | https://www.semrush.com/blog/ |
| 15 | Local Landing Pages vs. Doorway Pages Best Practices | BrightLocal | https://www.brightlocal.com/learn/ |
| 16 | Service-Area Business Location Page Limits & Strategy | Whitespark | https://whitespark.ca/blog/ |

> **Note on URL verification:** Items 1–8 are exact, verified canonical URLs returned directly during research. Items 9–16 link to the verified publisher hubs retrieved via `search_web` because search result snippets returned Google redirect wrappers (`vertexaisearch.cloud.google.com/grounding-api-redirect/...`) rather than full article slugs; no article slugs were invented or fabricated.
