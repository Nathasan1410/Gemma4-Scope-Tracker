import type { Task, TaskStatus } from "@/lib/scope-data";
import { PriorityPill } from "@/components/PriorityPill";
import { MarkdownBlock } from "@/components/MarkdownBlock";
import { useState } from "react";
import { buildTaskBriefMd } from "@/lib/task-brief";

const STATUS_LABEL: Record<TaskStatus, string> = {
  not_started: "Not done",
  in_progress: "In progress",
  done: "Done",
};

export function TaskRow({
  task,
  contextTitle,
  status,
  isCustom,
  onChangeStatus,
  onDelete,
}: {
  task: Task;
  contextTitle: string;
  status: TaskStatus;
  isCustom?: boolean;
  onChangeStatus: (next: TaskStatus) => void;
  onDelete?: () => void;
}) {
  const muted = task.priority === "CUT";
  const [openBrief, setOpenBrief] = useState(false);
  const briefMd = task.briefMd?.trim() || buildTaskBriefMd(task, contextTitle);

  return (
    <div
      className={[
        "rounded-xl border px-3 py-3",
        muted
          ? "border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50"
          : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950/70",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={[
                "text-sm font-semibold",
                muted ? "text-zinc-600 dark:text-zinc-500" : "text-zinc-900 dark:text-zinc-100",
              ].join(" ")}
            >
              {task.title}
            </div>
            <PriorityPill value={task.priority} />
            {isCustom ? (
              <span className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[10px] font-semibold text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                Custom
              </span>
            ) : null}
          </div>
          {task.note ? (
            <div
              className={[
                "mt-1 text-xs leading-5",
                muted ? "text-zinc-500 dark:text-zinc-500" : "text-zinc-600 dark:text-zinc-400",
              ].join(" ")}
            >
              {task.note}
            </div>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <label className="sr-only" htmlFor={`status-${task.id}`}>
            Status
          </label>
          <select
            id={`status-${task.id}`}
            value={status}
            onChange={(e) => onChangeStatus(e.target.value as TaskStatus)}
            className="h-9 rounded-lg border border-zinc-200 bg-white px-2 text-xs font-medium text-zinc-900 shadow-sm hover:border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:focus:ring-zinc-500/30"
          >
            <option value="not_started">{STATUS_LABEL.not_started}</option>
            <option value="in_progress">{STATUS_LABEL.in_progress}</option>
            <option value="done">{STATUS_LABEL.done}</option>
          </select>
          {isCustom && onDelete ? (
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Delete ${task.title}`}
              className="h-9 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-semibold text-zinc-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-red-900 dark:hover:bg-red-950/60 dark:hover:text-red-400"
            >
              ×
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-3">
        <button
          type="button"
          onClick={() => setOpenBrief((v) => !v)}
          className={[
            "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
            "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800",
          ].join(" ")}
          aria-expanded={openBrief}
          aria-controls={`brief-${task.id}`}
        >
          {openBrief ? "Hide brief" : "Show brief"}
          <span className="text-zinc-500 dark:text-zinc-400">MD</span>
        </button>
      </div>

      {openBrief ? (
        <div
          id={`brief-${task.id}`}
          className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-3 dark:border-zinc-800 dark:bg-zinc-900/90"
        >
          <MarkdownBlock md={briefMd} />
        </div>
      ) : null}
    </div>
  );
}
