import { useState } from "react";
import type { Task, Status, Priority } from "../types";

export function TaskForm({
  onSubmit,
}: {
  onSubmit: (d: Omit<Task, "id" | "createdAt">) => void;
}) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<Status>("backlog");
  const [priority, setPriority] = useState<Priority>("medium");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title, status, priority, tags: [], description: "" });
  };
  return (
    <form onSubmit={submit} className="space-y-2">
      <input
        className="w-full px-2 py-1 rounded bg-slate-800"
        placeholder="Tytuł"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className="flex gap-2">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as Status)}
          className="px-2 py-1 rounded bg-slate-800"
        >
          <option value="backlog">Backlog</option>
          <option value="inProgress">W trakcie</option>
          <option value="review">Review</option>
          <option value="done">Done</option>
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="px-2 py-1 rounded bg-slate-800"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <button type="submit" className="px-3 py-1 bg-violet-600 rounded">
        Zapisz
      </button>
    </form>
  );
}
