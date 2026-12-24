# CWS, FTC & Gumroad Review Compliance

**Research Track:** `02_review_incentive_compliance`  
**Subject:** Legality and platform policy audit of offering a $10 Gumroad discount in exchange for a 5-star review (Chrome Web Store, FTC 16 CFR Part 465, Gumroad, plus UK/AU exposure for Oddbranch's target markets)  
**Target Product / Context:** Oddbranch (solo studio in Yogyakarta, Indonesia targeting AU/NZ/SG/UK/EU/US) & TweetCleaner Chrome extension

---

## 1. Executive Verdict (Brutally Honest, Zero Hype)

* **Hard NO — do not offer a $10 Gumroad discount for a 5-star review (or *any* review).** Doing so simultaneously violates Google Chrome Web Store (CWS) Developer Program Policies, US federal law (FTC 16 CFR § 465.4), UK statutory law (DMCC Act 2024 / CMA208), Australian Consumer Law (ACCC), and Gumroad's Terms of Service.
* **CWS will nuke your extension AND your entire developer account:** Google explicitly bans *"inflating product ratings, reviews, or install counts by illegitimate means, such as fraudulent or incentivized downloads, reviews and ratings."* Under CWS's Repeat Abuse and Enforcement rules, a serious violation results in listing removal, permanent developer account termination, potential bans on *related* Google accounts, and **only one appeal allowed**.
* **Even a "neutral" incentive ($10 off for *any* honest 1–5 star review) still fails on CWS:** While FTC 16 CFR § 465.4 specifically targets *sentiment-conditioned* incentives, CWS bans **all** incentivized reviews outright—even if the user can leave 1 star and still get the $10 code, and even if they disclose it.
* **US FTC penalties hit $53,088 per violation in 2025–2026:** Codified under 16 CFR Part 465 (effective October 21, 2024), buying or incentivizing positive reviews (§ 465.4) carries statutory civil penalties up to **$53,088 per violation** (adjusted Jan 2025 and held at $53,088 through 2026). Disclosing the $10 discount **does not** legalize a sentiment-conditioned offer. The FTC shifted to active enforcement in December 2025 (warning letters requiring 5-day remediation) and 2026 litigation.
* **International exposure matches US risk (UK & AU):** Because Oddbranch sells into the UK and Australia, the UK's **DMCC Act 2024 / CMA208** (in force **April 6, 2025**, carrying direct fines up to **10% of global annual turnover or £300,000**) and Australia's **ACCC** rules ban concealed incentivized reviews, sentiment-conditioned incentives, and misleading review presentation/gating.
* **Gumroad won't protect you — it will suspend your payouts:** Gumroad explicitly allows discount codes and review reminders, *but* its Terms of Service require full compliance with consumer protection laws and authorize Gumroad to suspend accounts and retain funds if a creator's marketing is *"misleading, deceptive or otherwise create risk to Buyers, to Gumroad or to Gumroad's payment partners."*
* **Avoid the "Double-Door" / Review-Gating trap common on indie blogs:** Asking *"Are you loving TweetCleaner? Yes → CWS Review / No → Private Feedback Form"* is **review gating**. Although not a standalone section of 16 CFR Part 465, the FTC explicitly warned in the Final Rule Statement of Basis and Purpose (89 FR 68034) that review gating can violate **Section 5 of the FTC Act**, and it is explicitly banned under UK CMA208 and ACCC rules.
* **The legal, high-converting alternative is simple and zero-cost:** Trigger a **neutral, unincentivized** review prompt *after* a verified success milestone (e.g., after a user successfully cleans tweets on 2+ sessions or completes a Pro upgrade), pair it with always-visible support links, let Gumroad's Day-5 email work, and run **$10 Early Bird discounts unconditionally** with zero link to leaving a rating.

---

## 2. Deep Evidence & Breakdown

### 2.1 Google Chrome Web Store (CWS) Developer Program Policies

#### Exact Policy Language
Google's **Chrome Web Store Developer Program Policies** (`Program Policies` & `Spam and Abuse`) govern not only extension code, but *"the entire user experience of your application/extension/theme – including any marketing materials, user generated content, ads, landing pages, etc."* That means an offer posted on your Gumroad landing page, inside an email, or inside TweetCleaner's popup is directly in scope of CWS review and enforcement.

Under **Spam and Abuse**, Google states verbatim:
> *"Developers must not attempt to manipulate the placement of any extensions in the Chrome Web Store. This includes, but is not limited to, inflating product ratings, reviews, or install counts by illegitimate means, such as fraudulent or incentivized downloads, reviews and ratings."*

Under **No Cheating** (Program Policies overview):
> *"If you attempt to scam the system (for example, by misleading users, circumventing enforcement, copying the work of other developers, or manipulating your extension’s reviews or ratings) you will be banned from the Chrome Web Store."*

#### Why "$10 Off for a Review" Triggers CWS Enforcement
| Practice | CWS Policy Status | Why |
| :--- | :--- | :--- |
| **$10 Gumroad discount for a 5-star review** | **BANNED (Severe)** | Incentivized + sentiment-manipulated rating |
| **$10 Gumroad discount for *any* honest CWS review (1–5 stars)** | **BANNED** | Still an *"incentivized... review and rating"* under Spam & Abuse |
| **Unlocking Pro TweetCleaner features after clicking/leaving a review** | **BANNED** | Gated/forced engagement & incentivized review |
| **Discord / Reddit "review swap" ("I'll review yours if you review mine")** | **BANNED** | Quid-pro-quo review exchange; practitioner analyses confirm high detection risk |
| **In-app neutral prompt after successful clean (no reward)** | **ALLOWED** | Genuine unincentivized user feedback |

#### Enforcement Risks & Asymmetric Downside for a Solo Studio
* **Listing Takedown & Rating Scrubbing:** CWS automated anti-spam systems monitor rating velocity, account age/trust signals, and text clusters. Suspicious reviews are purged and listings are rejected or removed.
* **Developer Account Termination & Related-Account Contamination:** Under **Repeat Abuse**, *"Serious or repeated violations of the Chrome Web Store Distribution Agreement or these Program Policies will result in the suspension of your developer account, and possibly related developer accounts. Additionally, you may be banned from using the Chrome Web Store. In extreme cases, this may also result in the suspension of related Google services associated with your Google account."*
* **Circumvention Trap:** Under **Enforcement Circumvention**, any attempt to re-upload under a fresh account or bypass a restriction *"will result in the immediate termination of your developer account, and possibly related developer accounts."*
* **One-Shot Appeal Limit:** Under **Notification and Appeals**, *"Developers are permitted to appeal a violation decision once. After the appeal has been reviewed and a decision rendered, no further appeals will be accepted for the same violation."*
* **Support SLA Reality:** Under the CWS **Developer Agreement**, developers offering paid products/in-app purchases must maintain valid contact info and respond to customer inquiries within **3 business days** (and **24 hours** for urgent Google flags).

---

### 2.2 US FTC Final Rule on Consumer Reviews & Testimonials (16 CFR Part 465)

The FTC's **Trade Regulation Rule on the Use of Consumer Reviews and Testimonials** (89 FR 68034, codified at **16 CFR Part 465**) took effect on **October 21, 2024** and is in full active enforcement in **2025–2026**. Because it is a formal Section 18 trade regulation rule (not merely non-binding guidance), the FTC can seek direct federal civil penalties in court without first issuing a cease-and-desist order.

#### Key Provisions Relevant to Oddbranch
1. **§ 465.4 — Buying Positive or Negative Consumer Reviews (Direct Violation):**  
   Explicitly prohibits providing compensation or **other incentives** (cash, gift cards, discounts, free months, sweepstakes entries) *"in exchange for, or conditioned on, the writing or creation of consumer reviews expressing a particular sentiment, whether positive or negative."*  
   * **Crucial Legal Trap:** Merely telling buyers to disclose *"I got $10 off for this review"* **does not** cure a § 465.4 violation. If the $10 discount is conditioned on leaving a 5-star or "positive" review, it is **per se unlawful**.
2. **§ 465.5 — Insider Reviews & Material Connections:**  
   Prohibits officers, managers, employees, or their relatives from leaving undisclosed reviews, and prohibits soliciting reviews from employees/relatives without clear and conspicuous disclosure (relevant if friends/family/studio contractors leave TweetCleaner reviews).
3. **§ 465.7 — Review Suppression & Misrepresentation:**  
   Prohibits intimidating/threatening reviewers to suppress negative reviews **and** prohibits misrepresenting that displayed reviews represent all or most submitted reviews when negative reviews are being hidden or suppressed based on sentiment.
4. **FTC Endorsement Guides (16 CFR Part 255, § 255.5) — Even Neutral Incentives Require Disclosure:**  
   If you offer a $10 discount on Gumroad for an *unconditioned* honest review (1–5 stars allowed), § 465.4 might not trigger, **but** 16 CFR Part 255 treats a $10 discount as a **material connection**. Under Section 5 of the FTC Act, the business must ensure the reviewer **clearly and conspicuously discloses** that incentive inside the review itself—something you cannot enforce on CWS (and CWS bans the incentive anyway).
5. **Review Gating ("5-Star Only" / Sentiment Pre-Screening) — Statement of Basis and Purpose (89 FR 68034):**  
   While the FTC declined to add a standalone "review gating" section to Part 465's text, the Commission explicitly warned in the rule's Statement of Basis and Purpose that **review gating can still violate Section 5 of the FTC Act** if routing happy users publicly and unhappy users privately distorts the public rating profile and misleads consumers.

#### Exact Penalty Figures & 2025–2026 Enforcement Trajectory
* **Initial Civil Penalty Cap (Oct 2024):** $51,744 per violation.
* **Current Civil Penalty Cap (2025–2026):** **$53,088 per violation** (raised by inflation adjustment effective **January 17, 2025**; confirmed unchanged through **2026** per Federal Register Document `2026-18853` following OMB Memorandum M-26-11). Note that **each** unlawful solicitation, deceptive review, or non-compliant transaction can count as a separate violation.
* **Active Enforcement Timeline:**
  * **December 22, 2025:** The FTC issued formal **Warning Letters** to 10 companies under 16 CFR Part 465, demanding written confirmation of remediation within **5 days** and explicitly warning of **$53,088/violation** penalties.
  * **2026 Escalation:** The FTC transitioned from warning letters to active federal/state enforcement lawsuits targeting review manipulation and undisclosed insider reviews (e.g., May 2026 joint action).

---

### 2.3 Cross-Border Legal Exposure for Oddbranch (UK & Australia)

Since Oddbranch targets **AU, NZ, SG, UK, EU, and US**, US FTC rules are not the only statutory risk:
* **United Kingdom — DMCC Act 2024 & CMA Guidance (`CMA208`, published April 4, 2025; in force April 6, 2025):**  
  Makes **fake reviews** and **concealed incentivised reviews** automatic ("banned") unfair commercial practices without needing proof that a specific consumer was misled. Also explicitly bans **misleading presentation**—including cherry-picking positive reviews, filtering out negative ratings, or tying refunds/support resolutions to removing negative reviews. Imposes a positive duty to take *"reasonable and proportionate steps"* and grants the CMA direct fining powers up to **10% of global annual turnover or £300,000** (whichever is greater).
* **Australia — Australian Consumer Law (ACCC Online Reviews Guidance):**  
  Incentives must be **review-neutral** (identical reward for a 1-star or 5-star review) and **prominently disclosed**; **review gating** (steering happy customers to public platforms and unhappy ones to private forms) and **selective omission** of genuine negative reviews violate the ACL, carrying multi-million-dollar corporate penalty precedents and court-enforceable undertakings.

---

### 2.4 Gumroad Policies, Built-In Mechanics & Traps

#### What Gumroad Allows vs. Prohibits
* **Ratings & Reviews (`gumroad.com/help/article/222-product-ratings-on-gumroad`):**
  * Buyers can rate (1–5 stars) and leave written reviews within **1 year** of purchase (for memberships with free trials, only *after* the first successful charge).
  * Gumroad **automatically sends a review reminder email 5 days post-purchase** for digital products (90 days for physical), which creators can toggle on/off in Settings.
  * Creators can also solicit reviews via Gumroad **Emails** or **Workflows**, reply publicly (`Respond`), export ratings in Sales CSVs, and embed selected reviews into product descriptions.
* **Discounts (`gumroad.com/help/article/128-discount-codes`):**
  * Creators can create fixed-dollar (`$10 off`) or percentage discount codes under **Checkout → Discounts**, apply them via URL parameters, or toggle **"Automatically apply discount code"** in the product editor (which shows crossed-out original pricing to all buyers).
  * Creators must **never** buy their own products to test or gift; Gumroad instructs using a **100% off discount code** instead.
* **Terms of Service Compliance Risk (`gumroad.com/terms`):**
  * Section on consumer compliance obligates creators to *"comply with all applicable laws, regulations, advisories, and policies related to consumer protection"* and refrain from *"false, deceptive, or misleading"* representations.
  * Gumroad reserves the right to **suspend or terminate accounts and retain/withhold funds** if *"Supplier's Products, Supplier Properties, marketing or other Content are misleading, deceptive or otherwise create risk to Buyers, to Gumroad or to Gumroad's payment partners."*

#### Two Gumroad-Specific Traps to Avoid
1. **The "Refund-to-Delete-Rating" Trap:** Gumroad's help docs note technically that issuing a full refund removes a buyer's rating from public averages. Do **not** abuse full refunds to scrub legitimate 1-star reviews or offer refunds conditioned on deleting/changing a review—that constitutes deceptive review suppression under **16 CFR § 465.7**, **UK CMA208**, and **ACCC** rules.
2. **Hiding Ratings Kills Discovery:** Turning off public rating display in Gumroad's Discover settings immediately **removes your product from Gumroad Discover search**. Keep public ratings enabled and build them cleanly.

---

### 2.5 The 100% Compliant Indie Playbook: Proven Ways to Earn CWS & Gumroad Reviews

Because CWS ranking heuristics factor in **ratings count, average score, and downloads-vs.-uninstalls ratio** (`developer.chrome.com/docs/webstore/discovery`), you want steady, organic review velocity without triggering spam filters or gating rules.

#### SOP 1: Milestone-Triggered Neutral In-App Prompt (CWS)
* **Trigger Logic (`chrome.storage.local`):** Never prompt on install (`onInstalled`). Track meaningful value events—e.g., show once after the user completes **2+ successful tweet-cleaning batches** (or deletes **50+ tweets** cleanly) across **2+ separate days**, and never re-prompt after dismissal (`reviewPromptDismissed: true`).
* **Direct Review Deep Link (`developer.chrome.com/docs/webstore/support-users`):** Link straight to your review tab so users don't have to hunt for it:  
  `https://chromewebstore.google.com/detail/{YOUR_EXTENSION_ID}/reviews`
* **Compliant Neutral Copy (No Gating, No Reward):**  
  > **Headline:** *"Saved time with TweetCleaner?"*  
  > **Body:** *"TweetCleaner is built by a solo indie developer. If you have 20 seconds, an honest rating on the Chrome Web Store helps other users discover it."*  
  > **Primary CTA:** `Leave an Honest Review` (links to `/reviews`)  
  > **Secondary Link (always visible in UI too):** `Report a bug / Need help?` (links to support email/form)  
  > **Dismiss:** `No thanks`
* **Why This Is Legal & Safe:** It never asks *"Are you happy?"* to block unhappy users from the `/reviews` link (no review gating), never asks for "5 stars," and offers zero discount/perk.

#### SOP 2: Always-On Support Deflection & Fast Turnaround (Prevents 1-Star Bug Reviews)
* **Enable CWS Support Hub:** In CWS Developer Dashboard → Account management → turn on **Visibility** under `Item support`, and enable **Item review completed** email alerts (`developer.chrome.com/docs/webstore/support-users`).
* **In-Popup "Report Bug" Button:** Most 1-star CWS reviews happen because X/Twitter changed its DOM and a user had nowhere fast to message you. Put a 1-click **Support / Bug Report** link in the popup footer.
* **Reply Publicly + Follow Up Privately:** CWS **does not notify users** when you reply to a review—but future buyers *read* your replies, and users can update their rating anytime. When someone emails support and you ship a fix, send a neutral close-loop note:  
  > *"Glad that's working for you now! If you ever feel like sharing an honest update on your experience on the Chrome Web Store, it really helps me out as an independent developer—no pressure at all."*

#### SOP 3: Gumroad Day-5 Reminder + Day-7 Founder Follow-Up (Zero Quid-Pro-Quo)
* **Keep Gumroad's Built-In Day-5 Email Active:** It natively routes buyers to their Library Reviews page with zero extra engineering.
* **Optional Day-7 Founder Email (Plain Text, Unincentivized):**  
  > *Subject:* Quick check-in on TweetCleaner  
  > *Body:* "Hey [Name], Nathanael here—I build TweetCleaner. Just checking that everything worked smoothly when cleaning up your X/Twitter archive. If anything felt clunky or broke, reply directly to this email and I'll fix it. And if it saved you a headache, leaving an honest rating in your Gumroad Library or on the Chrome Web Store helps a ton. Thanks for supporting an indie studio!"

#### SOP 4: Unconditional Early Bird / Launch Discounts (Separate From Reviews)
* Offer a **$10 Early Bird discount** (e.g., `$29 → $19` using a Gumroad code or `Automatically apply discount code`) **openly to all early-adopter buyers** or via launch announcements on X, Reddit (`r/SideProject`, `r/chrome_extensions`), or Product Hunt.
* **Strict Rule:** Zero mention of reviews anywhere on the discount banner, checkout page, or coupon delivery email.

---

## 3. Direct Action Rules for Oddbranch

Tailored directly to **Nathanael / Oddbranch (Yogyakarta → AU/NZ/SG/UK/EU/US) & TweetCleaner**:

### DO (Safe, Legal, High-Leverage)
* **DO** decouple discounts from reviews completely—run `$10 Early Bird` or seasonal codes unconditionally at Gumroad checkout (`Automatically apply discount code` or public promo link).
* **DO** implement a neutral, dismissible in-extension prompt in TweetCleaner triggered after a real success milestone (e.g., `tweetsDeleted >= 50` or `successfulRuns >= 2`) pointing to `https://chromewebstore.google.com/detail/{EXTENSION_ID}/reviews`.
* **DO** keep an always-visible `"Found a bug? Contact support"` link in TweetCleaner's popup/options page AND enable CWS **Support Hub** + **Item review completed** email alerts so you catch DOM/API breakages before they become 1-star reviews.
* **DO** keep Gumroad's Day-5 automatic review reminder enabled and keep public ratings visible (disabling ratings removes TweetCleaner from Gumroad Discover).
* **DO** respond publicly, calmly, and helpfully to any negative CWS or Gumroad reviews—not to argue, but to show prospective AU/UK/US buyers that an active developer maintains the tool (and adhere to CWS's 3-business-day support SLA).
* **DO** require clear disclosure if any friend, contractor, or beta tester who received free Pro access ever writes a public testimonial on your landing page (`#ad` / *"Received free Pro access"* — and keep them off CWS reviews entirely).

### DON'T (Account-Killing or Law-Breaking)
* **DON'T** offer a `$10 Gumroad discount`, free Pro license, extended trial, or feature unlock in exchange for a **5-star review** (violates CWS Spam & Abuse, FTC 16 CFR § 465.4 [$53,088/violation], UK CMA208 [10% global turnover], ACCC, and Gumroad ToS).
* **DON'T** offer a `$10 Gumroad discount` for an **"honest review"** either—even if neutral, CWS bans *all* incentivized reviews, and FTC Part 255 / UK CMA208 / ACCC require prominent reviewer disclosures you cannot enforce inside CWS.
* **DON'T** build a **"Double-Door" sentiment gate** (`"Love TweetCleaner? Yes → CWS / No → Email me"`). Even though indie blogs suggest it, it risks FTC Section 5 action (89 FR 68034) and violates UK CMA208 and ACCC rules.
* **DON'T** participate in Discord/Reddit/Slack **"review swaps"** or review-exchange credit sites; CWS treats reciprocal swaps as illegitimate review manipulation.
* **DON'T** issue full refunds on Gumroad *for the purpose of erasing* legitimate 1-star reviews or tell unhappy buyers *"I'll refund you if you remove your review"* (deceptive review suppression under § 465.7, CMA208, and ACCC).
* **DON'T** ask friends, family, or studio accounts on the same IP/Google workspace to drop launch 5-star reviews—CWS spam filters flag correlated accounts and § 465.5 penalizes undisclosed insider reviews.

---

## 4. Verified Sources (20 Independent URLs)

| # | Source Title | Domain / Publisher | Verified URL | Key Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Chrome Web Store — Program Policies | Google (`developer.chrome.com`) | https://developer.chrome.com/docs/webstore/program-policies/policies | Bans review/rating manipulation ("No cheating"), allows only **one appeal**, and warns of developer & related Google account bans for Repeat Abuse. |
| 2 | Chrome Web Store — Spam and Abuse | Google (`developer.chrome.com`) | https://developer.chrome.com/docs/webstore/program-policies/spam-and-abuse | Explicitly prohibits *"inflating product ratings, reviews, or install counts by illegitimate means, such as fraudulent or incentivized downloads, reviews and ratings."* |
| 3 | Chrome Web Store — Enforcement Circumvention | Google (`developer.chrome.com`) | https://developer.chrome.com/docs/webstore/program-policies/enforcement | Any attempt to circumvent enforcement results in immediate termination of developer and related accounts. |
| 4 | Chrome Web Store — Manage User Feedback | Google (`developer.chrome.com`) | https://developer.chrome.com/docs/webstore/support-users | Documents direct `/reviews` link format, Support Hub toggle, review email alerts, and fact that users aren't notified of developer replies. |
| 5 | Chrome Web Store — Discovery on CWS | Google (`developer.chrome.com`) | https://developer.chrome.com/docs/webstore/discovery | Confirms store ranking uses user ratings plus usage stats (downloads vs. uninstalls over time). |
| 6 | Chrome Web Store — Developer Agreement | Google (`developer.chrome.com`) | https://developer.chrome.com/docs/webstore/program-policies/terms | Contract requiring accurate contact info and 3-business-day support response for paid items (24 hours for urgent Google notices). |
| 7 | 16 CFR Part 465 — Rule on the Use of Consumer Reviews and Testimonials | Electronic Code of Federal Regulations (`ecfr.gov`) | https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465 | Codified federal law prohibiting fake reviews (§ 465.2), buying positive/negative reviews (§ 465.4), undisclosed insider reviews (§ 465.5), and suppression (§ 465.7). |
| 8 | Final Rule & Statement of Basis and Purpose (89 FR 68034) | Federal Register (`federalregister.gov`) | https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials | Official Aug 22, 2024 final rule (effective Oct 21, 2024); explains why review gating can still violate Section 5 of the FTC Act. |
| 9 | Consumer Reviews and Testimonials Rule: Questions and Answers | US Federal Trade Commission (`ftc.gov`) | https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers | Official FTC staff Q&A clarifying rule scope, sentiment-conditioned incentives, and insider disclosures. |
| 10 | FTC Publishes Inflation-Adjusted Civil Penalty Amounts for 2025 | US Federal Trade Commission (`ftc.gov`) | https://www.ftc.gov/news-events/news/press-releases/2025/02/ftc-publishes-inflation-adjusted-civil-penalty-amounts-2025 | Raised maximum FTC civil penalty for rule violations (including Part 465) to **$53,088 per violation** effective Jan 17, 2025. |
| 11 | Civil Penalty Inflation Adjustments (2026 Confirmation) | Federal Register (`federalregister.gov`) | https://www.federalregister.gov/documents/2026/09/15/2026-18853/civil-penalty-inflation-adjustments | Confirms 2026 civil penalty levels remained unchanged at **$53,088 per violation** following OMB Memorandum M-26-11. |
| 12 | Five Stars, Zero Tolerance: FTC Turns Up Enforcement Under Consumer Review Rule | Benesch Law (`beneschlaw.com`) | https://www.beneschlaw.com/insight/five-stars-zero-tolerance-ftc-turns-up-enforcement-under-consumer-review-rule/ | Apr 6, 2026 legal analysis detailing Dec 2025 FTC warning letters (5-day remediation demand), $53,088/violation exposure, and fact that disclosures don't cure § 465.4. |
| 13 | Under Review: FTC Puts Companies on Notice with Consumer Reviews Rule Warning Letters | Morrison Foerster (`classdismissed.mofo.com`) | https://classdismissed.mofo.com/topics/under-review-ftc-puts-companies-on-notice-with-consumer-reviews-rule-warning-letters | Breaks down the Dec 22, 2025 FTC warning letters to 10 companies and the 6 targeted violation categories. |
| 14 | Final Rule Announced: FTC Strengthens Enforcement Capacity Against Deceptive Reviews | Crowell & Moring (`crowell.com`) | https://www.crowell.com/en/insights/client-alerts/final-rule-announced-the-ftc-strengthens-its-enforcement-capacity-against-deceptive-reviews-and-testimonials | Legal analysis of 16 CFR Part 465's six prohibited categories and alignment with the 2023 Endorsement Guides (16 CFR Part 255). |
| 15 | Gumroad Terms of Service | Gumroad (`gumroad.com`) | https://gumroad.com/terms | Requires compliance with all consumer protection laws; authorizes account suspension and fund holds for deceptive/misleading marketing. |
| 16 | Product Ratings and Reviews on Gumroad | Gumroad Help Center (`gumroad.com`) | https://gumroad.com/help/article/222-product-ratings-on-gumroad | Documents 1-year review window, Day-5 auto-reminder emails, Discover delisting if ratings are hidden, and refund/rating mechanics. |
| 17 | Discount Codes on Gumroad | Gumroad Help Center (`gumroad.com`) | https://gumroad.com/help/article/128-discount-codes | Documents creation of dollar/percent discounts, auto-apply checkout discounts, and 100%-off codes instead of self-purchases. |
| 18 | Fake Reviews Guidance (CMA208, DMCC Act 2024) | UK Competition & Markets Authority (`gov.uk`) | https://www.gov.uk/government/publications/fake-reviews | UK statutory guidance (in force Apr 6, 2025): bans concealed incentivised reviews and misleading cherry-picking/gating; fines up to 10% of global turnover or £300k. |
| 19 | Online Reviews Guidance for Business | Australian Competition & Consumer Commission (`accc.gov.au`) | https://www.accc.gov.au/business/advertising-and-promotions/online-reviews-for-product-and-services | Australian Consumer Law rules requiring incentives to be review-neutral and prominently disclosed, and banning review gating/selective omission. |
| 20 | Chrome Extension Review Exchange: Rules and Real Risks | DEV.to / ExtensionBooster (`dev.to`) | https://dev.to/extensionbooster/chrome-extension-review-exchange-rules-and-real-risks-21m2 | Practitioner breakdown showing why even "real-user" review swaps and credit exchanges violate CWS Spam & Abuse and trigger detection/bans. |
