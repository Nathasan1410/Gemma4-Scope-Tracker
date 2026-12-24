"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  KnowledgeCategory,
  KnowledgeDoc,
  KnowledgeManifest,
} from "@/lib/knowledge-types";
import { MarkdownBlock } from "@/components/MarkdownBlock";

export type KnowledgeViewMode = "docs" | "links";

type AggregatedLink = {
  url: string;
  label: string;
  host: string;
  docId: string;
  docTitle: string;
  category: KnowledgeCategory;
};

const mdCache = new Map<string, string>();
let manifestCache: KnowledgeManifest | null = null;

export function useKnowledgeState(enabled: boolean) {
  const [manifest, setManifest] = useState<KnowledgeManifest | null>(manifestCache);
  const [manifestLoading, setManifestLoading] = useState(false);
  const [manifestError, setManifestError] = useState("");
  const [viewMode, setViewMode] = useState<KnowledgeViewMode>("docs");
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | KnowledgeCategory>("All");
  const [selectedDocId, setSelectedDocId] = useState<string>(manifestCache?.docs[0]?.id ?? "");

  useEffect(() => {
    if (!enabled || manifestCache) return;
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setManifestLoading(true);
    setManifestError("");
    fetch("/knowledge/index.json")
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as KnowledgeManifest;
      })
      .then((data) => {
        if (cancelled) return;
        manifestCache = data;
        setManifest(data);
        setSelectedDocId((prev) => prev || data.docs[0]?.id || "");
        setManifestLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setManifestError(err instanceof Error ? err.message : "Failed to load knowledge index");
        setManifestLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  const docs = useMemo(() => manifest?.docs ?? [], [manifest]);
  const categories = useMemo(() => manifest?.categories ?? [], [manifest]);
  const stats = manifest?.stats ?? { totalDocs: 0, totalUniqueLinks: 0, totalWords: 0, generatedAt: "" };

  const allLinks = useMemo<AggregatedLink[]>(() => {
    const seen = new Map<string, AggregatedLink>();
    for (const doc of docs) {
      for (const link of doc.links) {
        if (seen.has(link.url)) continue;
        let host = "";
        try {
          host = new URL(link.url).hostname.replace(/^www\./, "");
        } catch {
          host = link.url;
        }
        seen.set(link.url, {
          url: link.url,
          label: link.label,
          host,
          docId: doc.id,
          docTitle: doc.title,
          category: doc.category,
        });
      }
    }
    return Array.from(seen.values());
  }, [docs]);

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return docs.filter((doc) => {
      if (selectedCategory !== "All" && doc.category !== selectedCategory) return false;
      if (!q) return true;
      return doc.searchText.includes(q);
    });
  }, [docs, query, selectedCategory]);

  const filteredLinks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allLinks.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.url.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        item.host.toLowerCase().includes(q) ||
        item.docTitle.toLowerCase().includes(q)
      );
    });
  }, [allLinks, query, selectedCategory]);

  const selectedDoc = useMemo<KnowledgeDoc | undefined>(() => {
    return docs.find((d) => d.id === selectedDocId) ?? filteredDocs[0] ?? docs[0];
  }, [docs, selectedDocId, filteredDocs]);

  function selectByPublicPath(publicPath: string) {
    const normalized = publicPath.toLowerCase();
    const hit = docs.find((d) => d.publicPath.toLowerCase() === normalized);
    if (hit) {
      setViewMode("docs");
      setSelectedCategory("All");
      setSelectedDocId(hit.id);
    }
  }

  return {
    manifestLoading,
    manifestError,
    docs,
    categories,
    stats,
    viewMode,
    setViewMode,
    query,
    setQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDocId,
    setSelectedDocId,
    filteredDocs,
    filteredLinks,
    selectedDoc,
    selectByPublicPath,
  };
}

export function KnowledgeSidebar({
  state,
}: {
  state: ReturnType<typeof useKnowledgeState>;
}) {
  const {
    manifestLoading,
    manifestError,
    docs,
    categories,
    stats,
    viewMode,
    setViewMode,
    query,
    setQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDoc,
    setSelectedDocId,
    filteredDocs,
    filteredLinks,
  } = state;

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: docs.length };
    for (const c of categories) map[c] = 0;
    for (const d of docs) map[d.category] = (map[d.category] ?? 0) + 1;
    return map;
  }, [docs, categories]);

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              Oddbranch Knowledge Base
            </div>
            <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
              {manifestLoading
                ? "Loading knowledge index…"
                : `${stats.totalDocs} MD docs · ${stats.totalUniqueLinks.toLocaleString()} source links`}
            </div>
          </div>
          <div className="flex rounded-full border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-700 dark:bg-zinc-950">
            <button
              type="button"
              onClick={() => setViewMode("docs")}
              className={[
                "rounded-full px-2.5 py-1 text-[11px] font-semibold transition",
                viewMode === "docs"
                  ? "bg-zinc-900 text-white dark:bg-[#f2ff37] dark:text-[#111111]"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100",
              ].join(" ")}
            >
              Docs
            </button>
            <button
              type="button"
              onClick={() => setViewMode("links")}
              className={[
                "rounded-full px-2.5 py-1 text-[11px] font-semibold transition",
                viewMode === "links"
                  ? "bg-zinc-900 text-white dark:bg-[#f2ff37] dark:text-[#111111]"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100",
              ].join(" ")}
            >
              Links
            </button>
          </div>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            viewMode === "docs"
              ? "Search docs, topics, transcripts..."
              : "Search 1,300+ reference URLs..."
          }
          className="mt-2.5 h-9 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500"
        />

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {(["All", ...categories] as const).map((cat) => {
            const active = selectedCategory === cat;
            const shortLabel =
              cat === "All"
                ? `All (${categoryCounts.All ?? 0})`
                : `${cat.split(" ")[0]} (${categoryCounts[cat] ?? 0})`;
            return (
              <button
                key={cat}
                type="button"
                title={cat}
                onClick={() => setSelectedCategory(cat)}
                className={[
                  "rounded-full border px-2.5 py-1 text-[11px] font-medium transition",
                  active
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-[#f2ff37] dark:bg-[#f2ff37] dark:text-[#111111]"
                    : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200",
                ].join(" ")}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {manifestError ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {manifestError}
        </div>
      ) : manifestLoading ? (
        <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-5 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          Loading knowledge documents…
        </div>
      ) : viewMode === "links" ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400">
          Showing <span className="font-semibold text-zinc-900 dark:text-zinc-100">{filteredLinks.length}</span> unique
          source links on the right panel. Switch back to{" "}
          <button
            type="button"
            onClick={() => setViewMode("docs")}
            className="font-semibold text-zinc-900 underline dark:text-[#f2ff37]"
          >
            Docs
          </button>{" "}
          to read full Markdown playbooks &amp; transcripts.
        </div>
      ) : filteredDocs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-200 bg-white px-4 py-5 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          No knowledge docs match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid gap-2.5">
          {filteredDocs.map((doc) => {
            const isSelected = selectedDoc?.id === doc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDocId(doc.id)}
                className={[
                  "w-full rounded-2xl border p-3.5 text-left transition",
                  "bg-white hover:bg-zinc-50 dark:bg-zinc-900/90 dark:hover:bg-zinc-800/80",
                  isSelected
                    ? "border-zinc-900 ring-2 ring-zinc-900/10 dark:border-[#f2ff37]/80 dark:ring-[#f2ff37]/15"
                    : "border-zinc-200 dark:border-zinc-800",
                ].join(" ")}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {doc.pinned ? (
                        <span className="rounded-md bg-[#f2ff37] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#111111]">
                          Core
                        </span>
                      ) : null}
                      <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                        {doc.category}
                      </span>
                    </div>
                    <div className="mt-1.5 line-clamp-2 text-xs font-semibold leading-4 text-zinc-900 dark:text-zinc-100">
                      {doc.title}
                    </div>
                    <div className="mt-1 line-clamp-2 text-[11px] leading-4 text-zinc-500 dark:text-zinc-400">
                      {doc.summary}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="rounded-lg bg-zinc-100 px-2 py-1 text-[10px] font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {doc.sizeKb} KB
                    </div>
                    {doc.linkCount > 0 ? (
                      <div className="mt-1 text-[10px] font-medium text-zinc-500 dark:text-[#f2ff37]/80">
                        {doc.linkCount} links
                      </div>
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function KnowledgeReader({
  state,
}: {
  state: ReturnType<typeof useKnowledgeState>;
}) {
  const { manifestLoading, stats, viewMode, setViewMode, selectedDoc, setSelectedDocId, filteredLinks, selectByPublicPath } = state;
  const [markdown, setMarkdown] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [showRaw, setShowRaw] = useState(false);
  const [showLinksDrawer, setShowLinksDrawer] = useState(false);
  const [copiedState, setCopiedState] = useState<"idle" | "md" | "path">("idle");
  const [visibleLinksCount, setVisibleLinksCount] = useState(120);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisibleLinksCount(120);
  }, [filteredLinks]);

  useEffect(() => {
    if (viewMode !== "docs" || !selectedDoc) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowLinksDrawer(false);
    setShowRaw(false);
    const cached = mdCache.get(selectedDoc.publicPath);
    if (cached !== undefined) {
      setMarkdown(cached);
      setLoading(false);
      setError("");
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError("");
    fetch(selectedDoc.publicPath)
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (cancelled) return;
        mdCache.set(selectedDoc.publicPath, text);
        setMarkdown(text);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Failed to load document");
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [viewMode, selectedDoc]);

  if (manifestLoading) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-6 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400">
        Loading knowledge base…
      </div>
    );
  }

  if (viewMode === "links") {
    const sliced = filteredLinks.slice(0, visibleLinksCount);
    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              All Referenced Sources &amp; Links
            </h2>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              {filteredLinks.length.toLocaleString()} deduplicated external URLs extracted from all {stats.totalDocs} Markdown research files &amp; transcripts.
            </p>
          </div>
        </div>

        <div className="grid gap-2">
          {sliced.map((item) => (
            <div
              key={item.url}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/90"
            >
              <div className="min-w-0 flex-1">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-xs font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-900 dark:text-[#f2ff37] dark:decoration-[#f2ff37]/40"
                >
                  {item.label}
                </a>
                <div className="mt-0.5 truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {item.url}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedDocId(item.docId);
                  setViewMode("docs");
                }}
                className="shrink-0 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
                title={`Open source doc: ${item.docTitle}`}
              >
                Source doc &rarr;
              </button>
            </div>
          ))}
        </div>

        {filteredLinks.length > visibleLinksCount ? (
          <button
            type="button"
            onClick={() => setVisibleLinksCount((n) => n + 150)}
            className="mx-auto h-9 rounded-full border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Load more links ({filteredLinks.length - visibleLinksCount} remaining)
          </button>
        ) : null}
      </div>
    );
  }

  if (!selectedDoc) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-200 bg-white px-4 py-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
        Pick a knowledge document from the left panel.
      </div>
    );
  }

  async function copyText(text: string, kind: "md" | "path") {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedState(kind);
      window.setTimeout(() => setCopiedState("idle"), 1600);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedDoc.pinned ? (
              <span className="rounded-md bg-[#f2ff37] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#111111]">
                Core Handbook
              </span>
            ) : null}
            <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {selectedDoc.category}
            </span>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {selectedDoc.wordCount.toLocaleString()} words · {selectedDoc.sizeKb} KB · {selectedDoc.updatedAt}
            </span>
          </div>
          <h2 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {selectedDoc.title}
          </h2>
          <button
            type="button"
            onClick={() => void copyText(selectedDoc.repoPath, "path")}
            className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-[#f2ff37]"
            title="Click to copy repo path for AI agents"
          >
            <span>{selectedDoc.repoPath}</span>
            <span className="text-[10px] opacity-80">
              {copiedState === "path" ? "(copied!)" : "(copy path)"}
            </span>
          </button>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowRaw((v) => !v)}
            className="h-8 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {showRaw ? "Rendered" : "Raw MD"}
          </button>
          <button
            type="button"
            onClick={() => void copyText(markdown, "md")}
            disabled={!markdown}
            className="h-8 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-800 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {copiedState === "md" ? "Copied!" : "Copy MD"}
          </button>
          <a
            href={selectedDoc.publicPath}
            download={`${selectedDoc.slug.split("/").pop() ?? "doc"}.md`}
            className="inline-flex h-8 items-center rounded-full bg-zinc-900 px-3 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-[#f2ff37] dark:text-[#111111] dark:hover:bg-[#e5f22d]"
          >
            Download .md
          </a>
        </div>
      </div>

      {selectedDoc.linkCount > 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/90">
          <button
            type="button"
            onClick={() => setShowLinksDrawer((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs font-semibold text-zinc-900 dark:text-zinc-100"
          >
            <span>
              Referenced Sources &amp; Links in this doc ({selectedDoc.linkCount})
            </span>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {showLinksDrawer ? "Hide ▲" : "Show ▼"}
            </span>
          </button>
          {showLinksDrawer ? (
            <div className="max-h-60 overflow-auto border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <ul className="space-y-1.5 text-xs">
                {selectedDoc.links.map((link) => (
                  <li key={link.url} className="flex items-baseline gap-2">
                    <span className="text-zinc-400">&bull;</span>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-2 hover:decoration-zinc-900 dark:text-[#f2ff37] dark:decoration-[#f2ff37]/40"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      {loading ? (
        <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-6 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400">
          Loading {selectedDoc.repoPath}…
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          Could not load document: {error}
        </div>
      ) : showRaw ? (
        <pre className="overflow-auto rounded-2xl border border-zinc-200 bg-white p-4 font-mono text-xs leading-5 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
          {markdown}
        </pre>
      ) : (
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/90">
          <MarkdownBlock md={markdown} onSelectKnowledgePath={selectByPublicPath} />
        </div>
      )}
    </div>
  );
}
