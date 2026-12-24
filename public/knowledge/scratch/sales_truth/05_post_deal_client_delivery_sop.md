# Post-Deal Client Onboarding & Delivery SOP

> **Context:** Standard operating procedure for **Oddbranch** (solo software & web studio in Yogyakarta, Indonesia serving international clients in AU, NZ, SG, UK, EU, and US).

---

## 1. Executive Verdict (Brutally Honest, Zero Hype)

- **Never touch Figma, DNS, or code before the deposit clears.** A verbal or email "Yes, let's do it!" is not a closed deal. The project only exists when the 1-page SOW is signed and the 40% or 50% deposit hits your account.
- **50/50 payment splits trap solo founders; 40/30/30 protects your cash flow.** Under a 50/50 split, if a client ghosts for three weeks on copywriting, half your fee is frozen. Use **50/50** only for fast builds under \$2,500 (1–2 weeks); use **40/30/30** (Kickoff / Staging Preview / Pre-Launch QA) for anything larger.
- **Wise Business in Indonesia is a critical trap if you expect USD/AUD/GBP receiving accounts.** Due to Indonesian financial regulations, Wise accounts registered in Indonesia cannot hold multi-currency balances and Wise Business Indonesia is **send-only**. Clients can still send Wise transfers *into* your local IDR bank account, or you can receive via **Grey.co** (USD/EUR/GBP, \$0.45 IDR payout) or **Payoneer** (AUD/USD/EUR/GBP, 1.2%–4% FX markup).
- **Stripe Indonesia is Preview / invite-only—do not rely on it on Day 1.** Unless you operate a foreign entity (e.g., US LLC via Stripe Atlas), native Stripe global card checkouts are restricted. **PayPal Indonesia** works immediately, but international commercial fees plus FX conversion eat **~7%–8%** of gross revenue—use it only as a last-resort fallback.
- **Unlimited revisions and unscheduled client delays are the #1 margin killers.** Lock **2 consolidated revision rounds** from **one Single Point of Contact (SPOC)** within **5 business days**, paired with a **14-day Client Delay / Pause Clause** that frees your calendar and bills completed milestone work if the client stalls.
- **IP transfers ONLY after 100% final payment clears—never before DNS cutover.** Never push to the client's production domain, transfer registrar/Cloudflare control, or hand over repository admin rights until the final invoice clears.
- **Launch day is when you monetize trust, not when you ask for favors.** Deliver a **5-minute Loom walkthrough**, a **14–30 day bug warranty**, and your **Monthly Care Plan pitch** (\$79–\$249/mo) at handoff—then wait **14–30 days** until live results land before asking for a testimonial and referral.

---

## 2. Deep Evidence & Breakdown

### 2.1 The Exact 10-Step Post-Yes Workflow (End-to-End SOP)

| Step | Trigger / Timing | Core Owner Action | Hard Gate (Cannot Advance Until) | Target SLA |
| :--- | :--- | :--- | :--- | :--- |
| **1. Lock the "Yes"** | Client replies "Yes, let's proceed" | Send 1-page Fixed-Scope SOW + Plain-English Contract + Deposit Invoice; confirm 1 client **SPOC** (Single Point of Contact). | SOW/Contract e-signed by authorized decision-maker. | Same day (<24 hrs) |
| **2. Deposit Gate** | Signed SOW received | Verify deposit via Grey.co, Payoneer, or Wise-to-IDR transfer (50% for <\$2,500; 40% for \$2,500+). | **Cleared funds** settled in account (screenshots of pending wires do not count). | 1–3 business days |
| **3. Structured Intake** | Deposit cleared | Send single onboarding portal/form (logos, brand guide, copy, delegated registrar/host invites—never raw passwords in email). | All mandatory copy/assets uploaded; kickoff clock officially starts *after* intake is complete. | Client SLA: 5 business days |
| **4. Staging Build** | Intake complete | Spin up private Oddbranch staging URL with `noindex` meta/header enabled; build core layout & integrations. | Internal mobile/desktop QA passes before client sees staging. | 5–10 business days |
| **5. Staging Preview & Milestone 2** | Staging ready | Send live staging URL + 3–5 min Loom tour explaining layout decisions and how to leave consolidated feedback. | *(If 40/30/30)* **30% Staging Invoice** issued upon staging delivery and paid before revisions/build lock. | Day 10–15 |
| **6. Consolidated Revisions (Max 2 Rounds)** | Client feedback due | Client SPOC submits **Round 1** consolidated list within 5 business days; Oddbranch executes, then repeats once for **Round 2**. | Any request outside SOW or after Round 2 triggers a written **Change Order** (fixed price or hourly add-on). | 2 rounds max (5 days/round) |
| **7. Pre-Launch QA & Final Payment Gate** | Round 2 approved | Run pre-launch QA (forms, spam/deliverability, 301 redirects, GA4, sitemap, speed); send **Final Invoice** + **Monthly Care Plan** option. | **Final 50% or 30% invoice clears** before touching production DNS or transferring repo/admin ownership. | 1–2 business days |
| **8. Zero-Downtime DNS Cutover** | Final payment cleared | Lower TTL to 300s (24–48h early), disable DNSSEC at old registrar, verify MX/SPF/DKIM/DMARC, switch nameservers to Cloudflare, remove `noindex`. | Production site resolves over HTTPS; contact forms & email routing tested live. | Launch day (keep old host 24–48h) |
| **9. Handoff Package ("The Vault")** | Production verified live | Deliver 5-min Loom CMS guide, transfer Google Search Console Verified Owner & Google Business Profile Owner, start **14–30 day Bug Warranty**. | Client confirms login access and receipt of Handoff Vault + Warranty end date. | Within 24 hrs of launch |
| **10. Day 14–30 Flywheel** | 14–30 days post-launch | Close Bug Warranty, follow up on Care Plan (if unsubscribed), send 2-question **Testimonial Prompt**, then ask for 1 **Referral Intro**. | Testimonial published / Care Plan MRR active / referral pipeline logged. | Day 14–30 |

---

### 2.2 Contract & Invoice Essentials (Protecting a Solo Studio)

#### A. 1-Page Fixed-Scope SOW + Plain-English Terms
Following the modular structure of the **AIGA Standard Form of Agreement for Design Services** and **Andy Clarke's Contract Killer**, keep your agreement readable (1–2 pages) while enforcing five non-negotiable protections:

1. **Itemized Scope & Explicit Exclusions:**
   - *Included:* Exact page count, responsive breakpoints, CMS/stack, form integrations, basic on-page SEO (titles/meta/sitemap), and 301 redirect mapping.
   - *Excluded (Change Order required):* Copywriting, paid stock photos/custom fonts, third-party SaaS subscriptions, ongoing SEO/ads, and net-new features discovered mid-project.
2. **Milestone Payment Structure (50/50 vs. 40/30/30):**
   - **50/50 Split:** 50% upfront to book your calendar, 50% upon staging sign-off *prior* to DNS cutover. Only use for projects under \$2,500–\$3,000 taking ≤2 weeks.
   - **40/30/30 Split:** 40% upfront (reserves calendar + kickoff), 30% on delivery of live staging preview, 30% upon final QA approval *prior* to production DNS cutover and file/repo handover. Eliminates carrying 50% of project risk during client-caused delays.
3. **2 Consolidated Revision Rounds (Preventing Death-by-a-Thousand-Cuts):**
   - *Clause wording:* *"This SOW includes two (2) consolidated rounds of revisions during the staging phase. A 'revision round' means one (1) unified list of edits submitted by the designated Single Point of Contact within five (5) business days of staging delivery. Piecemeal feedback sent across multiple emails or messages will be held until consolidated, or counted as separate rounds. Structural pivots after sign-off or requests beyond Round 2 require a signed Change Order billed at \$[Rate]/hr or a fixed add-on quote."*
4. **Client Delay / Pause & Kill Fee Clause (>14 Days Ghosting):**
   - *Clause wording:* *"Project timelines depend on timely client inputs. If client fails to deliver required content, approvals, or feedback within fourteen (14) calendar days of a written request, Oddbranch may pause the project, release the reserved production slot, and invoice for all completed milestone work to date. Resuming a paused project is subject to Oddbranch's next available studio slot (and a \$[250] restart fee if paused >30 days). If client cancels mid-project, the upfront deposit is non-refundable and all completed work beyond the deposit is billable immediately."*
5. **IP Transfer Upon Final Payment Only:**
   - Under AIGA standard IP principles, payment—not creation—triggers transfer.
   - *Clause wording:* *"All intellectual property rights in custom design and code remain the sole property of Oddbranch until 100% of invoiced fees (including approved Change Orders) have cleared. Upon final payment, Oddbranch assigns full ownership of the custom deliverables to Client, excluding Oddbranch's pre-existing reusable code libraries, starter templates, and open-source/third-party packages, which remain licensed to Client for ongoing operation."*

---

### 2.3 International Invoicing & Payout Economics (Indonesia -> AU/NZ/SG/UK/EU/US)

For a solo founder operating out of Yogyakarta, Indonesia, payment rail selection directly impacts net margin (1% vs. 8% loss) and client friction:

| Rail | Availability in Indonesia | Client Experience (AU/NZ/SG/UK/EU/US) | Verified Cost / Fee Structure | Verdict for Oddbranch |
| :--- | :--- | :--- | :--- | :--- |
| **Wise (Client -> Your IDR Bank)** | **Restricted:** Indonesian personal & business accounts **cannot hold multi-currency balances**; Wise Business ID is **send-only** (no local USD/AUD/GBP/EUR receiving details). | Client uses their own Wise/bank to send directly to your Indonesian IDR bank account (or Wise email link). | Mid-market FX rate + low transparent sender transfer fee; **\$0 holding** since funds land directly in IDR. | **USE FOR WISE-SAVVY CLIENTS:** Great when client already uses Wise, but do *not* tell clients to pay a "Wise USD/AUD receiving account" in your name—you won't have one on an ID entity. |
| **Grey.co (`grey.co/indonesia`)** | **Fully Supported** for Indonesian freelancers (free virtual USD, EUR, GBP accounts). | US clients pay via local **ACH**; UK clients via **Faster Payments**; EU clients via **SEPA** (feels domestic, zero SWIFT wire fees for client). | **\$0** monthly fee; **\$0** deposit on local rails; **~1%** currency swap fee; **\$0.45 USD** flat withdrawal to BCA/Mandiri/BNI/BRI. | **PRIMARY RAIL (US / UK / EU):** Lowest total friction and fee drag (~1% + \$0.45) for USD, GBP, and EUR invoices. |
| **Payoneer** | **Supported** for Indonesian freelancers (multi-currency receiving accounts + IDR withdrawal). | Local receiving accounts for USD, AUD, GBP, EUR; also supports client card payment requests. | Local currency receiving generally free (non-local 1%, cards up to 3.99% + \$0.49); **1.2%–4%** FX markup on IDR withdrawal (typically ~1.35%–2% in ID); **\$29.95/yr** fee if annual volume is below \$2k–\$6k threshold. | **PRIMARY RAIL (AU / NZ):** Use when Australian/NZ clients need local **AUD** bank details (BSB/Account) without paying international SWIFT fees. |
| **Stripe** | **Preview / Invite-Only** on `stripe.com/global` with local entity limitations. | Best UX globally for Apple Pay / credit cards / subscriptions (Care Plans)—*if* you hold an eligible foreign entity. | Standard card processing (~2.9% + \$0.30 US) + international card fees; requires foreign entity (e.g., US LLC via Stripe Atlas) for immediate global access. | **DO NOT RELY ON DAY 1:** Do not build your SOP around native Indonesian Stripe unless approved or incorporated via a US LLC. |
| **PayPal Indonesia** | **Fully Supported** (`paypal.com/id`). | Familiar 1-click card/PayPal checkout for reluctant clients. | Cross-border commercial fee (**~4.0%+** + fixed fee e.g. \$0.30 USD) **plus** **3%–4%** FX conversion spread to IDR = **~7%–8%+ total fee drag**. | **LAST-RESORT FALLBACK ONLY:** Only offer if a client refuses bank/ACH/Wise/Payoneer (and price-buffer small invoices). |

---

### 2.4 Smooth Client Handoff, Technical Cutover & Post-Launch Monetization

#### A. Domain Ownership vs. Zero-Downtime Cloudflare DNS Cutover
Never register a client's domain inside Oddbranch's own registrar account (if you ever part ways, holding their domain creates legal liability and resentment). Have the client own the domain at their registrar (Namecheap, Porkbun, Cloudflare Registrar, etc.) and grant Oddbranch delegated access.

**Zero-Downtime Cloudflare Cutover Checklist (`developers.cloudflare.com`):**
1. **24–48 Hours Before Launch:** Log into client's current DNS provider and drop TTL on `A`, `AAAA`, `CNAME`, and `MX` records to **300 seconds (5 minutes)**. Wait out the previous TTL (e.g., 24h) so stale caches expire.
2. **Disable DNSSEC First (Critical):** Check the current registrar for active DNSSEC/DS records. **Disable DNSSEC and wait up to 24 hours before changing nameservers**—otherwise resolvers fail validation and the site goes dark (`NXDOMAIN`/Bogus).
3. **Add Domain & Audit All Records:** Onboard the domain in Cloudflare, let it scan existing records, and manually cross-check **every `MX`, `TXT` (SPF, DKIM, DMARC), and subdomain** so client email never breaks during launch. Keep email/verification records **Grey Cloud (DNS-Only)**.
4. **Switch Nameservers & Verify SSL:** Optionally keep web records Grey Cloud initially until Cloudflare Universal SSL provisions (`Active`), then switch to **Orange Cloud (Proxied)**. Update nameservers at the registrar.
5. **Keep Old Host Alive 24–48 Hours:** Leave the legacy hosting/DNS zone active for 24–48 hours post-cutover to absorb trailing resolver propagation. Once stable, re-enable DNSSEC inside Cloudflare and paste the new DS record into the registrar. *(If transferring domain registration to Cloudflare Registrar, only initiate the EPP transfer after full DNS is already active on Cloudflare—zero extra downtime.)*

#### B. Google Search Console & Google Business Profile Handover
- **Google Search Console (`support.google.com/webmasters/answer/7687615`):**
  1. Remove staging `noindex` tags and submit the live `sitemap.xml`.
  2. Have the client verify their own Google account via **DNS TXT record or HTML tag** so they become a **Verified Owner** (not just a Delegated Owner).
  3. Only remove Oddbranch's verification token/access once the client confirms Verified Owner status (unless Oddbranch stays on a Care/SEO Plan).
- **Google Business Profile (`support.google.com/business/answer/3415281`):**
  1. If Oddbranch created or manages the GBP listing, invite the client's Google email under **Business Profile settings > People and access** as an **Owner** on Day 1 of onboarding.
  2. **7-Day Rule:** Google enforces a mandatory **7-day waiting period** before a newly added Owner can be promoted to **Primary Owner**. Adding them early prevents launch-day delays.

#### C. The 5-Minute Loom Handoff Video + "The Vault"
Deliver a single organized handoff email/Notion doc ("The Vault") containing:
- **5-Minute Loom Video (`loom.com/community/kickoffs-handoffs`):**
  - `0:00–1:00`: How to log in securely + bookmark admin URL.
  - `1:00–3:00`: How to edit headlines/text, swap images (with max file-size warning), and publish a new post/case study.
  - `3:00–4:15`: Where form leads go (inbox + backup log) and how to check GA4 basics.
  - `4:15–5:00`: What to do if something breaks (Bug Warranty email + Care Plan shortcut).
- **Asset Inventory:** Unique client admin login (never share your agency master login), registrar/hosting ownership confirmation, Cloudflare access, and third-party license keys.

#### D. 14–30 Day Bug Warranty & Pitching the Monthly Care Plan
- **Bug Warranty Boundaries (Put in Contract & Handoff Email):**
  - **Covered (Free for 14–30 days):** Responsive layout breaks, broken links/404s from migration, contact form delivery failures, or scoped functionality defects caused by Oddbranch code.
  - **Not Covered (Billed via Care Plan or Hourly/Change Order):** New sections/pages, copy or photo swaps requested after approval, new third-party scripts/plugins, or issues caused by client/staff editing backend code.
- **Pitching the Care Plan at Launch (`agencymavericks.com`, `wpbuffs.com`, `gowp.com` benchmarks):**
  - Frame the pitch around **risk + convenience** while excitement is highest: *"Websites are live software—dependencies, SSL, forms, and uptime degrade without upkeep."*
  - **Suggested Oddbranch 3-Tier Care Plan Structure (USD):**
    - **Essential Care (\$79–\$99/mo):** Uptime monitoring, daily automated off-site backups, dependency/security updates, SSL/DNS monitoring, monthly health check.
    - **Growth Care (\$149–\$249/mo) *(Sweet Spot)*:** Everything in Essential + **1–2 hours/month** of minor content/copy/image/landing-tweak updates (24–48h turnaround) + priority support.
    - **Product / Custom Retainer (\$350–\$600+/mo):** For Next.js/web-app or e-commerce builds needing staging deploys, conversion experiments, and dedicated monthly engineering hours.

#### E. Ethical Testimonial & Referral Script (Day 14–30 Post-Launch)
Wait **14–30 days** until the client has seen real leads, compliments from customers, or smooth operations—never beg on launch day.

> **Day 21 Check-In & Testimonial Email:**
> *"Hi [Name], it's been 3 weeks since [Site] went live! How has feedback from your customers/leads been so far?*
>
> *If the new site has been working well for you, would you be open to sharing a quick 2-sentence quote I can feature on Oddbranch? To make it effortless, you can just reply to this email answering either:*
> 1. *What problem was holding you back before, and what changed after launch?*
> 2. *What stood out most about working together?*
>
> *No pressure at all—thanks again for trusting me with the build!"*

> **Immediate Referral Follow-Up (Only after they reply with praise):**
> *"Thank you so much for that—made my week! Because Oddbranch is a lean studio, almost all of my best work comes from founders introducing founders. If anyone in your circle in [AU/UK/US/SG] mentions needing a fast, no-drama website or web app over the next few months, I'd be grateful for a warm email intro. (Happy to credit \$[150–\$250] toward your Care Plan or next sprint as a thank-you if it turns into a project.)"*

---

## 3. Direct Action Rules for Oddbranch

### DO (Non-Negotiable Habits)
- **DO send the 1-page SOW + deposit invoice within 24 hours** of a verbal/email "yes" while momentum is high.
- **DO use 40/30/30 milestones** on any build ≥\$2,500 so you collect 70% by staging preview and never carry 50% risk through client delays.
- **DO enforce 1 client SPOC + 2 consolidated revision rounds** (5 business days per round) and convert everything else into a written Change Order before building.
- **DO invoice US/UK/EU clients via Grey.co** (local ACH/Faster Payments/SEPA, ~1% swap + \$0.45 IDR payout) and **AU/NZ clients via Payoneer AUD local rails** (or direct Wise-to-IDR transfer from the client's Wise account).
- **DO add the client as an Owner on Google Business Profile on Day 1** (respecting Google's 7-day Primary Owner wait period) and verify them as a **Verified Owner** in Search Console before removing your token.
- **DO lower DNS TTL to 300s and disable DNSSEC first** before every Cloudflare nameserver cutover, and keep the old host alive for 24–48 hours.
- **DO deliver a 5-minute Loom walkthrough, explicit 14–30 day bug warranty dates, and your \$99–\$199/mo Care Plan offer** in the launch-day Handoff Vault—then wait until Day 14–30 to ask for a testimonial.

### DON'T (Margin & Reputation Killers)
- **DON'T start discovery, wireframes, or code on a handshake** or "the wire is processing" screenshot—cleared funds only.
- **DON'T assume Wise Indonesia gives you USD/AUD/GBP receiving accounts**—Wise Business ID is send-only and cannot hold balances under Indonesian rules.
- **DON'T default to PayPal Indonesia** (~7%–8% fee + FX drag) or promise Stripe card checkouts unless you have an approved invite or foreign entity.
- **DON'T register client domains in Oddbranch's registrar account** or leave staging sites indexable (`noindex` must stay on staging and come off on launch).
- **DON'T push live to production DNS or hand over GitHub/admin ownership** before the final 50% or 30% invoice clears.
- **DON'T absorb unlimited WhatsApp/email tweaks** after Round 2 or let ghosting clients stall your calendar without triggering the 14-day Pause Clause.

---

## 4. Verified Sources (17 Independent URLs)

| # | Source Title | Domain / Publisher | Verified URL | Key Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Standard Form of Agreement for Design Services | AIGA (`aiga.org`) | https://www.aiga.org/globalassets/aiga/content/tools-and-resources/46874510-standard-form-of-agreement-for-design-services.pdf | Modular design contract standardizing IP retention until payment, kill fees, third-party expenses, and change orders. |
| 2 | Contract Killer (Plain-English Web Design Contract) | Stuff & Nonsense (`stuffandnonsense.co.uk`) | https://stuffandnonsense.co.uk/projects/contract-killer | Industry-benchmark plain-English web contract emphasizing mutual obligations, separate estimates for scope changes, and client delays. |
| 3 | Website Development Scope of Work Template | Hello Bonsai (`hellobonsai.com`) | https://www.hellobonsai.com/templates/website-development-scope-of-work-template | Fixed-scope SOW structure itemizing inclusions, exclusions, milestones, and revision boundaries before work starts. |
| 4 | Web Design Contract Template | Hello Bonsai (`hellobonsai.com`) | https://www.hellobonsai.com/types/web-design-contract-template | Standard agency clauses covering deposits, IP transfer upon full payment, and late payment remedies. |
| 5 | Client Onboarding Checklist | Content Snare (`contentsnare.com`) | https://contentsnare.com/client-onboarding-checklist/ | Structured intake workflow eliminating scattered email threads and gating project start on complete client assets. |
| 6 | Changes to the Multi-Currency Account for Customers in Indonesia | Wise Help (`wise.com`) | https://wise.com/help/articles/changes-to-the-multi-currency-account-for-customers-in-indonesia-3286392 | Official confirmation that Indonesian-registered Wise accounts cannot hold balances or multi-currency funds due to local regulations. |
| 7 | How Do I Verify My Business in Indonesia | Wise Help (`wise.com`) | https://wise.com/help/articles/2978036/how-do-i-verify-my-business-in-indonesia | Confirms Indonesian Wise Business eligibility (sole traders/freelancers only) and send-only operational constraints. |
| 8 | Grey Multi-Currency Accounts in Indonesia | Grey (`grey.co`) | https://grey.co/indonesia | Provides Indonesian freelancers virtual USD, EUR, GBP receiving accounts with \$0 monthly fee, ~1% swap, and \$0.45 IDR payout. |
| 9 | Stripe Global Availability | Stripe (`stripe.com`) | https://stripe.com/global | Official country status showing Indonesia as Preview / invite-only rather than generally available for global onboarding. |
| 10 | PayPal Indonesia Merchant Fees | PayPal (`paypal.com`) | https://www.paypal.com/id/webapps/mpp/merchant-fees | Official Indonesian seller fees showing ~4% cross-border commercial fees plus fixed fees and currency conversion spread. |
| 11 | Payoneer Pricing & Fees | Payoneer (`payoneer.com`) | https://www.payoneer.com/about/pricing/ | Official fee schedule for global receiving accounts, cross-currency bank withdrawal markups (1.2%–4%), and \$29.95 annual threshold. |
| 12 | Minimize Downtime During Domain Onboarding | Cloudflare Docs (`developers.cloudflare.com`) | https://developers.cloudflare.com/fundamentals/setup/manage-domain/minimize-downtime/ | Authoritative DNS cutover SOP: lower TTLs, disable DNSSEC prior to nameserver switch, verify records, and check SSL state. |
| 13 | Managing Owners, Users, and Permissions | Google Search Console Help (`support.google.com`) | https://support.google.com/webmasters/answer/7687615 | Explains Verified Owner vs. Delegated Owner roles and clean token-based ownership handover at launch. |
| 14 | Transfer Primary Ownership of a Business Profile | Google Business Profile Help (`support.google.com`) | https://support.google.com/business/answer/3415281 | Documents the mandatory 7-day waiting period before a newly added Owner can become Primary Owner. |
| 15 | Kickoffs & Handoffs Async Video Guide | Loom (`loom.com`) | https://www.loom.com/community/kickoffs-handoffs | Best practices for recording 5-minute async handoff walkthroughs to eliminate repetitive post-launch support requests. |
| 16 | Selling WordPress Maintenance / Website Care Plans | Agency Mavericks (`agencymavericks.com`) | https://www.agencymavericks.com/selling-wordpress-maintenance-plans/ | 3-tier monthly care plan packaging (\$79–\$350+/mo), launch-time pitching, and strict boundaries on included edits. |
| 17 | How to Write & Collect Client Testimonials | Orbit Media (`orbitmedia.com`) | https://www.orbitmedia.com/blog/how-to-write-testimonials-examples/ | Evidence-backed guidance on prompting specific, problem-solution client testimonials after live value is proven. |
