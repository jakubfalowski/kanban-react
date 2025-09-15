import type { Status, Priority, Task } from "./types";

export const STATUS_LABELS: Record<Status, string> = {
  backlog: "Backlog",
  inProgress: "W trakcie",
  review: "Review",
  done: "Gotowe",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const DEFAULT_TASKS: Task[] = [
  {
    id: "t1",
    title: "Przygotować backlog",
    status: "backlog",
    priority: "medium",
    tags: ["planning"],
    description: "Szkic epików i user stories",
    createdAt: new Date().toISOString(),
  },
  {
    id: "t2",
    title: "Skonfigurować CI",
    status: "inProgress",
    priority: "high",
    tags: ["devops"],
    description: "Vite + Vitest w pipeline",
    createdAt: new Date().toISOString(),
  },
];
