import type { Section } from "@/lib/scope-data";

// Founder's personal To-Do buckets (replaces legacy Dev Phases).
export const TODO_SECTIONS: Section[] = [
  {
    id: "todo-today",
    title: "Do Today (Manual P0)",
    focus: "Quick ~15-minute founder actions that unblock live email & lead capture",
    tasks: [
      {
        id: "todo-zoho-dns",
        title: "Verify Zoho Mail DNS (MX, SPF, DKIM, DMARC) in NamesLink",
        note: "Open Zoho Mail Admin → DNS Mapping and add all records in NamesLink until every check is green so outreach never hits Spam.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-zoho-display-name",
        title: "Rename hello@oddbranch.xyz display name to 'Oddbranch'",
        note: "Change from 'Oddbranch Studio' to 1-word 'Oddbranch' in Zoho Users so outbound emails match the brand name.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-web3forms-key",
        title: "Get Web3Forms Access Key & add to Vercel env vars",
        note: "Generate free key at web3forms.com/#start for hello@oddbranch.xyz, set WEB3FORMS_ACCESS_KEY in Vercel, and redeploy.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-test-brief-inbox",
        title: "Send test brief on oddbranch.xyz/#contact → check Zoho Inbox",
        note: "Confirm the form succeeds cleanly and lands in hello@oddbranch.xyz Inbox (not Spam).",
        priority: "P0",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "todo-web-swarm",
    title: "Website & Prototypes",
    focus: "Review Swarm v10, commit checkpoint, and launch Swarm v11 (Bengkel + Dental)",
    tasks: [
      {
        id: "todo-review-v10",
        title: "Inspect Swarm v10 live on Desktop & Mobile",
        note: "Verify Hero has 0 clipped text, /demos/* has 0 double navbars, navbar scroll-spy is fixed, and /projects has zero off-brand images.",
        priority: "P0",
        defaultStatus: "in_progress",
      },
      {
        id: "todo-git-commit-v10",
        title: "Run clean Git commit checkpoint in New-Project-Init",
        note: "Commit v1–v10 baseline before starting Swarm #2 so rollback is instant if needed.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-launch-swarm-v11",
        title: "Fire Swarm #2 (v11): APEXWERK Auto + Upgraded Harbour Dental",
        note: "Paste oddbranch_v11_swarm2_tier1_prototypes.md once v10 is committed to build the LA/NYC/London-grade Bengkel & Dental demos.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-writing-agent-pass",
        title: "Approve consumer-first copy drafts from Writing Agent",
        note: "Review Current → Proposed homepage copy against oddbranch_writing_agent_handoff.md so non-tech clients get it in 5 seconds.",
        priority: "P1",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "todo-tweetcleaner",
    title: "TweetCleaner To-Do",
    focus: "Polish Chrome Web Store listing, clean visuals & payout hygiene",
    tasks: [
      {
        id: "todo-tc-clean-screenshots",
        title: "Capture clean TweetCleaner UI screenshots (drop shotgun bird)",
        note: "Take crisp 1280×800 CWS + landing screenshots showing privacy-first local scanning & ghost retweet cleanup.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-tc-publish-cws",
        title: "Update manifest.json title & submit CWS draft review",
        note: "Set name to 'TweetCleaner by Oddbranch — Bulk Delete X Posts & Ghost Retweets' and publish with Official URL tweetcleaner.oddbranch.xyz.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-tc-gumroad-payout",
        title: "Confirm Gumroad payout routes directly to Bank Jago IDR",
        note: "Double-check payout schedule & bank routing so $19.99 Pro sales arrive with minimal FX loss.",
        priority: "P1",
        defaultStatus: "not_started",
      },
    ],
  },
  {
    id: "todo-outreach-admin",
    title: "Outreach & Founder Admin",
    focus: "Start winning clients from the 633-prospect list + payments & channels",
    tasks: [
      {
        id: "todo-pick-first-20",
        title: "Shortlist first 20 targets from 633-prospect CSV",
        note: "Pick 10 Regional AU/NZ/SG Dentists + 10 Euro/PPF Auto Workshops with obviously dated 2015 websites.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-record-5-looms",
        title: "Record & send first 5 personalized 2-min Loom audits",
        note: "Show their current mobile site vs Harbour Dental / APEXWERK prototype and offer a no-call written quote.",
        priority: "P0",
        defaultStatus: "not_started",
      },
      {
        id: "todo-setup-wise-grey",
        title: "Verify Wise / Grey.co receiving accounts + Bank Jago test",
        note: "Ensure US ACH / EUR SEPA / GBP / AUD receiving details are ready before sending Invoice #1.",
        priority: "P1",
        defaultStatus: "not_started",
      },
      {
        id: "todo-bing-ig-x",
        title: "Import GSC to Bing + add IG bio link + claim X @oddbranchxyz",
        note: "Quick 10-minute distribution sweep once Zoho Mail hello@oddbranch.xyz is verified.",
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
];
