# Track 7 Report: Solo (Surakarta) Studio Economics, Optimal 2026 AI Stack Math & Hardware ROI

> **Macro & FX Baseline (December 2026):** Bank Indonesia mid-rate & commercial bank counter rates sit around **Rp 18,300 – Rp 18,500 / USD** ([bi.go.id](https://www.bi.go.id), [bca.co.id](https://www.bca.co.id)). Throughout this report, outbound USD costs (AI subscriptions, SaaS) are converted at **Rp 18,500/USD** (note: Indonesian digital VAT/PPN PMSE of 11%–12% can push consumer billing up to ~Rp 20,500/USD), while inbound USD revenue is modeled net of actual payment rail fees.

---

## Executive Summary

1. **Exchange Rate & Tax Are Massive Tailwinds—If You Earn in USD and Spend Lean:** At **Rp 18,350/USD**, your Rp 10M–12M PC build costs **~$545–$665 USD** (significantly cheaper in USD terms than older Rp 16,000 estimates). Even better, under **PP Nomor 20 Tahun 2026**, the **0.5% PPh Final UMKM** rate is now **permanent** for individuals & PT Perorangan (< Rp 4.8B/yr), and the **first Rp 500M/year (~$27,250/yr, or ~$2,270/mo) is 0% tax-exempt** for Wajib Pajak Orang Pribadi ([ddtc.co.id](https://ddtc.co.id), [umkm.go.id](https://umkm.go.id)).
2. **Cap Pre-$1K/mo AI Spend at $30–$40/mo (Rp 555K–740K/mo):** Spending $100–$200/mo on AI subscriptions before hitting $1,000/mo burns **72%–144% of Solo’s entire monthly UMK (Rp 2.57M)** every single month. A **$30/mo stack** (Claude Pro $20 + GitHub Copilot Pro $10 + Free Gemini/AI Studio) delivers ~85–90% of a $200/mo stack’s output for a solo web/MV3 builder.
3. **Solo/Jogja Geo-Arbitrage Unlocks 75%–82% Margins at $10K/mo:** Solo’s 2026 UMK is **Rp 2,570,000 ($140/mo)** and Yogyakarta’s is **Rp 2,827,593 ($154/mo)**. Hiring a part-time Jogja/Solo Figma UI/UX freelancer (**Rp 1.5M–3.0M/project**, ~$80–$165) immediately eliminates your "no Figma" weakness on $1,500–$6,500 USD client builds at **>80% gross margin**.
4. **Fix Two Traps in Your PC Plan:**
   - **Merge Tahap 1 + Tahap 2 immediately:** Never buy 16GB RAM twice—16GB replicates your exact laptop bottleneck. Buy **i5-14400 (non-F, with UHD 730 iGPU) + 32GB (2x16GB) DDR4 upfront + 1TB NVMe** for **~Rp 11.2M–12.2M (~$610–$665 USD)**.
   - **Kill the Used AMD RX 6600 / 6700 XT Plan (Tahap 3):** A discrete GPU gives **~0% ROI** for Next.js, Astro, Chrome MV3, Docker/WSL, and cloud AI agents. Worse, AMD RDNA 2 cards have poor Windows ROCm support for local LLMs. Buy a **2nd monitor (Rp 1.5M–2.0M)** first, and if you later need local AI/Gemma/video GPU power, skip AMD and buy a **used NVIDIA RTX 3060 12GB (CUDA, Rp 4.5M–5.5M)** after crossing $2K–$3K/mo.

---

## 1. Lean AI Coding & Research Stack Math (2026)

### 1.1 Current 2026 AI Tool Pricing Landscape

| Tool / Platform | Entry / Free Tier | Core Individual Tier | Heavy / Agentic Tier | Notes for Solo Builders (2026) | Source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Claude + Claude Code** | Free ($0) | **Pro: $20/mo** (~Rp 370K)<br>*(or $17/mo annual)* | **Max: $100/mo** (~Rp 1.85M)<br>**Ultra: $200/mo** (~Rp 3.70M) | Bundles **Claude Code CLI** inside Pro (shared 5-hr rolling window). Raw API averages ~$13/active day ($150–$250+/mo)—avoid API-only for daily coding. | [claude.com](https://claude.com) |
| **GitHub Copilot** | Free ($0) | **Pro: $10/mo** (~Rp 185K) | **Pro+: $39/mo** (~Rp 722K)<br>**Max: $100/mo** (~Rp 1.85M) | Uses **AI Credits** ($0.01/credit). Best $/value for fast IDE autocomplete + multi-model fallback inside VS Code. | [github.com](https://github.com) |
| **Cursor** | Hobby ($0)<br>Plus ($8/mo) | **Premium (Pro): $30/mo** (~Rp 555K)<br>*(legacy $20 grandfathered)* | **Super: $100/mo** (~Rp 1.85M)<br>**Ultra: $200/mo** (~Rp 3.70M) | Revamped pricing tiers with usage-based third-party frontier model pools. Less price-efficient than VS Code + Copilot + Claude Code for tight cashflow. | [cursor.com](https://cursor.com) |
| **ChatGPT + Codex CLI** | Free ($0)<br>Go ($8/mo) | **Plus: $20/mo** (~Rp 370K) | **Pro: $100 / $200 / $500/mo** | Plus bundles **OpenAI Codex** (CLI, IDE, web) + deep reasoning + voice/research. Strong alternative or backup to Claude Pro. | [openai.com](https://openai.com), [chatgpt.com](https://chatgpt.com) |
| **Google Gemini / AI Studio** | Free ($0) + **AI Studio Free Tier** | **AI Plus: $4.99/mo** (~Rp 92K)<br>**AI Pro: $19.99/mo** (~Rp 370K) | **AI Ultra: $99.99–$199.99/mo** | Best free/low-cost layer for huge-context research, codebase reading, and Workspace integration; AI Studio API gives generous free experimentation quota. | [google.com](https://google.com), [geminicli.com](https://geminicli.com) |

### 1.2 Optimal Revenue-Gated AI Stacks (Stop Subscription Creep)

Do **not** subscribe to Cursor + Claude + ChatGPT + Gemini simultaneously (~$90–$100/mo = **Rp 1.67M–1.85M/mo**) before crossing $1,000/mo. Overlapping flat subscriptions is the #1 silent cash leak for solo founders.

| Revenue Stage | Recommended Stack | Monthly Cost (USD) | Monthly Cost (IDR @ Rp 18.5K) | Why This Stack Wins |
| :--- | :--- | :--- | :--- | :--- |
| **Stage 0: Pre-$1,000/mo**<br>*(Cashflow Survival — **RECOMMENDED NOW**)* | **Claude Pro ($20)** *(Claude Code CLI + architecture)*<br>+ **GitHub Copilot Pro ($10)** *(VS Code autocomplete + backup credits)*<br>+ **Gemini Free / Google AI Studio ($0)** *(research/long-context)* | **$30 / mo** | **Rp 555,000 / mo** | Full agentic CLI + fast IDE autocomplete + research for 1/3rd the cost of stacking 4 tools. |
| **Stage 0B: Heavy Sprint Buffer**<br>*(Only if hitting Claude 5-hr limits daily)* | **Claude Pro ($20)** + **ChatGPT Plus ($20)** *(Codex CLI failover)* + **Gemini Free ($0)** | **$40 / mo** | **Rp 740,000 / mo** | Alternating between Claude Code & Codex CLI doubles effective agentic throughput for $40 instead of jumping to a $100 Max plan. |
| **Stage 1: $1,500–$3,000/mo**<br>*(Billable Client Delivery)* | **Claude Max ($100)** *or* **Cursor Super ($100)**<br>+ **Google AI Pro ($20)** or **ChatGPT Plus ($20)** | **$120 / mo** | **Rp 2,220,000 / mo** | Only justified once uninterrupted agent speed directly compresses a $2,000+ client sprint from 2 weeks to 4 days (≤8% of revenue). |
| **Stage 2: $5,000–$10,000/mo**<br>*(Micro-Agency w/ Contractors)* | Founder: **Claude Max ($100)** + **ChatGPT Plus ($20)**<br>+ 2 Contractors on **Copilot Pro / Claude Pro ($20–$30/seat)** + API budget ($50–$100) | **$250–$350 / mo** | **Rp 4,625,000 – Rp 6,475,000 / mo** | Keeps total AI spend at **2.5%–3.5% of gross revenue** while making junior Solo/Jogja contractors ship at mid-senior speed. |

### 1.3 Lean Solo Studio Monthly Burn Table (Pre-Hiring, Living w/ Parents in Solo)

| Expense Line Item | Lean Survival Mode (Now) | Cashflow-Positive Mode ($1K/mo) | Notes / Optimization |
| :--- | :--- | :--- | :--- |
| **AI Coding & Research Stack** | $30 (Rp 555K) | $40 (Rp 740K) | Hard ceiling: **≤10% of trailing 30-day net cash** once >$500/mo |
| **Hosting & Infra** (Vercel, Upstash, Resend, Supabase) | $0 (Free tiers) | $20 (Rp 370K) | Stay on free tiers until client/product traffic forces Pro |
| **Domains & Email** (`oddbranch.xyz` + outreach domains) | $3 (Rp 55K) | $12 (Rp 222K) | Amortized yearly domain + 1–2 secondary cold-email domains |
| **Outreach / Lead Data** (Google Maps scraping / Apollo free) | $0 | $20 (Rp 370K) | Manual + Playwright/scripted audits first; avoid $99/mo SaaS early |
| **Local Ops in Solo** (Fiber internet share, electricity, coffee/data) | Rp 400K (~$22) | Rp 600K (~$32) | Minimal personal overhead since housing & food are covered |
| **TOTAL MONTHLY BURN** | **~$55 / mo (Rp 1.01M)** | **~$124 / mo (Rp 2.30M)** | **Break-even is trivially low — ~Rp 1M/mo!** |

### 1.4 Payment Rail Leakage Audit (Critical Indonesian Cashflow Math)

Indonesia’s payment rails penalize micro-ticket Gumroad sales far more harshly than direct B2B invoicing ([gumroad.com](https://gumroad.com), [paypal.com](https://www.paypal.com), [wise.com](https://wise.com)):

| Revenue Channel | Gross Price | Platform + Processing Fees | Payout & FX Spread (to IDR Bank) | Net Cash Landing in Solo | Effective Fee Drag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TweetCleaner Pro** *(Gumroad Direct → PayPal → IDR Bank)* | **$19.99** | 10% + $0.50 ($2.50) + ~3.5% + $0.30 (~$1.00) | 2% Gumroad PayPal payout (~$0.33) + **4.0% PayPal FX spread** (~$0.65) | **~$15.51 (~Rp 285K)** | **~22.4% lost** |
| **B2B Client via PayPal Invoice** *(Direct → IDR Bank)* | **$2,000.00** | ~4.4% + $0.30 (~$88.30) | **4.0% PayPal FX spread** (~$76.47) | **~$1,835 (~Rp 33.7M)** | **~8.2% lost** |
| **B2B Client via Wise Business / Direct Wire** *(USD → IDR Bank)* | **$2,000.00** | ~$0–$15 incoming wire/ACH | ~0.5%–0.8% mid-market Wise FX (~$14) | **~$1,971 (~Rp 36.2M)** | **~1.4% lost** |

> **Cashflow Hack (USD Closed Loop):** Do **not** withdraw PayPal USD to IDR only to pay USD AI subscriptions back on an IDR bank card (which eats PayPal’s 4% spread *plus* your Indonesian bank’s FX markup). Whenever possible, route B2B client payments through **Wise** (saving ~Rp 2.5M per $2,000 invoice vs PayPal) and pay USD subscriptions directly from USD balances.

---

## 2. Solo / Jogja / Semarang Studio & Contractor Benchmarks (2025–2026)

### 2.1 Official 2026 Regional Minimum Wage (UMK) Benchmarks

| City / Region | Official 2026 UMK (IDR / mo) | USD Equiv. (@ Rp 18,350) | Legal Basis / Source |
| :--- | :--- | :--- | :--- |
| **Kota Surakarta (Solo)** | **Rp 2,570,000** | **$140 / mo** | SK Gubernur Jateng No. 100.3.3.1/505 Tahun 2025 ([goodstats.id](https://goodstats.id), [id.jobstreet.com](https://id.jobstreet.com)) |
| **Kota Yogyakarta (Jogja)** | **Rp 2,827,593** | **$154 / mo** | Pemda DIY UMK 2026, +6.5% YoY ([jogjaprov.go.id](https://jogjaprov.go.id), [goodstats.id](https://goodstats.id)) |
| **Kota Semarang** | **Rp 3,701,709** | **$202 / mo** | SK Gubernur Jateng No. 100.3.3.1/505 Tahun 2025, +7.15% YoY ([goodstats.id](https://goodstats.id), [jatengprov.go.id](https://jatengprov.go.id)) |

*(Reference UMP 2026: Jawa Tengah = Rp 2,327,386; DIY = Rp 2,417,495 — [jatengprov.go.id](https://jatengprov.go.id), [jogjaprov.go.id](https://jogjaprov.go.id)).*

### 2.2 Real Solo / Jogja Tech & Agency Talent Rates (2025–2026)

Solo + Yogyakarta form a single talent corridor (1 hour apart via KRL Solo–Jogja), fed by UNS, UMS, UGM, UII, Amikom, and ISI Surakarta/Yogyakarta:

| Role | Full-Time Local Agency (Solo/Jogja) | Full-Time Export / Top Software House | Freelance / Part-Time Contractor Rate | Strategic Use for Oddbranch | Sources |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Junior Frontend / Web Dev** *(React, Next.js, Tailwind, Astro)* | **Rp 3.5M – 5.5M / mo**<br>($190 – $300) | **Rp 5.5M – 7.5M / mo**<br>($300 – $410) | **Rp 50K – 150K / hr** ($3–$8/hr)<br>or **Rp 1.5M – 3.5M / site** ($82–$190) | First technical hire at $3K+/mo to handle UI slicing, WordPress→Next.js migration grunt work, and QA. | [id.indeed.com](https://id.indeed.com), [id.jobstreet.com](https://id.jobstreet.com), [landercreative.id](https://landercreative.id) |
| **Junior–Mid UI/UX Designer** *(Figma, Design Systems)* | **Rp 3.2M – 5.0M / mo**<br>($175 – $272) | **Rp 5.5M – 7.0M / mo**<br>($300 – $381) | **Rp 1.0M – 3.0M / project**<br>($55 – $165 per 5–8 page Figma kit) | **Highest-ROI Contractor #1:** Fixes your lack of Figma skills immediately on a per-project basis (zero fixed payroll). | [id.indeed.com](https://id.indeed.com), [jowo.biz.id](https://jowo.biz.id) |
| **Outreach & Research VA** *(Google Maps, Loom prep, CRM)* | **Rp 2.5M – 4.0M / mo**<br>($136 – $218) | **Rp 4.0M – 7.0M / mo**<br>($218 – $381, fluent EN) | **Rp 1.5M – 2.5M / mo**<br>($82 – $136 for 20 hrs/wk part-time) | Hire at $2K–$3K/mo to build daily lead lists & keep outbound pipeline full while you code/close. | [id.indeed.com](https://id.indeed.com) |

### 2.3 Local Solo/Jogja Software House Rates vs. Export Reality

Why you must **never** chase local Solo/Jogja UMKM web projects to fund your studio:

* **Local Solo/Jogja Landing Page:** Rp 300K – Rp 1.5M ($16 – $82) — freelancer; Rp 1.5M – 3.0M ($82 – $163) — local agency ([belakanglayar.com](https://belakanglayar.com), [jowo.biz.id](https://jowo.biz.id)).
* **Local Solo/Jogja Company Profile:** Rp 1.0M – Rp 3.5M ($55 – $190) — freelancer; Rp 3.5M – 10.0M ($190 – $545) — local software house ([landercreative.id](https://landercreative.id), [newus.id](https://newus.id)).
* **Local Custom Web App / Booking / SaaS:** Rp 15M – Rp 100M+ ($820 – $5,450+) with slow procurement & heavy revision drag ([jogjasoftware.net](https://jogjasoftware.net)).
* **Your Export Positioning (US/AU/UK):** One custom Chrome MV3 extension or Next.js/booking build at **$2,500 (Rp 45.9M)** equals **10–15 local Solo company profile websites** in revenue with a fraction of the client-management overhead.

### 2.4 Lean AI-Native Micro-Agency Scaling P&L (Solo, Indonesia)

Global micro-agency benchmarks show solo AI-native founders hitting **$10K/mo** with just **4–5 clients at $2,000–$2,500/mo** (or 2–3 custom project builds + 4–6 care/automation retainers) using **1 founder + 1–3 contractors** ([aibusiness.vc](https://aibusiness.vc), [tixu.ai](https://tixu.ai)). In the US/EU, paying 2 contractors costs $3,500–$5,000/mo (~50–65% margin). In **Solo**, your margin explodes to **75%–82%**:

| P&L Line Item | **$1,000 / mo** *(Solo Starter)* | **$3,000 / mo** *($100/day Goal)* | **$10,000 / mo** *(Solo Software House v1)* |
| :--- | :--- | :--- | :--- |
| **Gross Revenue (USD / IDR)** | **$1,000** (Rp 18.35M) | **$3,000** (Rp 55.05M) | **$10,000** (Rp 183.50M) |
| **Team / Contractors (Solo-Jogja)** | Rp 0 *(100% solo)* | **Rp 4.5M** ($245)<br>*(1 PT UI/UX + 1 PT Outreach VA)* | **Rp 18.0M** ($981)<br>*(1 FT Dev Rp 7M + 1 FT/Retainer UI/UX Rp 5.5M + 1 EN Outreach VA Rp 4.5M + BPJS/THR reserve Rp 1M)* |
| **AI Subscriptions + APIs** | Rp 740K ($40) | Rp 2.22M ($120) | Rp 5.55M ($300) |
| **Infra, Domains & Outreach SaaS** | Rp 370K ($20) | Rp 925K ($50) | Rp 2.78M ($150) |
| **Payment & FX Friction** *(Wise/Wire mix ~2.5%–3%)* | Rp 550K ($30) | Rp 1.65M ($90) | Rp 5.50M ($300) |
| **Solo Studio Ops / Co-working / Office** | Rp 500K ($27) | Rp 1.00M ($55) | Rp 5.00M ($272) *(small Solo studio/ruko/coworking + utilities)* |
| **PPh Final UMKM (PP 20/2026)** | **Rp 0** *(exempt ≤ Rp 500M/yr)* | **Rp 80K** *(0.5% on excess > Rp 500M/yr)* | **Rp 918K** ($50) *(0.5% of gross as PT Perorangan/OP)* |
| **TOTAL OPERATING COST** | **Rp 2.16M ($117)** | **Rp 10.38M ($565)** | **Rp 37.75M ($2,057)** |
| **NET STUDIO PROFIT (Take-Home / Reinvest)** | **Rp 16.19M / mo ($883)** | **Rp 44.67M / mo ($2,435)** | **Rp 145.75M / mo ($7,943)** |
| **Net Operating Margin** | **88.3%** | **81.2%** | **79.4%** |

---

## 3. Hardware Bottleneck ROI Check (Validating Your Staged PC Plan)

### 3.1 Workload Bottleneck Audit: What Actually Slows Down Your Stack?

Your actual revenue-generating workload today is **Next.js / Astro builds, TypeScript checking, Chrome MV3 multi-profile testing, Docker/WSL 2, Python/SQLite daemons, and Cloud AI agents (Claude Code / Copilot / Cursor)** — *not* local LLM training or heavy 3D rendering.

| Workload | Primary Hardware Bottleneck | Impact of **i5-14400** (10C/16T) | Impact of **32GB vs 16GB RAM** | Impact of **Discrete GPU (RX 6600)** |
| :--- | :--- | :--- | :--- | :--- |
| **Next.js / Astro / TypeScript Builds** | Single/multi-core CPU + NVMe I/O | **High** (6P+4E cores crush TS/Turbopack/Vite) | **High** (eliminates Node OOM & swap thrashing) | **~0%** |
| **Docker + WSL 2 + Chrome MV3 (20–40 tabs)** | **System RAM** + WSL filesystem I/O | **Medium-High** | **CRITICAL (10/10)** — Windows + WSL2 + Docker + IDE + Chrome easily pulls 16–22GB | **~0%** |
| **Cloud AI Agents (Claude Code, Codex, Copilot)** | Network latency + IDE/terminal responsiveness | **Medium** | **High** (parallel agent terminals + dev servers) | **~0%** |
| **Loom / Video Demos / Screen Recording** | Hardware encoder (Intel Quick Sync) | **High** (UHD 730 Quick Sync encodes 1080p/4K cleanly) | **Medium** | **Low** (not needed) |
| **Local LLMs (Ollama / Gemma / Qwen 14B)** | **NVIDIA CUDA VRAM (12GB+)** | Low (CPU fallback is painfully slow) | Medium (only for offload) | **TRAP** — RX 6600 (8GB, RDNA 2) has poor Windows ROCm support |

### 3.2 Component-by-Component ROI Audit (2026 Indonesian Market Prices)

| Upgrade / Stage | Your Original Plan | 2026 Indonesia Price Check | Productivity ROI per Rupiah | Verdict & Fix |
| :--- | :--- | :--- | :--- | :--- |
| **CPU: Intel i5-14400** | Tahap 1 | Rp 3.1M–3.6M (Tray) / Rp 3.9M–4.48M (Box) ([shopee.co.id](https://shopee.co.id), [plazait.co.id](https://plazait.co.id)) | **Very High** | **KEEP, but MUST buy non-F (`i5-14400`, NOT `14400F`)** so Intel UHD 730 iGPU runs dual monitors & Quick Sync without a GPU. |
| **RAM: 32GB (2x16GB) DDR4-3200** | Deferred to Tahap 2 (+Rp 2.15M) | **Rp 1.2M – Rp 1.8M** (32GB kit) | **#1 HIGHEST ROI IN ENTIRE BUILD** | **MOVE INTO TAHAP 1.** Buying 16GB first wastes money and leaves you stuck on the exact bottleneck you are trying to escape! |
| **SSD: NVMe Boot/Dev Drive** | 512GB NVMe (Tahap 1) | 1TB Gen4 NVMe adds only ~Rp 300K–450K over 512GB | **Very High** | Upgrade to **1TB NVMe** on Day 1 (WSL2 `.vhdx` + Docker images + `node_modules` eat 512GB fast). Store projects *inside* WSL2 Linux FS (`\\wsl$\`), never `/mnt/c/`. |
| **2nd Monitor (24"–27" IPS 1080p/1440p)** | *Not in original plan* | **Rp 1.3M – Rp 2.2M** | **#2 HIGHEST ROI** | **INSERT BEFORE ANY GPU.** Code/AI agent on screen 1 + Chrome MV3 DevTools / client Looms on screen 2 easily boosts daily output 20–30%. |
| **Discrete GPU: Used RX 6600 / 6700 XT** | Tahap 3 (Rp 2.6M–4.1M) | Used RX 6600: Rp 2.3M–2.7M<br>Used **RTX 3060 12GB**: Rp 4.5M–5.5M ([tokopedia.com](https://tokopedia.com)) | **Near-Zero for Web/Cloud AI; Negative for Local LLM** | **SKIP AMD.** Zero ROI for web/MV3/cloud AI. If you later want local LLMs (Swara/Gemma/Ollama), only buy **NVIDIA CUDA 12GB+ VRAM (used RTX 3060 12GB+)** or rent cloud GPUs ($0.30–$0.60/hr). |
| **64GB RAM + 2nd NVMe** | Tahap 4 (Rp 4.3M+) | Rp 2.4M–3.6M (64GB DDR4) + Rp 1.0M–1.5M (1TB–2TB NVMe) | **Low until $3K+/mo** | **DEFER.** Only needed when running Android Studio emulators + multiple heavy Docker stacks + local AI simultaneously. |

### 3.3 Re-Sequenced Optimal Hardware Roadmap

1. **Immediate Pre-Build Check (Cost: Rp 0 – Rp 900K / $0 – $50):** Before spending Rp 11M+, check if your current 16GB laptop has a free/upgradable DDR4/DDR5 SO-DIMM slot. If yes, a single **Rp 600K–900K** upgrade to 32GB eliminates your RAM wall *this week* while you close your first $1,500–$2,500 client.
2. **New Stage 1 ("One-Shot Dev Workhorse") — Target: Rp 11.2M – 12.2M (~$610 – $665 USD):**
   - `i5-14400` (non-F, UHD 730 iGPU) + B760M DDR4 Mobo + **32GB (2x16GB) DDR4-3200** + **1TB NVMe** + Quality 550W–650W 80+ Bronze/Gold PSU + Airflow Case.
   - *Result:* **95% of endgame dev productivity unlocked in one purchase.**
3. **New Stage 2 ("Agency Cockpit") — Target: +Rp 1.5M – 2.2M (~$82 – $120 USD):**
   - Dual-monitor setup (24"–27" IPS) + decent USB mic/webcam (Rp 400K–700K) for crisp client discovery calls & Loom audits.
4. **New Stage 3 ("Optional Local AI / GPU") — Defer Until >$2,500/mo Sustained:**
   - **Used NVIDIA RTX 3060 12GB** (Rp 4.5M–5.5M) or newer 12–16GB CUDA card. Never spend pre-$2K/mo cashflow on a gaming GPU.

---

## 4. Sharp Recommendations: Burn Control, Hardware Triggers & Playbook Alignment

### 4.1 Hard Cashflow Rules (Control AI Burn, Fund PC Fast)

* **Rule #1 — The $30/mo AI Ceiling Until Client #1 Clears:** Lock into **Claude Pro ($20) + GitHub Copilot Pro ($10) + Free Gemini/AI Studio**. Cancel any redundant ChatGPT/Cursor/Gemini paid plans until cash hits your bank.
* **Rule #2 — Exact Milestone-to-Spend Triggers:**

| Cash Milestone Reached | Exact Unlock Action |
| :--- | :--- |
| **$0 – $500 / mo** | Keep AI at **$30/mo** (Rp 555K). Upgrade laptop RAM (≤Rp 900K) only if upgradable. Zero contractors. |
| **First $1,500 – $2,000 Deal Closed** *(~Rp 27.5M – 36.7M)* | **Buy Revised PC Stage 1 (i5-14400 + 32GB RAM + 1TB NVMe, ~Rp 11.5M)** + **2nd Monitor & Mic (~Rp 2.0M)** + **Reserve 12 months of $40/mo AI stack (~Rp 8.9M)** in one shot. Still left with Rp 5M–14M cash buffer! |
| **$2,000 – $3,000 / mo Sustained** | Upgrade AI to **$100–$120/mo** (Claude Max). Hire **per-project Jogja/Solo Figma UI/UX contractor (Rp 1.5M–2.5M/project)** + **part-time EN Outreach VA (Rp 1.5M–2.5M/mo)** to decouple lead-gen from coding. |
| **$5,000 – $10,000 / mo Sustained** | Transition to **PT Perorangan** (keeps permanent 0.5% PPh Final under PP 20/2026), hire **1st full-time Solo/Jogja Next.js/MV3 dev (Rp 5.5M–7.0M/mo)**, optionally add **NVIDIA RTX 3060 12GB+** if doing local AI/Gemma products. |

### 4.2 Economic Verdict on Your 3 Competing Playbooks (A vs. B vs. C)

Purely from **Solo studio economics & time-to-PC/AI break-even**:

* **Playbook B (Micro-Extensions @ $19.99 on Gumroad — TweetCleaner model):** After 22.4% Gumroad+PayPal+FX friction (~$15.51 net), you need **4 sales/mo** to cover lean AI burn and **~43–46 sales** just to buy PC Stage 1 (32GB RAM). Great as a **compounding distribution/credibility asset** (and raise lifetime price to $29–$39 or offer annual tiers), but **too slow to fund hardware & escape velocity alone**.
* **Playbook C (Custom Chrome MV3 Extensions / Next.js Migrations / Booking Systems @ $1,500–$6,500) + Selective Playbook A (High-Ticket Local Service Booking/Intake + Care Plans @ $1,500–$3,000):** **ONE closed deal via Wise** (~Rp 27M–45M net, 0% tax under the Rp 500M threshold) buys your **entire 32GB PC + 2nd monitor + a full year of AI subscriptions immediately**. Pairing your existing **TweetCleaner + MV3 Auditor credibility** (Playbook C) with a **Rp 2M/project Solo/Jogja Figma contractor** gives you the fastest, highest-margin bridge from Solo bedroom builder → $3,000/mo → $10,000/mo Solo software house.
