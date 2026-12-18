import type { Priority, TaskStatus } from "@/lib/scope-data";

export const STORAGE_KEY = "scope-tracker:v1";

export type CustomTodo = {
  id: string;
  sectionId: string;
  title: string;
  note: string;
  priority: Priority;
  createdAt: string;
};

export type StoredState = {
  taskStatusById: Record<string, TaskStatus>;
  customTodos?: CustomTodo[];
  updatedAt: string; // ISO
};

function isTaskStatus(value: unknown): value is TaskStatus {
  return value === "not_started" || value === "in_progress" || value === "done";
}

function isPriority(value: unknown): value is Priority {
  return value === "P0" || value === "P1" || value === "P2" || value === "CUT";
}

export function sanitizeCustomTodos(raw: unknown): CustomTodo[] {
  if (!Array.isArray(raw)) return [];
  const list: CustomTodo[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Partial<CustomTodo>;
    if (
      typeof obj.id === "string" &&
      typeof obj.sectionId === "string" &&
      typeof obj.title === "string" &&
      obj.title.trim().length > 0
    ) {
      list.push({
        id: obj.id,
        sectionId: obj.sectionId,
        title: obj.title.trim(),
        note: typeof obj.note === "string" ? obj.note.trim() : "",
        priority: isPriority(obj.priority) ? obj.priority : "P0",
        createdAt: typeof obj.createdAt === "string" ? obj.createdAt : new Date().toISOString(),
      });
    }
  }
  return list;
}

export function loadStoredState(): StoredState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;

    const obj = parsed as { taskStatusById?: unknown; customTodos?: unknown; updatedAt?: unknown };
    if (!obj.taskStatusById || typeof obj.taskStatusById !== "object") return null;

    const taskStatusById: Record<string, TaskStatus> = {};
    for (const [k, v] of Object.entries(obj.taskStatusById as Record<string, unknown>)) {
      if (isTaskStatus(v)) taskStatusById[k] = v;
    }

    const customTodos = sanitizeCustomTodos(obj.customTodos);
    const updatedAt = typeof obj.updatedAt === "string" ? obj.updatedAt : new Date(0).toISOString();
    return { taskStatusById, customTodos, updatedAt };
  } catch {
    return null;
  }
}

export function saveStoredState(state: StoredState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota/security errors; this is a tiny personal tracker.
  }
}
