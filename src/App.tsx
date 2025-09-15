import { useState } from "react";
import { Column } from "./components/Column";
import { TaskForm } from "./components/TaskForm";
import { Dialog } from "./components/Dialog";
import { STATUS_LABELS } from "./constants";
import type { Status } from "./types";
import { useTasks } from "./hooks/useTasks";

export default function App() {
  const { columns, createTask, removeTask, moveTask } = useTasks();
  const [newOpen, setNewOpen] = useState(false);

  const onDropFactory = (status: Status) => (id: string) => moveTask(id, status);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Kanban</h1>
        <button className="px-3 py-1 bg-violet-600 rounded" onClick={() => setNewOpen(true)}>+ Dodaj</button>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {(["backlog","inProgress","review","done"] as Status[]).map((s) => (
          <Column
            key={s}
            id={s}
            title={STATUS_LABELS[s]}
            tasks={columns[s]}
            onDropTask={onDropFactory(s)}
            onEdit={() => {}}
            onDelete={removeTask}
          />
        ))}
      </div>
      {newOpen && (
        <Dialog title="Nowe zadanie" onClose={() => setNewOpen(false)}>
          <TaskForm onSubmit={(d) => { createTask(d); setNewOpen(false); }} />
        </Dialog>
      )}
    </div>
  );
}
