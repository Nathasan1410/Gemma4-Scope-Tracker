"use client";

import { useEffect, useMemo, useState } from "react";
import type { Priority, Section, Task, TaskStatus } from "@/lib/scope-data";
import { SECTIONS } from "@/lib/scope-data";
import { TODO_SECTIONS } from "@/lib/todo-data";
import {
  loadStoredState,
  saveStoredState,
  sanitizeCustomTodos,
  type CustomTodo,
} from "@/lib/storage";
import { mergeReports, SEED_REPORTS, type Report } from "@/lib/reports";
import { ScopeCard } from "@/components/ScopeCard";
import { SegmentAccordion } from "@/components/SegmentAccordion";
import { ProjectBriefAccordion } from "@/components/ProjectBriefAccordion";
import { MarkdownBlock } from "@/components/MarkdownBlock";
import {
  KnowledgeReader,
  KnowledgeSidebar,
  useKnowledgeState,
} from "@/components/KnowledgeBrowser";

type TrackerTab = "roadmap" | "todo" | "knowledge" | "reports" | "changelog";
type SyncMode = "loading" | "local" | "shared";

const THEME_STORAGE_KEY = "oddbranch-board:theme";

function buildDefaultStatusMap(sections: Section[]) {
  const map: Record<string, TaskStatus> = {};
  for (const s of sections) for (const t of s.tasks) map[t.id] = t.defaultStatus ?? "not_started";
  return map;
}

function filterTasks(tasks: Task[], opts: { showAllPriorities: boolean }) {
  if (opts.showAllPriorities) return tasks.filter((t) => t.priority !== "CUT");
  return tasks.filter((t) => t.priority === "P0");
}

type ChangelogEntry = {
  id: string; // usually date
  date: string; // YYYY-MM-DD
  title?: string;
  summary: string;
  sections: {
    added: string[];
    changed: string[];
    removed: string[];
    notes: string[];
  };
};

function parseChangelog(md: string): ChangelogEntry[] {
  const lines = md.split(/\r?\n/);
  const entries: ChangelogEntry[] = [];

  let current: ChangelogEntry | null = null;
  let currentSection: keyof ChangelogEntry["sections"] | null = null;

  const pushCurrent = () => {
    if (!current) return;
    const first =
      current.sections.added[0] ??
      current.sections.changed[0] ??
      current.sections.removed[0] ??
      current.sections.notes[0] ??
      "";
    const summary =
      (current.title && current.title.trim().length > 0 ? current.title.trim() : first.trim()) || "Update";
    current.summary = summary;
    entries.push(current);
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line.length === 0) continue;

    const h2 = line.match(/^##\s+(\d{4}-\d{2}-\d{2})(?:\s+(.*))?$/);
    if (h2) {
      pushCurrent();
      current = {
        id: h2[1],
        date: h2[1],
        title: h2[2]?.trim() || undefined,
        summary: "",
        sections: { added: [], changed: [], removed: [], notes: [] },
      };
      currentSection = null;
      continue;
    }

    if (!current) continue;

    const h3 = line.match(/^###\s+(.*)$/);
    if (h3) {
      const label = h3[1].toLowerCase();
      if (label.includes("added")) currentSection = "added";
      else if (label.includes("changed")) currentSection = "changed";
      else if (label.includes("removed")) currentSection = "removed";
      else currentSection = "notes";
      continue;
    }

    const bullet = line.match(/^-+\s+(.*)$/);
    if (bullet) {
      const text = bullet[1].trim();
      const target = currentSection ?? "notes";
      current.sections[target].push(text);
      continue;
    }
  }

  pushCurrent();

  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<TrackerTab>("roadmap");
  const [selectedRoadmapId, setSelectedRoadmapId] = useState<string>(SECTIONS[0]?.id ?? "");
  const [selectedTodoId, setSelectedTodoId] = useState<string>(TODO_SECTIONS[0]?.id ?? "");
  const [customTodos, setCustomTodos] = useState<CustomTodo[]>([]);
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [newTodoNote, setNewTodoNote] = useState("");
  const [newTodoPriority, setNewTodoPriority] = useState<Priority>("P0");
  const [reports, setReports] = useState<Report[]>(() => SEED_REPORTS);
  const [selectedReportId, setSelectedReportId] = useState<string>(SEED_REPORTS[0]?.id ?? "");
  const [reportSaveStatus, setReportSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [changelogEntries, setChangelogEntries] = useState<ChangelogEntry[]>([]);
  const [selectedChangelogId, setSelectedChangelogId] = useState<string>("");
  const [showAllPriorities, setShowAllPriorities] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const [syncMode, setSyncMode] = useState<SyncMode>("loading");
  const knowledgeState = useKnowledgeState(activeTab === "knowledge");
  const [statusById, setStatusById] = useState<Record<string, TaskStatus>>(() =>
    buildDefaultStatusMap([...SECTIONS, ...TODO_SECTIONS]),
  );

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const nextDark = savedTheme ? savedTheme === "dark" : true;
      // Syncing initial theme state on mount from localStorage/DOM.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsDark(nextDark);
      document.documentElement.classList.toggle("dark", nextDark);
    } catch {
      document.documentElement.classList.add("dark");
    }
  }, []);

  function toggleTheme() {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }

  useEffect(() => {
    const stored = loadStoredState();
    if (stored) {
      // Loading persisted client state on mount is expected for this personal tracker.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatusById((prev) => ({ ...prev, ...stored.taskStatusById }));
      if (stored.customTodos && stored.customTodos.length > 0) {
        setCustomTodos(stored.customTodos);
      }
    }

    let cancelled = false;

    async function loadSharedState() {
      try {
        const response = await fetch("/api/tracker-state", {
          cache: "no-store",
        });
        const data = (await response.json()) as {
          mode?: "local" | "shared";
          state?: {
            taskStatusById?: Record<string, TaskStatus>;
            customTodos?: CustomTodo[];
            reports?: Report[];
          } | null;
        };

        if (cancelled) return;

        setSyncMode(data.mode === "shared" ? "shared" : "local");
        if (data.state?.taskStatusById) {
          setStatusById((prev) => ({ ...prev, ...data.state!.taskStatusById }));
        }
        if (Array.isArray(data.state?.customTodos)) {
          setCustomTodos(sanitizeCustomTodos(data.state!.customTodos));
        }
        if (data.state?.reports) {
          const merged = mergeReports(data.state.reports, SEED_REPORTS);
          setReports(merged);
          setSelectedReportId((prev) => prev || merged[0]?.id || "");
        }
      } catch {
        if (!cancelled) setSyncMode("local");
      }
    }

    void loadSharedState();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/tracker-changelog", { cache: "no-store" });
        const md = await res.text();
        if (cancelled) return;
        const parsed = parseChangelog(md);
        setChangelogEntries(parsed);
        setSelectedChangelogId((prev) => prev || parsed[0]?.id || "");
      } catch {
        if (!cancelled) setChangelogEntries([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    saveStoredState({
      taskStatusById: statusById,
      customTodos,
      updatedAt: new Date().toISOString(),
    });
  }, [statusById, customTodos]);

  useEffect(() => {
    if (syncMode !== "shared") return;

    const interval = window.setInterval(async () => {
      try {
        const response = await fetch("/api/tracker-state", { cache: "no-store" });
        const data = (await response.json()) as {
          mode?: "local" | "shared";
          state?: {
            taskStatusById?: Record<string, TaskStatus>;
            customTodos?: CustomTodo[];
            reports?: Report[];
          } | null;
        };
        if (data.mode !== "shared" || !data.state) return;
        if (data.state.taskStatusById) {
          setStatusById((prev) => ({ ...prev, ...data.state!.taskStatusById }));
        }
        if (Array.isArray(data.state.customTodos)) {
          setCustomTodos(sanitizeCustomTodos(data.state.customTodos));
        }
        if (data.state.reports) {
          setReports(mergeReports(data.state.reports, SEED_REPORTS));
        }
      } catch {
        // Keep current local state if the shared refresh fails.
      }
    }, 15000);

    return () => {
      window.clearInterval(interval);
    };
  }, [syncMode]);

  const mergedTodoSections = useMemo<Section[]>(() => {
    return TODO_SECTIONS.map((section) => {
      const extras: Task[] = customTodos
        .filter((t) => t.sectionId === section.id)
        .map((t) => ({
          id: t.id,
          title: t.title,
          note: t.note,
          priority: t.priority,
          defaultStatus: "not_started",
        }));
      return {
        ...section,
        tasks: [...extras, ...section.tasks],
      };
    });
  }, [customTodos]);

  const customTaskIds = useMemo(() => new Set(customTodos.map((t) => t.id)), [customTodos]);

  const activeSections = activeTab === "roadmap" ? SECTIONS : mergedTodoSections;
  const selectedSectionId = activeTab === "roadmap" ? selectedRoadmapId : selectedTodoId;
  const setSelectedSectionId = activeTab === "roadmap" ? setSelectedRoadmapId : setSelectedTodoId;
  const dataFile = activeTab === "roadmap" ? "src/lib/scope-data.ts" : "src/lib/todo-data.ts";

  const selectedSection = useMemo(
    () => activeSections.find((s) => s.id === selectedSectionId) ?? activeSections[0],
    [activeSections, selectedSectionId],
  );

  const visibleTasks = useMemo(() => {
    if (!selectedSection) return [];
    return filterTasks(selectedSection.tasks, { showAllPriorities });
  }, [selectedSection, showAllPriorities]);

  const tasksByStatus = useMemo(() => {
    const notStarted: Task[] = [];
    const inProgress: Task[] = [];
    const done: Task[] = [];

    for (const t of visibleTasks) {
      const st = statusById[t.id] ?? "not_started";
      if (st === "done") done.push(t);
      else if (st === "in_progress") inProgress.push(t);
      else notStarted.push(t);
    }

    return { notStarted, inProgress, done };
  }, [visibleTasks, statusById]);

  function pushReportToShared(report: Report) {
    if (syncMode !== "shared") return;
    setReportSaveStatus("saving");
    void fetch("/api/tracker-state", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ report }),
    })
      .then(async (response) => {
        if (!response.ok) return null;
        return (await response.json()) as {
          state?: { taskStatusById?: Record<string, TaskStatus>; reports?: Report[] } | null;
        };
      })
      .then((data) => {
        if (!data?.state) return;
        if (data.state.taskStatusById) {
          setStatusById((prev) => ({ ...prev, ...data.state!.taskStatusById }));
        }
        if (data.state.reports) {
          setReports(mergeReports(data.state.reports, SEED_REPORTS));
        }
        setReportSaveStatus("saved");
      })
      .catch(() => {
        setReportSaveStatus("error");
      });
  }

  function updateTaskStatus(taskId: string, next: TaskStatus) {
    setStatusById((prev) => ({ ...prev, [taskId]: next }));

    if (syncMode !== "shared") return;

    void fetch("/api/tracker-state", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ taskId, status: next }),
    })
      .then(async (response) => {
        if (!response.ok) return null;
        return (await response.json()) as {
          state?: { taskStatusById?: Record<string, TaskStatus> } | null;
        };
      })
      .then((data) => {
        if (!data?.state?.taskStatusById) return;
        setStatusById((prev) => ({ ...prev, ...data.state!.taskStatusById }));
      })
      .catch(() => {
        // Keep local state if shared sync fails.
      });
  }

  function addCustomTodo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedTitle = newTodoTitle.trim();
    if (!trimmedTitle || !selectedSection) return;

    const todo: CustomTodo = {
      id: `custom_todo_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      sectionId: selectedSection.id,
      title: trimmedTitle,
      note: newTodoNote.trim(),
      priority: newTodoPriority,
      createdAt: new Date().toISOString(),
    };

    setCustomTodos((prev) => [todo, ...prev]);
    setStatusById((prev) => ({ ...prev, [todo.id]: "not_started" }));
    setNewTodoTitle("");
    setNewTodoNote("");

    if (syncMode !== "shared") return;

    void fetch("/api/tracker-state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customTodo: todo, taskId: todo.id, status: "not_started" }),
    }).catch(() => {
      // Keep local state if shared sync fails.
    });
  }

  function deleteCustomTodo(taskId: string) {
    setCustomTodos((prev) => prev.filter((t) => t.id !== taskId));
    setStatusById((prev) => {
      const next = { ...prev };
      delete next[taskId];
      return next;
    });

    if (syncMode !== "shared") return;

    void fetch("/api/tracker-state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deleteCustomTodoId: taskId }),
    }).catch(() => {
      // Keep local state if shared sync fails.
    });
  }

  function createNewReport() {
    const iso = new Date().toISOString();
    const date = iso.slice(0, 10);
    const id = `rep_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    const title = `Report ${date}`;
    const next: Report = {
      id,
      title,
      md: `# ${title}\n\n- `,
      createdAt: iso,
      updatedAt: iso,
    };
    setReports((prev) => [next, ...prev]);
    setSelectedReportId(id);
    pushReportToShared(next);
  }

  function updateReport(reportId: string, patch: { title?: string; md?: string }) {
    const nowIso = new Date().toISOString();
    let nextReport: Report | null = null;
    setReports((prev) => {
      const current = prev.find((r) => r.id === reportId);
      if (!current) return prev;
      nextReport = { ...current, ...patch, updatedAt: nowIso };
      return prev.map((r) => (r.id === reportId ? nextReport! : r));
    });
    if (nextReport) pushReportToShared(nextReport);
  }

  const showPriorityFilter = activeTab === "roadmap" || activeTab === "todo";

  return (
    <div className="min-h-dvh bg-[radial-gradient(1200px_600px_at_20%_-10%,#f4f4f5,transparent),radial-gradient(900px_500px_at_90%_0%,#e4e4e7,transparent),linear-gradient(to_bottom,#fafafa,#f4f4f5)] dark:bg-[radial-gradient(1200px_600px_at_20%_-10%,#18181d,transparent),radial-gradient(900px_500px_at_90%_0%,#141418,transparent),linear-gradient(to_bottom,#0b0b0e,#0e0e12)]">
      <div className="mx-auto flex h-dvh w-full max-w-6xl flex-col px-4 py-8">
        <header className="flex shrink-0 flex-col gap-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f2ff37] text-xs font-extrabold tracking-tight text-[#111111] shadow-xs ring-1 ring-black/10"
              >
                [ob.]
              </span>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  Oddbranch Board
                </h1>
                <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                  Studio roadmap, personal To-Do, knowledge base, and TweetCleaner tracker.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex h-9 rounded-full border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setActiveTab("roadmap")}
                  className={[
                    "h-8 rounded-full px-3 text-xs font-semibold transition",
                    activeTab === "roadmap"
                      ? "bg-zinc-900 text-white dark:bg-[#f2ff37] dark:text-[#111111]"
                      : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200",
                  ].join(" ")}
                  aria-pressed={activeTab === "roadmap"}
                >
                  Roadmap
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("todo")}
                  className={[
                    "h-8 rounded-full px-3 text-xs font-semibold transition",
                    activeTab === "todo"
                      ? "bg-zinc-900 text-white dark:bg-[#f2ff37] dark:text-[#111111]"
                      : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200",
                  ].join(" ")}
                  aria-pressed={activeTab === "todo"}
                >
                  To-Do
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("knowledge")}
                  className={[
                    "h-8 rounded-full px-3 text-xs font-semibold transition",
                    activeTab === "knowledge"
                      ? "bg-zinc-900 text-white dark:bg-[#f2ff37] dark:text-[#111111]"
                      : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200",
                  ].join(" ")}
                  aria-pressed={activeTab === "knowledge"}
                >
                  Knowledge
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("reports")}
                  className={[
                    "h-8 rounded-full px-3 text-xs font-semibold transition",
                    activeTab === "reports"
                      ? "bg-zinc-900 text-white dark:bg-[#f2ff37] dark:text-[#111111]"
                      : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200",
                  ].join(" ")}
                  aria-pressed={activeTab === "reports"}
                >
                  Reports
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("changelog")}
                  className={[
                    "h-8 rounded-full px-3 text-xs font-semibold transition",
                    activeTab === "changelog"
                      ? "bg-zinc-900 text-white dark:bg-[#f2ff37] dark:text-[#111111]"
                      : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200",
                  ].join(" ")}
                  aria-pressed={activeTab === "changelog"}
                >
                  Changelog
                </button>
              </div>
              {showPriorityFilter ? (
                <button
                  type="button"
                  onClick={() => setShowAllPriorities((v) => !v)}
                  className={[
                    "h-9 rounded-full border px-3 text-xs font-semibold transition",
                    showAllPriorities
                      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
                      : "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800",
                  ].join(" ")}
                  aria-pressed={showAllPriorities}
                >
                  {showAllPriorities ? "Showing: All (P0–P2)" : "Focus: P0 only"}
                </button>
              ) : null}
              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label="Toggle dark mode"
                onClick={toggleTheme}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <span>{isDark ? "Dark" : "Light"}</span>
                <span
                  aria-hidden="true"
                  className={[
                    "relative inline-flex h-4 w-7 items-center rounded-full transition-colors",
                    isDark ? "bg-[#f2ff37]" : "bg-zinc-300",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "inline-block h-3 w-3 rounded-full transition-transform",
                      isDark ? "translate-x-3.5 bg-[#111111]" : "translate-x-0.5 bg-white",
                    ].join(" ")}
                  />
                </span>
              </button>
              <span className="inline-flex h-9 items-center rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                {syncMode === "loading" ? "Sync: checking" : syncMode === "shared" ? "Sync: shared" : "Sync: local"}
              </span>
            </div>
          </div>
        </header>

        <main className="mt-6 grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[360px_1fr]">
          <section className="min-h-0">
            <div className="h-full rounded-3xl border border-zinc-200 bg-white/60 p-3 backdrop-blur dark:border-zinc-800/90 dark:bg-zinc-900/50">
              <div className="h-full overflow-auto pr-1">
                {activeTab === "knowledge" ? (
                  <KnowledgeSidebar state={knowledgeState} />
                ) : activeTab === "changelog" ? (
                  changelogEntries.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-zinc-200 bg-white px-4 py-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      No changelog entries yet. Edit{" "}
                      <span className="font-medium text-zinc-900 dark:text-zinc-100">TRACKER_CHANGELOG.md</span>.
                    </div>
                  ) : (
                    <div className="grid gap-3">
                      {changelogEntries.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => setSelectedChangelogId(e.id)}
                          className={[
                            "w-full rounded-2xl border p-4 text-left transition",
                            "bg-white hover:bg-zinc-50 dark:bg-zinc-900/90 dark:hover:bg-zinc-800/80",
                            e.id === selectedChangelogId
                              ? "border-zinc-900 ring-2 ring-zinc-900/10 dark:border-[#f2ff37]/80 dark:ring-[#f2ff37]/15"
                              : "border-zinc-200 dark:border-zinc-800",
                          ].join(" ")}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{e.date}</div>
                              <div className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400">{e.summary}</div>
                            </div>
                            <div className="shrink-0 rounded-xl bg-zinc-900 px-3 py-2 text-[11px] font-semibold text-white dark:bg-zinc-800 dark:text-[#f2ff37]">
                              {e.sections.added.length + e.sections.changed.length + e.sections.removed.length}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )
                ) : activeTab === "reports" ? (
                  <div className="grid gap-3">
                    <div className="flex items-center justify-between gap-3 px-1">
                      <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Reports</div>
                      <button
                        type="button"
                        onClick={createNewReport}
                        className="h-9 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                      >
                        + New
                      </button>
                    </div>

                    {reports.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-zinc-200 bg-white px-4 py-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        No reports yet. Click{" "}
                        <span className="font-medium text-zinc-900 dark:text-zinc-100">+ New</span> to start one.
                      </div>
                    ) : (
                      <div className="grid gap-3">
                        {reports.map((r) => {
                          const summary =
                            r.md
                              .split(/\r?\n/)
                              .map((l) => l.trim())
                              .find((l) => l.length > 0 && !l.startsWith("#")) ?? "Markdown report";
                          const shortDate = r.updatedAt.slice(0, 10);
                          return (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => setSelectedReportId(r.id)}
                              className={[
                                "w-full rounded-2xl border p-4 text-left transition",
                                "bg-white hover:bg-zinc-50 dark:bg-zinc-900/90 dark:hover:bg-zinc-800/80",
                                r.id === selectedReportId
                                  ? "border-zinc-900 ring-2 ring-zinc-900/10 dark:border-[#f2ff37]/80 dark:ring-[#f2ff37]/15"
                                  : "border-zinc-200 dark:border-zinc-800",
                              ].join(" ")}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                    {r.title || "Untitled report"}
                                  </div>
                                  <div className="mt-1 text-xs leading-5 text-zinc-600 dark:text-zinc-400">{summary}</div>
                                </div>
                                <div className="shrink-0 rounded-xl bg-zinc-900 px-3 py-2 text-[11px] font-semibold text-white dark:bg-zinc-800 dark:text-[#f2ff37]">
                                  {shortDate}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : activeSections.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-zinc-200 bg-white px-4 py-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    No sections yet. Add them in{" "}
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{dataFile}</span>.
                  </div>
                ) : (
                  <div className="grid gap-3">
                    {activeSections.map((s) => (
                      <ScopeCard
                        key={s.id}
                        section={s}
                        selected={s.id === selectedSectionId}
                        statusById={statusById}
                        includeP1P2={showAllPriorities}
                        onClick={() => setSelectedSectionId(s.id)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="min-h-0">
            <div className="h-full overflow-auto rounded-3xl border border-zinc-200 bg-white/70 p-5 backdrop-blur dark:border-zinc-800/90 dark:bg-zinc-900/55">
              {activeTab === "knowledge" ? (
                <KnowledgeReader state={knowledgeState} />
              ) : activeTab === "changelog" ? (
                (() => {
                  const entry = changelogEntries.find((e) => e.id === selectedChangelogId) ?? changelogEntries[0];
                  if (!entry) {
                    return (
                      <div className="rounded-2xl border border-dashed border-zinc-200 bg-white px-4 py-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        Pick a date on the left.
                      </div>
                    );
                  }

                  const SectionBlock = ({ title, items }: { title: string; items: string[] }) => {
                    if (items.length === 0) return null;
                    return (
                      <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/90">
                        <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</div>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
                          {items.map((it, idx) => (
                            <li key={`${title}-${idx}`}>{it}</li>
                          ))}
                        </ul>
                      </div>
                    );
                  };

                  return (
                    <>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{entry.date}</div>
                          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{entry.summary}</div>
                        </div>
                        <div className="shrink-0 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                          {entry.sections.added.length + entry.sections.changed.length + entry.sections.removed.length} changes
                        </div>
                      </div>

                      <div className="mt-5 grid gap-3">
                        <SectionBlock title="Added" items={entry.sections.added} />
                        <SectionBlock title="Changed" items={entry.sections.changed} />
                        <SectionBlock title="Removed" items={entry.sections.removed} />
                        <SectionBlock title="Notes" items={entry.sections.notes} />
                      </div>
                    </>
                  );
                })()
              ) : activeTab === "reports" ? (
                (() => {
                  const report = reports.find((r) => r.id === selectedReportId) ?? reports[0];
                  if (!report) {
                    return (
                      <div className="rounded-2xl border border-dashed border-zinc-200 bg-white px-4 py-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        No reports yet. Create one from the left panel.
                      </div>
                    );
                  }

                  const statusLabel =
                    reportSaveStatus === "saving"
                      ? "Syncing…"
                      : reportSaveStatus === "saved"
                        ? "Synced"
                        : reportSaveStatus === "error"
                          ? "Sync failed"
                          : "Local";

                  return (
                    <>
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <input
                            value={report.title}
                            onChange={(e) => updateReport(report.id, { title: e.target.value })}
                            placeholder="Report title"
                            className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-lg font-semibold text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500"
                          />
                          <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            Updated {report.updatedAt.slice(0, 19).replace("T", " ")}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                            {statusLabel}
                          </span>
                          <button
                            type="button"
                            onClick={createNewReport}
                            className="h-9 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                          >
                            + New
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await navigator.clipboard.writeText(report.md);
                              } catch {
                                // ignore
                              }
                            }}
                            className="h-9 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                          >
                            Copy MD
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 grid gap-4 lg:grid-cols-2">
                        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/90">
                          <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Write</div>
                          <textarea
                            value={report.md}
                            onChange={(e) => updateReport(report.id, { md: e.target.value })}
                            className="mt-3 min-h-[340px] w-full resize-y rounded-xl border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500"
                            placeholder={"# What’s done so far\n\n- Shipped …\n- Fixed …\n- Next: …"}
                          />
                        </div>
                        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/90">
                          <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Preview</div>
                          <div className="mt-3">
                            {report.md.trim().length === 0 ? (
                              <div className="text-sm text-zinc-600 dark:text-zinc-400">Empty.</div>
                            ) : (
                              <MarkdownBlock md={report.md} />
                            )}
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()
              ) : !selectedSection ? (
                <div className="rounded-2xl border border-dashed border-zinc-200 bg-white px-4 py-5 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  Pick a section on the left (or add one in{" "}
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">{dataFile}</span>).
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-1">
                    <div className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      {selectedSection.title}
                    </div>
                    <div className="text-sm text-zinc-600 dark:text-zinc-400">{selectedSection.focus}</div>
                  </div>

                  <div className="mt-5 grid gap-3">
                    {activeTab === "roadmap" ? <ProjectBriefAccordion title="Oddbranch brief" /> : null}

                    {activeTab === "todo" ? (
                      <form
                        onSubmit={addCustomTodo}
                        className="rounded-2xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900/90"
                      >
                        <div className="flex flex-col gap-2 sm:flex-row">
                          <input
                            type="text"
                            value={newTodoTitle}
                            onChange={(e) => setNewTodoTitle(e.target.value)}
                            placeholder={`Add a quick to-do to "${selectedSection.title}"…`}
                            className="h-9 flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-900 outline-none focus:border-zinc-900 focus:bg-white dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500"
                          />
                          <div className="flex items-center gap-2">
                            <select
                              aria-label="Priority"
                              value={newTodoPriority}
                              onChange={(e) => setNewTodoPriority(e.target.value as Priority)}
                              className="h-9 rounded-xl border border-zinc-200 bg-white px-2.5 text-xs font-semibold text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-500"
                            >
                              <option value="P0">P0</option>
                              <option value="P1">P1</option>
                              <option value="P2">P2</option>
                            </select>
                            <button
                              type="submit"
                              disabled={!newTodoTitle.trim()}
                              className="h-9 shrink-0 rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#f2ff37] dark:text-[#111111] dark:hover:bg-[#e5f22d]"
                            >
                              + Add
                            </button>
                          </div>
                        </div>
                        {newTodoTitle.trim().length > 0 ? (
                          <input
                            type="text"
                            value={newTodoNote}
                            onChange={(e) => setNewTodoNote(e.target.value)}
                            placeholder="Optional short note or link…"
                            className="mt-2 h-8 w-full rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-700 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500"
                          />
                        ) : null}
                      </form>
                    ) : null}

                    <SegmentAccordion
                      title="Not done yet"
                      status="not_started"
                      tasks={tasksByStatus.notStarted}
                      contextTitle={selectedSection.title}
                      statusById={statusById}
                      customTaskIds={customTaskIds}
                      defaultOpen
                      onChangeTaskStatus={updateTaskStatus}
                      onDeleteCustomTask={deleteCustomTodo}
                    />
                    <SegmentAccordion
                      title="On progress"
                      status="in_progress"
                      tasks={tasksByStatus.inProgress}
                      contextTitle={selectedSection.title}
                      statusById={statusById}
                      customTaskIds={customTaskIds}
                      defaultOpen={activeTab === "todo"}
                      onChangeTaskStatus={updateTaskStatus}
                      onDeleteCustomTask={deleteCustomTodo}
                    />
                    <SegmentAccordion
                      title="Completed"
                      status="done"
                      tasks={tasksByStatus.done}
                      contextTitle={selectedSection.title}
                      statusById={statusById}
                      customTaskIds={customTaskIds}
                      onChangeTaskStatus={updateTaskStatus}
                      onDeleteCustomTask={deleteCustomTodo}
                    />
                  </div>
                </>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
