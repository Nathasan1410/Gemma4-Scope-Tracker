import fs from "node:fs";
import path from "node:path";

const REPO_ROOT = path.resolve(process.cwd());
const PUBLIC_KNOWLEDGE_DIR = path.join(REPO_ROOT, "public", "knowledge");
const OUTPUT_JSON = path.join(PUBLIC_KNOWLEDGE_DIR, "index.json");

// Optional source directory passed as CLI arg when syncing fresh research from Antigravity brain
const SOURCE_DIR = process.argv[2] ? path.resolve(process.argv[2]) : null;

const CATEGORY_ORDER = [
  "Master Handbook",
  "Reels & X Validations",
  "Agencies & Benchmarks",
  "Sales, Pricing & Outreach",
  "Market & Geo Research",
  "Leads & Pre-Builds",
  "Handoffs & Transcripts",
];

const PINNED_SLUGS = new Set([
  "oddbranch_master_knowledge_board",
  "oddbranch_fb_thread_406_source_master_validation",
  "oddbranch_19_links_transcripts_and_validated_knowledge",
  "oddbranch_top8_ad_leaker_prebuild_pack",
  "oddbranch_locked_zero_budget_direction",
]);

function walkMd(dir, base = dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMd(full, base));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      results.push({
        full,
        rel: path.relative(base, full).replace(/\\/g, "/"),
      });
    }
  }
  return results;
}

function classifyDoc(rel) {
  const r = rel.toLowerCase();
  if (
    r === "oddbranch_master_knowledge_board.md" ||
    r === "oddbranch_fb_thread_406_source_master_validation.md" ||
    r === "oddbranch_locked_zero_budget_direction.md" ||
    r === "oddbranch_master_validation_and_1k_roadmap.md" ||
    r === "oddbranch_zero_copium_idea_validation.md"
  ) {
    return "Master Handbook";
  }
  if (
    r.includes("19_links_transcripts") ||
    r.startsWith("scratch/reels_batch/") ||
    r.includes("reels_strategy") ||
    r.includes("raw_14_ig_reels_transcripts")
  ) {
    return "Reels & X Validations";
  }
  if (
    r.startsWith("scratch/real_agencies/") ||
    r.startsWith("scratch/tier1/") ||
    r.includes("tier1_benchmark")
  ) {
    return "Agencies & Benchmarks";
  }
  if (
    r.startsWith("scratch/sales_truth/") ||
    r.startsWith("scratch/anti_rejection/") ||
    r.includes("sales_pricing") ||
    r.includes("anti_rejection") ||
    r.includes("first_call")
  ) {
    return "Sales, Pricing & Outreach";
  }
  if (
    r.startsWith("scratch/hot_leads/") ||
    r.includes("dentist_leads") ||
    r.includes("top8_ad_leaker") ||
    r.includes("battle_pack") ||
    r.includes("tier_b_")
  ) {
    return "Leads & Pre-Builds";
  }
  if (
    r.startsWith("scratch/fb_thread_validation/") ||
    r.includes("gsc_crawled_not_indexed") ||
    r.startsWith("scratch/geo/") ||
    r.startsWith("scratch/deep_decision/") ||
    r.startsWith("scratch/final_truth/") ||
    r.startsWith("scratch/idea_validation/") ||
    r.startsWith("scratch/0") ||
    r.includes("geo_arbitrage")
  ) {
    return "Market & Geo Research";
  }
  return "Handoffs & Transcripts";
}

function cleanFileLinks(md) {
  // Rewrite local Antigravity brain file:/// links to live /knowledge/... static paths
  return md.replace(
    /file:\/\/\/C:\/Users\/Lenovo\/\.gemini\/antigravity\/brain\/69cd2839-8cc0-4ddc-96a8-8d8460a17f59\/([^\s)]+)/gi,
    (_m, sub) => `/knowledge/${sub.replace(/\\/g, "/")}`,
  );
}

function extractTitle(md, rel) {
  const m = md.match(/^#\s+(.+)$/m);
  if (m) return m[1].replace(/[*_`]/g, "").trim();
  const base = path.basename(rel, ".md");
  return base
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function extractSummary(md) {
  const lines = md.split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#") || line.startsWith("|") || line.startsWith("---") || line.startsWith("```")) continue;
    const cleaned = line
      .replace(/^>\s*/, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    if (cleaned.length >= 24) {
      return cleaned.length > 180 ? `${cleaned.slice(0, 177)}...` : cleaned;
    }
  }
  return "Oddbranch research & knowledge document.";
}

function extractHeadings(md) {
  const out = [];
  for (const m of md.matchAll(/^#{2,3}\s+(.+)$/gm)) {
    const h = m[1].replace(/[*_`[\]]/g, "").trim();
    if (h) out.push(h);
    if (out.length >= 24) break;
  }
  return out;
}

function extractLinks(md) {
  const seen = new Set();
  const links = [];

  // 1. Markdown links [label](https://...)
  for (const m of md.matchAll(/\[([^\]]{1,120})\]\((https?:\/\/[^\s)<>"]+)\)/g)) {
    const rawUrl = m[2].replace(/[.,;:]+$/, "");
    if (seen.has(rawUrl)) continue;
    seen.add(rawUrl);
    links.push({
      label: m[1].replace(/[*_`]/g, "").trim(),
      url: rawUrl,
    });
  }

  // 2. Bare URLs
  for (const m of md.matchAll(/(?<![(\["'])https?:\/\/[^\s)<>"'`]+/g)) {
    const rawUrl = m[0].replace(/[.,;:!?]+$/, "");
    if (seen.has(rawUrl)) continue;
    seen.add(rawUrl);
    let label = rawUrl;
    try {
      const u = new URL(rawUrl);
      label = `${u.hostname.replace(/^www\./, "")}${u.pathname === "/" ? "" : u.pathname.slice(0, 48)}`;
    } catch {
      // keep rawUrl
    }
    links.push({ label, url: rawUrl });
  }

  return links;
}

function syncFromSource(sourceDir) {
  fs.mkdirSync(PUBLIC_KNOWLEDGE_DIR, { recursive: true });
  const srcFiles = walkMd(sourceDir);
  for (const f of srcFiles) {
    // Skip internal .system_generated logs if any
    if (f.rel.startsWith(".system_generated/") || f.rel.startsWith(".user_uploaded/")) continue;
    const dst = path.join(PUBLIC_KNOWLEDGE_DIR, f.rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    const raw = fs.readFileSync(f.full, "utf8");
    fs.writeFileSync(dst, cleanFileLinks(raw), "utf8");
  }

  // Also convert raw IG transcripts JSON into a clean readable Markdown file
  const transcriptsJson = path.join(sourceDir, "scratch", "reels_batch", "transcripts_full.json");
  if (fs.existsSync(transcriptsJson)) {
    const buf = fs.readFileSync(transcriptsJson);
    const jsonText =
      buf[0] === 0xff && buf[1] === 0xfe
        ? buf.slice(2).toString("utf16le")
        : buf.toString("utf8").replace(/^\uFEFF/, "");
    const parsed = JSON.parse(jsonText);
    const items = parsed.items ?? [];
    const lines = [
      "# Raw Verbatim Transcripts — 14 Instagram Reels & Posts (InstaBox VPS)",
      "",
      "> Transcribed via InstaBox VPS (`insta-try`, `yt-dlp` + `faster-whisper`) with zero local CPU/Whisper usage. Every caption, metadata field, and verbatim audio transcript is preserved below.",
      "",
    ];
    for (const it of items) {
      lines.push(`## ${String(it.idx).padStart(2, "0")}. @${it.handle}`);
      lines.push(`- **URL:** ${it.url}`);
      lines.push(`- **Status:** \`${it.status}\` | **Duration:** ${it.duration ? `${it.duration}s` : "N/A"} | **Likes:** ${it.likes ?? "N/A"} | **Upload Date:** ${it.upload_date ?? "N/A"}`);
      lines.push("");
      if (it.caption) {
        lines.push("### Caption / Description");
        lines.push(it.caption);
        lines.push("");
      }
      if (it.transcript) {
        lines.push("### Verbatim Audio Transcript");
        lines.push(it.transcript);
        lines.push("");
      }
      lines.push("---");
      lines.push("");
    }
    const outPath = path.join(PUBLIC_KNOWLEDGE_DIR, "scratch", "reels_batch", "raw_14_ig_reels_transcripts.md");
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, lines.join("\n"), "utf8");
  }
}

if (SOURCE_DIR) {
  syncFromSource(SOURCE_DIR);
}

const files = walkMd(PUBLIC_KNOWLEDGE_DIR);
const docs = files.map((f) => {
  const md = fs.readFileSync(f.full, "utf8");
  const stat = fs.statSync(f.full);
  const slug = f.rel.replace(/\.md$/i, "").replace(/[^a-zA-Z0-9/_-]+/g, "-");
  const title = extractTitle(md, f.rel);
  const category = classifyDoc(f.rel);
  const summary = extractSummary(md);
  const headings = extractHeadings(md);
  const links = extractLinks(md);
  const words = md.split(/\s+/).filter(Boolean).length;
  const domains = [...new Set(links.map((l) => {
    try { return new URL(l.url).hostname.replace(/^www\./, ""); } catch { return ""; }
  }).filter(Boolean))].slice(0, 35);

  const searchText = [title, category, f.rel, summary, ...headings, ...domains]
    .join(" ")
    .toLowerCase();

  return {
    id: `kb_${slug.replace(/[^a-zA-Z0-9]+/g, "_").toLowerCase()}`,
    slug,
    title,
    category,
    pinned: PINNED_SLUGS.has(slug),
    summary,
    publicPath: `/knowledge/${f.rel}`,
    repoPath: `public/knowledge/${f.rel}`,
    updatedAt: stat.mtime.toISOString().slice(0, 10),
    sizeKb: Math.round((stat.size / 1024) * 10) / 10,
    wordCount: words,
    linkCount: links.length,
    links,
    searchText,
  };
});

docs.sort((a, b) => {
  if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
  const catDiff = CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category);
  if (catDiff !== 0) return catDiff;
  return a.title.localeCompare(b.title);
});

const totalLinks = new Set(docs.flatMap((d) => d.links.map((l) => l.url))).size;

const payload = {
  categories: CATEGORY_ORDER,
  stats: {
    totalDocs: docs.length,
    totalUniqueLinks: totalLinks,
    totalWords: docs.reduce((sum, d) => sum + d.wordCount, 0),
    generatedAt: new Date().toISOString().slice(0, 10),
  },
  docs,
};

fs.writeFileSync(OUTPUT_JSON, JSON.stringify(payload), "utf8");
console.log(`Indexed ${docs.length} knowledge docs (${totalLinks} unique source URLs) -> ${OUTPUT_JSON}`);
