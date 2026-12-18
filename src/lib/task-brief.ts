import type { Priority, Task } from "@/lib/scope-data";

const PRIORITY_MEANING: Record<Priority, string> = {
  P0: "Revenue or launch blocker. Ship this first before moving to lower-priority polish.",
  P1: "High-leverage growth or ops task. Tackle right after active P0 items are done.",
  P2: "Future expansion or nice-to-have. Keep tracked, do not let it distract from P0 revenue.",
  CUT: "Out of scope for now. Kept documented so we do not accidentally spend time on it.",
};

const NEXT_ACTION: Record<Priority, string> = {
  P0: "Break into a concrete 15–60 minute execution block and flip the status to Done as soon as verified live.",
  P1: "Keep queued until active P0 blockers for Oddbranch, prototypes, and TweetCleaner are green.",
  P2: "Revisit after Founding Client #1 closes or during weekly review.",
  CUT: "Skip unless Oddbranch strategy explicitly reopens this scope.",
};

export function buildTaskBriefMd(task: Task, contextTitle: string) {
  return `
## ${task.title}

**Track:** ${contextTitle}

**Priority:** ${task.priority} — ${PRIORITY_MEANING[task.priority]}

## Context

${task.note || "No extra notes yet."}

## Done when

- The deliverable is live, verified, or visibly completed for Oddbranch / TweetCleaner.
- The status on Oddbranch Board matches current reality.

## Next action

${NEXT_ACTION[task.priority]}
  `.trim();
}
