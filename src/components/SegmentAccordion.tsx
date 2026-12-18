"use client";

import type { Task, TaskStatus } from "@/lib/scope-data";
import { StatusPill } from "@/components/StatusPill";
import { TaskRow } from "@/components/TaskRow";
import { useState } from "react";

export function SegmentAccordion({
  title,
  status,
  tasks,
  contextTitle,
  statusById,
  customTaskIds,
  defaultOpen,
  onChangeTaskStatus,
  onDeleteCustomTask,
}: {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  contextTitle: string;
  statusById: Record<string, TaskStatus>;
  customTaskIds?: Set<string>;
  defaultOpen?: boolean;
  onChangeTaskStatus: (taskId: string, next: TaskStatus) => void;
  onDeleteCustomTask?: (taskId: string) => void;
}) {
  const [open, setOpen] = useState<boolean>(() => Boolean(defaultOpen));

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/90">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left"
      >
        <div className="flex items-center gap-3">
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</div>
          <StatusPill value={status} />
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{tasks.length}</span>
        </div>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {open ? "Collapse" : "Expand"}
        </span>
      </button>
      {open ? (
        <div className="px-4 pb-4">
          <div className="grid gap-2">
            {tasks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-zinc-200 px-3 py-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
                No tasks.
              </div>
            ) : (
              tasks.map((t) => {
                const isCustom = Boolean(customTaskIds?.has(t.id));
                return (
                  <TaskRow
                    key={t.id}
                    task={t}
                    contextTitle={contextTitle}
                    status={statusById[t.id] ?? "not_started"}
                    isCustom={isCustom}
                    onChangeStatus={(next) => onChangeTaskStatus(t.id, next)}
                    onDelete={isCustom && onDeleteCustomTask ? () => onDeleteCustomTask(t.id) : undefined}
                  />
                );
              })
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
