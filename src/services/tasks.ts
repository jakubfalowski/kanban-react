import type { Task, Status } from "../types";
import { uid } from "../utils";

/** Pure helpers — łatwe do testowania */
export const create = (data: Omit<Task, "id" | "createdAt">): Task => ({
  ...data,
  id: uid(),
  createdAt: new Date().toISOString(),
});

export const update = (tasks: Task[], id: string, patch: Partial<Task>): Task[] =>
  tasks.map(t => (t.id === id ? { ...t, ...patch } : t));

export const remove = (tasks: Task[], id: string): Task[] =>
  tasks.filter(t => t.id !== id);

export const moveTo = (tasks: Task[], id: string, status: Status): Task[] =>
  update(tasks, id, { status });

export const byStatus = (tasks: Task[], status: Status): Task[] =>
  tasks.filter(t => t.status === status);
