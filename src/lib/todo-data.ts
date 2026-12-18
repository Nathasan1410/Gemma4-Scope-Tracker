import type { Section } from "@/lib/scope-data";

// Founder's personal To-Do buckets (deduplicated — every item is mutually exclusive).
export const TODO_SECTIONS: Section[] = [
  {
    id: "todo-today",
    title: "Do Today (Manual P0)",
    focus: "Quick ~15-minute founder actions that unblock live email, lead capture & Cloudflare MCP",
    tasks: [
      {
        id: "todo-zoho-dns",
        title: "Finish Zoho Mail DNS (MX/SPF/DKIM), aliases, Send Mail As & HD avatar",
        note: "Add Zoho's 5 MX/TXT records in NamesLink until green, skip Setup Groups, add hello@ & support@ as free aliases on nathanael@, set Send Mail As ('Oddbranch', 'Nathanael Santoso', 'Oddbranch Support'), and upload nathanael-avatar-HD-office-bg.jpg.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-web3forms-key",
        title: "Verify hello@oddbranch.xyz in Web3Forms & test oddbranch.xyz/#contact",
        note: "Key is live on oddbranch.xyz; once Zoho DNS is green, click Resend Link for hello@oddbranch.xyz in Web3Forms, switch form recipient, and send 1 Chrome test.",
        priority: "P0",
        defaultStatus: "in_progress",
        briefMd: `### Already Done (Zero Code Left)
- Form \`Oddbranch\` created on Web3Forms (\`oddbranch.xyz\`) and \`hello@oddbranch.xyz\` added under **Linked Emails**.
- \`NEXT_PUBLIC_WEB3FORMS_KEY\` + \`WEB3FORMS_ACCESS_KEY\` set in Vercel Production and deployed live to \`oddbranch.xyz\`.

### Remaining Steps (Do Right After Zoho MX/DNS Is Green)
1. Open \`https://app.web3forms.com/account/emails\`.
2. Next to \`hello@oddbranch.xyz\` (\`unverified\`), click **Resend Link**.
3. Open Zoho Mail Inbox (\`hello@oddbranch.xyz\` alias on \`nathanael@oddbranch.xyz\`) and click the Web3Forms verification link.
4. Back in Web3Forms, click **Oddbranch → Settings** (left sidebar) and change **Recipient Email** from \`nthnael.san1410@gmail.com\` → \`hello@oddbranch.xyz\`, then **Save**.
5. Open \`https://oddbranch.xyz/#contact\` in Chrome, submit 1 short test brief, and confirm it lands in Zoho Inbox (not Spam).`,
      },
      {
        id: "todo-cf-plugin-signin",
        title: "Restart agy & sign in to Cloudflare MCP via /plugin",
        note: "Signed in and verified live via Cloudflare MCP whoami (cloudflare_cloudflare tools active).",
        priority: "P0",
        defaultStatus: "done",
      },
    ],
  },
  {
    id: "todo-web-swarm",
    title: "Website & Prototypes",
    focus: "Confirm cleaned oddbranch.xyz, commit local repos, and steer Marlow Dental v2 on Cloudflare Pages",
    tasks: [
      {
        id: "todo-review-v10",
        title: "Inspect cleaned oddbranch.xyz live (Hero, Playtime & Swara videos)",
        note: "Confirm travertine hero is back, Playtime 60fps & Swara 1080p videos autoplay cleanly, and zero /demos/* slop remains.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-git-commit-v10",
        title: "Commit clean Git checkpoints in New-Project-Init & marlow-dental",
        note: "Stage and commit all uncommitted production changes in C:\\Dev\\New-Project-Init and C:\\Dev\\marlow-dental so rollback is instant.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-launch-swarm-v11",
        title: "Review marlow-dental.pages.dev & greenlight Marlow v2 upgrades",
        note: "Check live marlow-dental.pages.dev + the 9 full-page Tier-1 sheets, then approve Marlow v2 upgrades (Before/After slider, HD video, clinical proof, dual CTA) before starting Auto/Bengkel.",
        priority: "P0",
        defaultStatus: "in_progress",
      },
      {
        id: "todo-writing-agent-pass",
        title: "Pass Writing Agent handoff to Dev Agent & verify live copy",
        note: "Deployed live to oddbranch.xyz (verified HTTP 200 with Yogyakarta GMT+7, v2.6.1 / 100 free sync, /llms.txt, and clean copy).",
        priority: "P0",
        defaultStatus: "done",
      },
      {
        id: "todo-portfolio-stories",
        title: "Write founder stories for Swara/Playtime/TweetCleaner & decide on Charity-Tree",
        note: "Draft short personal build stories for /projects case studies and decide whether to revive or archive C:\\Dev\\Charity-Tree.",
        priority: "P2",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "todo-tweetcleaner",
    title: "TweetCleaner To-Do",
    focus: "Ship v2.6.1 (CWS + Edge), sync landing/Gumroad assets, record <60s demo & run AEO/outreach",
    tasks: [
      {
        id: "todo-tc-clean-screenshots",
        title: "Sync 16 landing files + swap v2.6.1 assets on Landing & Gumroad",
        note: "Hand DEV_AGENT_SCREENSHOT_AND_AEO_HANDOFF.md (Sec. 4) to Dev Agent (500/mo → 100 lifetime + WebP captures → Vercel prod), then upload 6 PNGs + multilingual copy from gumroad-assets-v260/ to Gumroad.",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Ready Files on Disk\n- **Dev Agent Handoff:** \`C:\\Dev\\TweetRemovalTool\\outputs\\marketing-research\\DEV_AGENT_SCREENSHOT_AND_AEO_HANDOFF.md\` (syncs remaining 16 \`landing/src\` files + copies 7 WebPs from \`landing-screenshots-v260/\` before 30-day freeze).\n- **Gumroad Uploads:** 5 covers + \`800×800\` thumbnail + \`GUMROAD_MULTILINGUAL_COPY.md\` in \`C:\\Dev\\TweetRemovalTool\\outputs\\marketing-research\\gumroad-assets-v260\\\`.`,
      },
      {
        id: "todo-tc-publish-cws",
        title: "Smoke-test & upload v2.6.1 ZIP to CWS + Microsoft Edge Add-ons",
        note: "Reload unpacked QA in Helium, upload TweetRemovalTool-v2.6.1-cws.zip + 5 screenshots + synced 100-lifetime copy to CWS & Edge Add-ons, then freeze code 30 days.",
        priority: "P0",
        defaultStatus: "not_started",
        briefMd: `### Exact Artifacts\n- **Release ZIP (223.6 KB, SHA-256 verified):** \`C:\\Dev\\trt-dev\\dist\\TweetRemovalTool-v2.6.1-cws.zip\`\n- **5 Store Screenshots (1280×800):** \`C:\\Dev\\TweetRemovalTool\\outputs\\marketing-research\\landing-screenshots-v260\\\`\n- **Edge Add-ons Copy Pack:** \`C:\\Dev\\TweetRemovalTool\\outputs\\marketing-research\\EDGE_ADDONS_AND_DIRECTORY_SUBMISSION_PACK.md\``,
      },
      {
        id: "todo-tc-record-demo-video",
        title: "Record <60s TweetCleaner demo (own voice) & upload YouTube + 7 .srt",
        note: "Follow VIDEO_PRODUCTION_AND_7LANG_SUBTITLE_KIT.md (OBS QuickSync H.264, 8x–12x speed-ramp on Load All ~3,200, attach all 7 .srt tracks).",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-tc-outreach-daily-batch",
        title: "Send first 10 manual replies from PRIORITY_OUTREACH.md + 4 blog pitches",
        note: "0/99 X/Reddit leads contacted yet; start 5–10 natural replies/day (disclose founder) + email free.com.tw, curiousblogger.com, samsteiner.net & sananeblog.com (skip addonschrome.com).",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-tc-aeo-directories-articles",
        title: "Submit SaaSHub/SourceForge/G2-Capterra & publish TW/JP/KR articles",
        note: "TweetCleaner-only wave (no overlap with Oddbranch AEO): submit SaaSHub, SourceForge & G2/Capterra + publish Vocus.cc (TW), Note.com (JP) & Velog.io (KR) from owned-articles/.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "todo-tc-gsc-ar-aeo-baseline",
        title: "Request GSC indexing for /ar & fill 10 TweetCleaner AEO probes",
        note: "Submit final 1 URL (tweetcleaner.oddbranch.xyz/ar) in GSC & log remaining 10 logged-out 7-language probes in AEO_BASELINE_TRACKING.csv.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "todo-tc-gumroad-payout",
        title: "Confirm TweetCleaner Gumroad payouts → Bank Jago IDR",
        note: "First $19.99 Taiwan sale ($16.61 net) + PPP/PayPal/Stripe KYC done; verify Gumroad payout routing directly to Bank Jago IDR for minimal FX loss.",
        priority: "P1",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "todo-outreach-admin",
    title: "Outreach & Founder Admin",
    focus: "Win first studio clients from 633-prospect CSV + client payouts, social handles & tax",
    tasks: [
      {
        id: "todo-record-5-looms",
        title: "Shortlist top 10–20 AU/NZ/SG prospects & send first 5 personalized Looms",
        note: "Pick 10 Dentists + 10 Euro/PPF Auto Workshops from oddbranch_prospects_master.csv, then record & send 5 two-minute Loom audits comparing their site vs marlow-dental.pages.dev (after v2) or APEXWERK.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-setup-wise-grey",
        title: "Verify Wise / Grey.co client invoice receiving + Bank Jago test",
        note: "Ensure US ACH / EUR SEPA / GBP / AUD receiving details work smoothly before sending Studio Invoice #1.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "todo-bing-ig-x",
        title: "Claim X @oddbranchxyz, add IG mobile bio link & sync HD avatar",
        note: "Once hello@oddbranch.xyz is live: claim X @oddbranchxyz, add https://oddbranch.xyz to IG bio via phone, and upload nathanael-avatar-HD-office-bg.jpg to X, LinkedIn & Peerlist.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "todo-calendar-nppn-2027",
        title: "Set Jan 2027 calendar reminder: File Coretax NPPN KLU 62010",
        note: "Must submit AS.04-01 between Jan 1 and Mar 31, 2027 for legal 50% tax norm.",
        priority: "P2",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "todo-aeo-authority",
    title: "Oddbranch AEO & Entity",
    focus: "Get oddbranch.xyz cited in Google AI Overview, ChatGPT & Perplexity (2B plan)",
    tasks: [
      {
        id: "todo-aeo-analytics-setup",
        title: "Search & AI sweep: GSC sitemap/re-index, Bing import, GA4 AI channel & ChatGPT Hub",
        note: "Re-check oddbranch.xyz/sitemap.xml & request re-indexing (/ and /founding-slot) in GSC, import GSC into Bing Webmaster Tools, add GA4 AI Search channel regex (chatgpt|perplexity|gemini|claude|copilot), and check chatgpt.com/business-hub.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "todo-aeo-week1-profiles",
        title: "Claim Crunchbase, Trustpilot, GoodFirms & StackShare (+ GitHub Org README)",
        note: "Verify with hello@oddbranch.xyz + exact Yogyakarta canonical bio, add .github/profile/README.md to already-claimed github.com/oddbranch, then pass live URLs to Dev Agent for Organization.sameAs (skip Fazier free, Uneed free & LinkedIn /pulse/).",
        priority: "P1",
        defaultStatus: "not_started",
        briefMd: `### Copy-Paste Canonical Bio\n\`Oddbranch (https://oddbranch.xyz) is an independent software and web studio founded by Nathanael Santoso in Yogyakarta, Indonesia (GMT+7), building fast custom business websites, online booking flows, and Manifest V3 Chrome extensions — and the maker of TweetCleaner (v2.6.1) and Swara.\`\n### Profiles (Week 1)\n- **Crunchbase Org** (attach TweetCleaner under Products)\n- **GitHub Org README** (already claimed \`github.com/oddbranch\` → add \`.github/profile/README.md\`)\n- **Trustpilot Business** (\`oddbranch.xyz\`)\n- **GoodFirms.co** (Web Dev & Chrome Extensions; list $950 Sprint & $450 Rescue)\n- **StackShare** (claim via \`hello@oddbranch.xyz\` for dofollow link)`,
      },
      {
        id: "todo-aeo-4-articles",
        title: "Publish 4 non-paywalled AEO articles (Dev.to, Hashnode, Medium, Substack)",
        note: "Cover MV3 Blue Argon fixes, TweetCleaner v2.6.1 zero-OAuth, clinic booking speed (Medium MUST be non-paywalled), and Oddbranch Yogyakarta story. Optional: GitHub MV3 checklist repo (20 topics).",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "todo-aeo-youtube-demos",
        title: "Record 2 YouTube AEO demos (<2 min) with .srt captions",
        note: "Demo /tools/chrome-manifest-v3-permission-auditor & marlow-dental.pages.dev, say 'Oddbranch (oddbranch.xyz)' in first 20s, and send URLs to Dev Agent for VideoObject schema.",
        priority: "P2",
        defaultStatus: "not_started",
      },
      {
        id: "todo-aeo-28day-loop",
        title: "Run monthly 28-day AEO citation probe (10 incognito prompts)",
        note: "Every 28 days: check GSC AI clicks, export Bing AI Performance Grounding Queries CSV, and test 'oddbranch' + service prompts across Google AI Overview, ChatGPT & Perplexity.",
        priority: "P2",
        defaultStatus: "not_started",
      },
    ],
  },
];
